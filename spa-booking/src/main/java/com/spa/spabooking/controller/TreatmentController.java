package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Treatment;
import com.spa.spabooking.service.TreatmentService;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/treatments")
public class TreatmentController {

    private final TreatmentService treatmentService;

    public TreatmentController(TreatmentService treatmentService) {
        this.treatmentService = treatmentService;
    }

    // Display API addresses in terminal
    @PostConstruct
    public void showApiAddress() {

        System.out.println("\n====================================");
        System.out.println("       TREATMENT API ADDRESSES");
        System.out.println("====================================");

        System.out.println("GET    : http://localhost:8080/api/treatments");
        System.out.println("POST   : http://localhost:8080/api/treatments");
        System.out.println("PUT    : http://localhost:8080/api/treatments/{id}");
        System.out.println("DELETE : http://localhost:8080/api/treatments/{id}");

        System.out.println("====================================\n");
    }

    // Get all treatments
    @GetMapping
    public List<Treatment> getAllTreatments() {
        return treatmentService.getAllTreatments();
    }

    // Add treatment
    @PostMapping
    public Treatment addTreatment(@RequestBody Treatment treatment) {
        return treatmentService.addTreatment(treatment);
    }

    // Update treatment
    @PutMapping("/{id}")
    public Treatment updateTreatment(
            @PathVariable Long id,
            @RequestBody Treatment treatment) {

        return treatmentService.updateTreatment(id, treatment);
    }

    // Delete treatment
    @DeleteMapping("/{id}")
    public String deleteTreatment(@PathVariable Long id) {

        treatmentService.deleteTreatment(id);

        return "Treatment deleted successfully!";
    }
}