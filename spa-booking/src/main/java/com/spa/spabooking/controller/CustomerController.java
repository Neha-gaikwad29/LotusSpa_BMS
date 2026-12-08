
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Customer;
import com.spa.spabooking.repository.CustomerRepository;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/customers")
public class CustomerController {

    private final CustomerRepository customerRepository;

    public CustomerController(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== CUSTOMER API ADDRESSES =====");
        System.out.println("GET    : http://localhost:8080/api/customers");
        System.out.println("POST   : http://localhost:8080/api/customers");
        System.out.println("PUT    : http://localhost:8080/api/customers/{id}");
        System.out.println("DELETE : http://localhost:8080/api/customers/{id}");
        System.out.println("==================================\n");
    }

    @GetMapping
    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    @PostMapping
    public Customer addCustomer(@RequestBody Customer customer) {
        return customerRepository.save(customer);
    }

    @PutMapping("/{id}")
    public Customer updateCustomer(
            @PathVariable Long id,
            @RequestBody Customer updatedCustomer) {

        Customer customer = customerRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Customer not found"));

        customer.setName(updatedCustomer.getName());
        customer.setEmail(updatedCustomer.getEmail());
        customer.setPhone(updatedCustomer.getPhone());
        customer.setAddress(updatedCustomer.getAddress());

        return customerRepository.save(customer);
    }

    @DeleteMapping("/{id}")
    public String deleteCustomer(@PathVariable Long id) {

        customerRepository.deleteById(id);

        return "Customer deleted successfully!";
    }
}
