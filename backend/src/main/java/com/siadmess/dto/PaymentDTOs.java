package com.siadmess.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import java.math.BigDecimal;

public class PaymentDTOs {

    public static class RazorpayOrderRequest {
        @NotNull
        private BigDecimal amount;
        private String currency = "INR";
        private String receipt;

        public RazorpayOrderRequest() {}

        public RazorpayOrderRequest(BigDecimal amount, String receipt) {
            this.amount = amount;
            this.receipt = receipt;
        }

        public BigDecimal getAmount() { return amount; }
        public void setAmount(BigDecimal amount) { this.amount = amount; }

        public String getCurrency() { return currency; }
        public void setCurrency(String currency) { this.currency = currency; }

        public String getReceipt() { return receipt; }
        public void setReceipt(String receipt) { this.receipt = receipt; }
    }

    public static class RazorpayOrderResponse {
        private String razorpayOrderId;
        private BigDecimal amount;
        private String currency;
        private String keyId;
        private String companyName;

        public RazorpayOrderResponse() {}

        public RazorpayOrderResponse(String razorpayOrderId, BigDecimal amount, String currency, String keyId, String companyName) {
            this.razorpayOrderId = razorpayOrderId;
            this.amount = amount;
            this.currency = currency;
            this.keyId = keyId;
            this.companyName = companyName;
        }

        public String getRazorpayOrderId() { return razorpayOrderId; }
        public void setRazorpayOrderId(String razorpayOrderId) { this.razorpayOrderId = razorpayOrderId; }

        public BigDecimal getAmount() { return amount; }
        public void setAmount(BigDecimal amount) { this.amount = amount; }

        public String getCurrency() { return currency; }
        public void setCurrency(String currency) { this.currency = currency; }

        public String getKeyId() { return keyId; }
        public void setKeyId(String keyId) { this.keyId = keyId; }

        public String getCompanyName() { return companyName; }
        public void setCompanyName(String companyName) { this.companyName = companyName; }
    }

    public static class PaymentVerificationRequest {
        @NotBlank
        private String orderNumber;

        @NotBlank
        private String razorpayOrderId;

        @NotBlank
        private String razorpayPaymentId;

        @NotBlank
        private String razorpaySignature;

        public PaymentVerificationRequest() {}

        public String getOrderNumber() { return orderNumber; }
        public void setOrderNumber(String orderNumber) { this.orderNumber = orderNumber; }

        public String getRazorpayOrderId() { return razorpayOrderId; }
        public void setRazorpayOrderId(String razorpayOrderId) { this.razorpayOrderId = razorpayOrderId; }

        public String getRazorpayPaymentId() { return razorpayPaymentId; }
        public void setRazorpayPaymentId(String razorpayPaymentId) { this.razorpayPaymentId = razorpayPaymentId; }

        public String getRazorpaySignature() { return razorpaySignature; }
        public void setRazorpaySignature(String razorpaySignature) { this.razorpaySignature = razorpaySignature; }
    }
}
