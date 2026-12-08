
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.ContactMessage;
import com.spa.spabooking.repository.ContactMessageRepository;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;
import java.util.Map;
import java.util.LinkedHashMap;

@RestController
@RequestMapping("/api/contact-messages")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactMessageRepository contactMessageRepository;

    public ContactController(ContactMessageRepository contactMessageRepository) {
        this.contactMessageRepository = contactMessageRepository;
    }

    // Save a message submitted through the Contact page
    @PostMapping
    public Map<String, String> saveMessage(@RequestBody ContactMessage contactMessage) {

        if (contactMessage.getName() == null || contactMessage.getName().isBlank()
                || contactMessage.getEmail() == null || contactMessage.getEmail().isBlank()
                || contactMessage.getSubject() == null || contactMessage.getSubject().isBlank()
                || contactMessage.getMessage() == null || contactMessage.getMessage().isBlank()) {

            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST, "All fields are required");
        }

        contactMessage.setId(null);
        contactMessage.setCreatedAt(null);

        contactMessageRepository.save(contactMessage);

        return Map.of("message", "Contact message saved successfully");
    }

    // Everyone can view submitted messages
    // Email addresses are not shared publicly
    @GetMapping
    public List<Map<String, Object>> getAllMessages() {

        return contactMessageRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(message -> {
                    Map<String, Object> item = new LinkedHashMap<>();

                    item.put("id", message.getId());
                    item.put("name", message.getName());
                    item.put("subject", message.getSubject());
                    item.put("message", message.getMessage());
                    item.put("createdAt", message.getCreatedAt());

                    return item;
                })
                .toList();
    }
}
