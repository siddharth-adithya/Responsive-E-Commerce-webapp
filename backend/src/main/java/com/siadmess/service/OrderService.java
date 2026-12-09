package com.siadmess.service;

import com.siadmess.dto.OrderDTOs.OrderCreateRequest;
import com.siadmess.dto.OrderDTOs.OrderItemRequest;
import com.siadmess.dto.PaymentDTOs.RazorpayOrderRequest;
import com.siadmess.dto.PaymentDTOs.RazorpayOrderResponse;
import com.siadmess.model.*;
import com.siadmess.repository.OrderRepository;
import com.siadmess.repository.ProductRepository;
import com.siadmess.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;
import java.util.Random;

@Service
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductRepository productRepository;
    private final UserRepository userRepository;
    private final RazorpayPaymentService razorpayPaymentService;

    public OrderService(OrderRepository orderRepository,
                        ProductRepository productRepository,
                        UserRepository userRepository,
                        RazorpayPaymentService razorpayPaymentService) {
        this.orderRepository = orderRepository;
        this.productRepository = productRepository;
        this.userRepository = userRepository;
        this.razorpayPaymentService = razorpayPaymentService;
    }

    @Transactional
    public Order createOrder(OrderCreateRequest request, String userEmail) {
        User user = null;
        if (userEmail != null && !userEmail.isBlank()) {
            user = userRepository.findByEmail(userEmail).orElse(null);
        }

        Order order = new Order();
        order.setUser(user);
        order.setCustomerName(request.getCustomerName() != null ? request.getCustomerName() : (user != null ? user.getFullName() : "Valued Customer"));
        order.setCustomerEmail(request.getCustomerEmail() != null ? request.getCustomerEmail() : (user != null ? user.getEmail() : "customer@siadmess.com"));
        order.setCustomerPhone(request.getCustomerPhone() != null ? request.getCustomerPhone() : (user != null ? user.getPhone() : ""));
        order.setShippingAddress(request.getShippingAddress());
        order.setDeliveryMethod(request.getDeliveryMethod() != null ? request.getDeliveryMethod() : "Standard Delivery");
        order.setPaymentMethod(request.getPaymentMethod() != null ? request.getPaymentMethod() : "RAZORPAY");

        // Unique friendly Order Number: SIAD-2026-XXXXX
        String orderNumber = "SIAD-" + LocalDateTime.now().format(DateTimeFormatter.ofPattern("yyMMdd")) + "-" + (1000 + new Random().nextInt(9000));
        order.setOrderNumber(orderNumber);

        BigDecimal subtotal = BigDecimal.ZERO;
        List<OrderItem> items = new ArrayList<>();

        for (OrderItemRequest itemReq : request.getItems()) {
            Product product = productRepository.findById(itemReq.getProductId())
                    .orElseThrow(() -> new RuntimeException("Product not found with id: " + itemReq.getProductId()));

            // Decrement product inventory safely
            if (product.getStockQuantity() != null && product.getStockQuantity() >= itemReq.getQuantity()) {
                product.setStockQuantity(product.getStockQuantity() - itemReq.getQuantity());
                if (product.getStockQuantity() == 0) {
                    product.setInStock(false);
                }
                productRepository.save(product);
            }

            OrderItem orderItem = new OrderItem();
            orderItem.setOrder(order);
            orderItem.setProduct(product);
            orderItem.setProductTitle(product.getTitle());
            orderItem.setProductImage(product.getImageUrls().isEmpty() ? null : product.getImageUrls().get(0));
            orderItem.setVariantInfo(itemReq.getVariantInfo());
            orderItem.setPrice(itemReq.getPrice());
            orderItem.setQuantity(itemReq.getQuantity());
            orderItem.setSubtotal(itemReq.getPrice().multiply(BigDecimal.valueOf(itemReq.getQuantity())));

            subtotal = subtotal.add(orderItem.getSubtotal());
            items.add(orderItem);
        }

        order.setItems(items);
        order.setSubtotal(subtotal);

        // Calculate Discount
        BigDecimal discount = request.getDiscount() != null ? request.getDiscount() : BigDecimal.ZERO;
        order.setDiscount(discount);

        // GST Tax 5%
        BigDecimal taxableAmount = subtotal.subtract(discount).max(BigDecimal.ZERO);
        BigDecimal tax = taxableAmount.multiply(new BigDecimal("0.05")).setScale(2, RoundingMode.HALF_UP);
        order.setTax(tax);

        // Shipping / Delivery Fee: Free above ₹299 or if Express Pickup
        BigDecimal shippingFee = BigDecimal.ZERO;
        if (!"Express Pickup".equalsIgnoreCase(order.getDeliveryMethod()) && taxableAmount.compareTo(new BigDecimal("299")) < 0) {
            shippingFee = new BigDecimal("35.00");
        }
        order.setShippingFee(shippingFee);

        // Total
        BigDecimal total = taxableAmount.add(tax).add(shippingFee).setScale(2, RoundingMode.HALF_UP);
        order.setTotalAmount(total);

        // Generate Razorpay Order
        RazorpayOrderResponse rzpRes = razorpayPaymentService.createOrder(new RazorpayOrderRequest(total, orderNumber));
        order.setRazorpayOrderId(rzpRes.getRazorpayOrderId());
        order.setStatus(OrderStatus.PROCESSING);
        order.setPaymentStatus("PENDING");

        return orderRepository.save(order);
    }

    public Order getOrderByNumber(String orderNumber) {
        return orderRepository.findByOrderNumber(orderNumber)
                .orElseThrow(() -> new RuntimeException("Order not found: " + orderNumber));
    }

    public List<Order> getOrdersByUserEmail(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        return orderRepository.findByUserIdOrderByCreatedAtDesc(user.getId());
    }

    public List<Order> getAllOrders() {
        return orderRepository.findAllByOrderByCreatedAtDesc();
    }

    @Transactional
    public Order updateOrderStatus(Long orderId, OrderStatus newStatus) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id: " + orderId));
        order.setStatus(newStatus);
        return orderRepository.save(order);
    }

    @Transactional
    public Order markPaymentSuccess(String orderNumber, String razorpayPaymentId) {
        Order order = getOrderByNumber(orderNumber);
        order.setPaymentStatus("PAID");
        order.setRazorpayPaymentId(razorpayPaymentId);
        order.setStatus(OrderStatus.PROCESSING);
        return orderRepository.save(order);
    }
}
