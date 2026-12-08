
package com.spa.spabooking.service;

import com.spa.spabooking.entity.Therapist;
import com.spa.spabooking.repository.TherapistRepository;

import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class TherapistService {

    private final TherapistRepository therapistRepository;

    public TherapistService(TherapistRepository therapistRepository) {
        this.therapistRepository = therapistRepository;
    }

    // Get all therapists
    public List<Therapist> getAllTherapists() {
        return therapistRepository.findAll();
    }

    // Add therapist
    public Therapist addTherapist(Therapist therapist) {
        return therapistRepository.save(therapist);
    }

    // Update therapist
    public Therapist updateTherapist(Long id, Therapist updatedTherapist) {

        Therapist existingTherapist = therapistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Therapist not found"));

        existingTherapist.setName(updatedTherapist.getName());
        existingTherapist.setEmail(updatedTherapist.getEmail());
        existingTherapist.setPhone(updatedTherapist.getPhone());
        existingTherapist.setSpecialization(updatedTherapist.getSpecialization());
        existingTherapist.setExperience(updatedTherapist.getExperience());

        return therapistRepository.save(existingTherapist);
    }

    // Delete therapist
    public void deleteTherapist(Long id) {

        Therapist existingTherapist = therapistRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Therapist not found"));

        therapistRepository.delete(existingTherapist);
    }
}
