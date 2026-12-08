
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.TreatmentPackage;
import com.spa.spabooking.repository.TreatmentPackageRepository;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/packages")
public class TreatmentPackageController {

    private final TreatmentPackageRepository packageRepository;

    public TreatmentPackageController(
            TreatmentPackageRepository packageRepository) {
        this.packageRepository = packageRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== TREATMENT PACKAGE API ADDRESSES =====");
        System.out.println("GET    : http://localhost:8080/api/packages");
        System.out.println("POST   : http://localhost:8080/api/packages");
        System.out.println("PUT    : http://localhost:8080/api/packages/{id}");
        System.out.println("DELETE : http://localhost:8080/api/packages/{id}");
        System.out.println("==========================================\n");
    }

    @GetMapping
    public List<TreatmentPackage> getAllPackages() {
        return packageRepository.findAll();
    }

    @PostMapping
    public TreatmentPackage addPackage(
            @RequestBody TreatmentPackage treatmentPackage) {
        return packageRepository.save(treatmentPackage);
    }

    @PutMapping("/{id}")
    public TreatmentPackage updatePackage(
            @PathVariable Long id,
            @RequestBody TreatmentPackage updatedPackage) {

        TreatmentPackage existingPackage = packageRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Package not found"));

        existingPackage.setPackageName(updatedPackage.getPackageName());
        existingPackage.setDescription(updatedPackage.getDescription());
        existingPackage.setTreatmentName(updatedPackage.getTreatmentName());
        existingPackage.setNumberOfSessions(updatedPackage.getNumberOfSessions());
        existingPackage.setPrice(updatedPackage.getPrice());
        existingPackage.setValidityDays(updatedPackage.getValidityDays());
        existingPackage.setActive(updatedPackage.isActive());

        return packageRepository.save(existingPackage);
    }

    @DeleteMapping("/{id}")
    public String deletePackage(@PathVariable Long id) {
        packageRepository.deleteById(id);
        return "Treatment package deleted successfully!";
    }
}
