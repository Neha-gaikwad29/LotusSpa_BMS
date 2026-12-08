
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Payment;
import com.spa.spabooking.repository.PaymentRepository;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentRepository paymentRepository;

    public PaymentController(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== PAYMENT API ADDRESSES =====");
        System.out.println("GET    : http://localhost:8080/api/payments");
        System.out.println("POST   : http://localhost:8080/api/payments");
        System.out.println("PUT    : http://localhost:8080/api/payments/{id}");
        System.out.println("DELETE : http://localhost:8080/api/payments/{id}");
        System.out.println("=================================\n");
    }

    @GetMapping
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    @PostMapping
    public Payment addPayment(@RequestBody Payment payment) {
        return paymentRepository.save(payment);
    }

    @PutMapping("/{id}")
    public Payment updatePayment(
            @PathVariable Long id,
            @RequestBody Payment updatedPayment) {

        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Payment not found"));

        payment.setAppointmentId(updatedPayment.getAppointmentId());
        payment.setCustomerName(updatedPayment.getCustomerName());
        payment.setAmount(updatedPayment.getAmount());
        payment.setPaymentMethod(updatedPayment.getPaymentMethod());
        payment.setPaymentStatus(updatedPayment.getPaymentStatus());
        payment.setPaymentDate(updatedPayment.getPaymentDate());

        return paymentRepository.save(payment);
    }

    @DeleteMapping("/{id}")
    public String deletePayment(@PathVariable Long id) {
        paymentRepository.deleteById(id);
        return "Payment deleted successfully!";
    }
}
