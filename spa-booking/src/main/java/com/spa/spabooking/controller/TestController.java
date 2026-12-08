
package com.spa.spabooking.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @GetMapping("/api/test")
    public String testAPI() {
        return "Spa and Wellness Booking System Backend is Working!";
    }
}
