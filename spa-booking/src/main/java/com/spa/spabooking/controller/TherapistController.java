
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Therapist;
import com.spa.spabooking.service.TherapistService;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/therapists")
public class TherapistController {

    private final TherapistService therapistService;

    public TherapistController(TherapistService therapistService) {
        this.therapistService = therapistService;
    }

    // Display API addresses in terminal
    @PostConstruct
    public void showApiAddress() {

        System.out.println("\n====================================");
        System.out.println("       THERAPIST API ADDRESSES");
        System.out.println("====================================");

        System.out.println("GET    : http://localhost:8080/api/therapists");
        System.out.println("POST   : http://localhost:8080/api/therapists");
        System.out.println("PUT    : http://localhost:8080/api/therapists/{id}");
        System.out.println("DELETE : http://localhost:8080/api/therapists/{id}");

        System.out.println("====================================\n");
    }

    // Get all therapists
    @GetMapping
    public List<Therapist> getAllTherapists() {
        return therapistService.getAllTherapists();
    }

    // Add therapist
    @PostMapping
    public Therapist addTherapist(@RequestBody Therapist therapist) {
        return therapistService.addTherapist(therapist);
    }

    // Update therapist
    @PutMapping("/{id}")
    public Therapist updateTherapist(
            @PathVariable Long id,
            @RequestBody Therapist therapist) {

        return therapistService.updateTherapist(id, therapist);
    }

    // Delete therapist
    @DeleteMapping("/{id}")
    public String deleteTherapist(@PathVariable Long id) {

        therapistService.deleteTherapist(id);

        return "Therapist deleted successfully!";
    }
}
