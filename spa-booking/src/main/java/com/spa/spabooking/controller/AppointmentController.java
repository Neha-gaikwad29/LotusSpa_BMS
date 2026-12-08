
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.Appointment;
import com.spa.spabooking.repository.AppointmentRepository;

import jakarta.annotation.PostConstruct;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
public class AppointmentController {

    private final AppointmentRepository appointmentRepository;

    public AppointmentController(
            AppointmentRepository appointmentRepository) {

        this.appointmentRepository = appointmentRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== SPA BOOKING API ADDRESSES =====");

        System.out.println("GET    : /api/appointments");
        System.out.println("POST   : /api/appointments");
        System.out.println("PUT    : /api/appointments/{id}");
        System.out.println("PUT    : /api/appointments/{id}/status");
        System.out.println("DELETE : /api/appointments/{id}");

        System.out.println("====================================\n");
    }

    // GET: Display all appointments
    @GetMapping("/api/appointments")
    public List<Appointment> getAllAppointments() {
        return appointmentRepository.findAll();
    }

    // POST: Book a new appointment
    @PostMapping("/api/appointments")
    public Appointment bookAppointment(
            @RequestBody Appointment appointment) {

        appointment.setId(null);
        appointment.setStatus("Pending");

        return appointmentRepository.save(appointment);
    }

    // PUT: Update appointment details
    @PutMapping("/api/appointments/{id}")
    public Appointment updateAppointment(
            @PathVariable Long id,
            @RequestBody Appointment updatedAppointment) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Appointment not found"));

        appointment.setCustomerName(updatedAppointment.getCustomerName());
        appointment.setTreatmentName(updatedAppointment.getTreatmentName());
        appointment.setTherapistName(updatedAppointment.getTherapistName());
        appointment.setAppointmentDate(updatedAppointment.getAppointmentDate());
        appointment.setAppointmentTime(updatedAppointment.getAppointmentTime());

        return appointmentRepository.save(appointment);
    }

    // PUT: Update booking status
    @PutMapping("/api/appointments/{id}/status")
    public Appointment updateStatus(
            @PathVariable Long id,
            @RequestBody Appointment updatedAppointment) {

        Appointment appointment = appointmentRepository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Appointment not found"));

        appointment.setStatus(updatedAppointment.getStatus());

        return appointmentRepository.save(appointment);
    }

    // DELETE: Cancel appointment
    @DeleteMapping("/api/appointments/{id}")
    public String cancelAppointment(@PathVariable Long id) {

        if (!appointmentRepository.existsById(id)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Appointment not found");
        }

        appointmentRepository.deleteById(id);

        return "Appointment cancelled successfully!";
    }
}
