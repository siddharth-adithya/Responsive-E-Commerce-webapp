package com.siadmess.dto;

import com.siadmess.model.OrderStatus;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;
import java.util.List;

public class OrderDTOs {

    public static class OrderItemRequest {
        @NotNull
        private Long productId;
        private String variantInfo;
        @NotNull
        private Integer quantity;
        @NotNull
        private BigDecimal price;

        public OrderItemRequest() {}

        public Long getProductId() { return productId; }
        public void setProductId(Long productId) { this.productId = productId; }

        public String getVariantInfo() { return variantInfo; }
        public void setVariantInfo(String variantInfo) { this.variantInfo = variantInfo; }

        public Integer getQuantity() { return quantity; }
        public void setQuantity(Integer quantity) { this.quantity = quantity; }

        public BigDecimal getPrice() { return price; }
        public void setPrice(BigDecimal price) { this.price = price; }
    }

    public static class OrderCreateRequest {
        private String customerName;
        private String customerEmail;
        private String customerPhone;
        private String shippingAddress;
        private String deliveryMethod; // "Standard Delivery" / "Express Pickup"
        private BigDecimal discount = BigDecimal.ZERO;
        private String couponCode;
        private String paymentMethod = "RAZORPAY";

        @NotEmpty(message = "Order must contain at least one item")
        private List<OrderItemRequest> items;

        public OrderCreateRequest() {}

        public String getCustomerName() { return customerName; }
        public void setCustomerName(String customerName) { this.customerName = customerName; }

        public String getCustomerEmail() { return customerEmail; }
        public void setCustomerEmail(String customerEmail) { this.customerEmail = customerEmail; }

        public String getCustomerPhone() { return customerPhone; }
        public void setCustomerPhone(String customerPhone) { this.customerPhone = customerPhone; }

        public String getShippingAddress() { return shippingAddress; }
        public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }

        public String getDeliveryMethod() { return deliveryMethod; }
        public void setDeliveryMethod(String deliveryMethod) { this.deliveryMethod = deliveryMethod; }

        public BigDecimal getDiscount() { return discount; }
        public void setDiscount(BigDecimal discount) { this.discount = discount; }

        public String getCouponCode() { return couponCode; }
        public void setCouponCode(String couponCode) { this.couponCode = couponCode; }

        public String getPaymentMethod() { return paymentMethod; }
        public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }

        public List<OrderItemRequest> getItems() { return items; }
        public void setItems(List<OrderItemRequest> items) { this.items = items; }
    }

    public static class StatusUpdateRequest {
        @NotNull
        private OrderStatus status;

        public StatusUpdateRequest() {}

        public OrderStatus getStatus() { return status; }
        public void setStatus(OrderStatus status) { this.status = status; }
    }
}
