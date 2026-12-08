
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.TherapistSchedule;
import com.spa.spabooking.repository.TherapistScheduleRepository;

import jakarta.annotation.PostConstruct;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api")
public class TherapistScheduleController {

    private final TherapistScheduleRepository scheduleRepository;

    public TherapistScheduleController(
            TherapistScheduleRepository scheduleRepository) {
        this.scheduleRepository = scheduleRepository;
    }

    @PostConstruct
    public void showApiAddresses() {
        System.out.println("\n===== AVAILABILITY API ADDRESSES =====");
        System.out.println("GET    : http://localhost:8080/api/availability");
        System.out.println("POST   : http://localhost:8080/api/availability");
        System.out.println("PUT    : http://localhost:8080/api/availability/{id}");
        System.out.println("DELETE : http://localhost:8080/api/availability/{id}");
        System.out.println("======================================\n");
    }

    @GetMapping("/availability")
    public List<TherapistSchedule> getAvailability() {
        return scheduleRepository.findAll();
    }

    @PostMapping("/availability")
    public TherapistSchedule addSchedule(
            @RequestBody TherapistSchedule schedule) {
        return scheduleRepository.save(schedule);
    }

    @PutMapping("/availability/{id}")
    public TherapistSchedule updateSchedule(
            @PathVariable Long id,
            @RequestBody TherapistSchedule updatedSchedule) {

        TherapistSchedule schedule = scheduleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Schedule not found"));

        schedule.setTherapistName(updatedSchedule.getTherapistName());
        schedule.setScheduleDate(updatedSchedule.getScheduleDate());
        schedule.setStartTime(updatedSchedule.getStartTime());
        schedule.setEndTime(updatedSchedule.getEndTime());
        schedule.setAvailable(updatedSchedule.isAvailable());

        return scheduleRepository.save(schedule);
    }

    @DeleteMapping("/availability/{id}")
    public String deleteSchedule(@PathVariable Long id) {
        scheduleRepository.deleteById(id);
        return "Schedule deleted successfully!";
    }
}
