package com.siadmess.controller;

import com.siadmess.dto.PaymentDTOs.PaymentVerificationRequest;
import com.siadmess.dto.PaymentDTOs.RazorpayOrderRequest;
import com.siadmess.dto.PaymentDTOs.RazorpayOrderResponse;
import com.siadmess.model.Order;
import com.siadmess.service.OrderService;
import com.siadmess.service.RazorpayPaymentService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final RazorpayPaymentService paymentService;
    private final OrderService orderService;

    public PaymentController(RazorpayPaymentService paymentService, OrderService orderService) {
        this.paymentService = paymentService;
        this.orderService = orderService;
    }

    @PostMapping("/create-order")
    public ResponseEntity<RazorpayOrderResponse> createRazorpayOrder(@Valid @RequestBody RazorpayOrderRequest request) {
        RazorpayOrderResponse response = paymentService.createOrder(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/verify")
    public ResponseEntity<?> verifyPayment(@Valid @RequestBody PaymentVerificationRequest request) {
        boolean isValid = paymentService.verifySignature(
                request.getRazorpayOrderId(),
                request.getRazorpayPaymentId(),
                request.getRazorpaySignature()
        );

        if (isValid) {
            Order updatedOrder = orderService.markPaymentSuccess(request.getOrderNumber(), request.getRazorpayPaymentId());
            return ResponseEntity.ok(Map.of(
                    "status", "SUCCESS",
                    "message", "Payment verified successfully",
                    "orderNumber", updatedOrder.getOrderNumber(),
                    "orderId", updatedOrder.getId()
            ));
        } else {
            return ResponseEntity.badRequest().body(Map.of(
                    "status", "FAILED",
                    "message", "Invalid Razorpay payment signature verification"
            ));
        }
    }

    @PostMapping("/webhook")
    public ResponseEntity<String> handleRazorpayWebhook(@RequestBody String payload,
                                                        @RequestHeader(value = "X-Razorpay-Signature", required = false) String signature) {
        // Log webhook event
        return ResponseEntity.ok("Webhook received");
    }
}
