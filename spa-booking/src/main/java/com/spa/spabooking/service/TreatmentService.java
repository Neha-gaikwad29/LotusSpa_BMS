package com.spa.spabooking.service;

import com.spa.spabooking.entity.Treatment;
import com.spa.spabooking.repository.TreatmentRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TreatmentService {

    private final TreatmentRepository treatmentRepository;

    public TreatmentService(TreatmentRepository treatmentRepository) {
        this.treatmentRepository = treatmentRepository;
    }

    // Get all treatments
    public List<Treatment> getAllTreatments() {
        return treatmentRepository.findAll();
    }

    // Add a new treatment
    public Treatment addTreatment(Treatment treatment) {
        return treatmentRepository.save(treatment);
    }

    // Update an existing treatment
    public Treatment updateTreatment(Long id, Treatment updatedTreatment) {

        Treatment existingTreatment = treatmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Treatment not found"));

        existingTreatment.setName(updatedTreatment.getName());
        existingTreatment.setDescription(updatedTreatment.getDescription());
        existingTreatment.setPrice(updatedTreatment.getPrice());
        existingTreatment.setDuration(updatedTreatment.getDuration());
        existingTreatment.setCategory(updatedTreatment.getCategory());

        return treatmentRepository.save(existingTreatment);
    }

    // Delete a treatment
    public void deleteTreatment(Long id) {

        Treatment existingTreatment = treatmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Treatment not found"));

        treatmentRepository.delete(existingTreatment);
    }
}