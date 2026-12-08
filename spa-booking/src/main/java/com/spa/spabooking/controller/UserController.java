
package com.spa.spabooking.controller;

import com.spa.spabooking.entity.User;
import com.spa.spabooking.repository.UserRepository;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.Map;
import java.util.Set;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
public class UserController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    private static final Set<String> AVATARS = Set.of(
        "avatar1", "avatar2", "avatar3", "avatar4",
        "avatar5", "avatar6", "avatar7", "avatar8"
    );

    public UserController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // REGISTER
    @PostMapping("/register")
    public Map<String, Object> register(
            @RequestBody UserRequest request) {

        if (request.name == null || request.name.isBlank()
                || request.email == null || request.email.isBlank()
                || request.password == null
                || request.password.length() < 8) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Please enter all details. Password must have at least 8 characters."
            );
        }

        String email = request.email.trim().toLowerCase();

        if (userRepository.findByEmail(email).isPresent()) {
            throw new ResponseStatusException(
                HttpStatus.CONFLICT,
                "This email is already registered. Please login."
            );
        }

        String avatar = request.avatar;

        if (avatar == null || avatar.isBlank()) {
            avatar = "avatar1";
        }

        if (!AVATARS.contains(avatar)) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Please select a valid avatar."
            );
        }

        User user = new User();

        user.setName(request.name.trim());
        user.setEmail(email);
        user.setPasswordHash(
            passwordEncoder.encode(request.password)
        );
        user.setRole("CUSTOMER");
        user.setAvatar(avatar);

        User savedUser = userRepository.save(user);

        return Map.of(
            "message", "Registration successful!",
            "id", savedUser.getId(),
            "name", savedUser.getName(),
            "email", savedUser.getEmail(),
            "role", savedUser.getRole(),
            "avatar", savedUser.getAvatar()
        );
    }

    // LOGIN
    @PostMapping("/login")
    public Map<String, Object> login(
            @RequestBody UserRequest request,
            HttpSession session) {

        if (request.email == null || request.password == null) {
            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Email and password are required."
            );
        }

        String email = request.email.trim().toLowerCase();

        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password."
            ));

        if (!passwordEncoder.matches(
                request.password, user.getPasswordHash())) {

            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Invalid email or password."
            );
        }

        session.setAttribute("userId", user.getId());
        session.setAttribute("userRole", user.getRole());

        return Map.of(
            "message", "Login successful!",
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole(),
            "avatar", user.getAvatar() == null
                ? "avatar1" : user.getAvatar()
        );
    }

    // CUSTOMER PROFILE
    @GetMapping("/profile")
    public Map<String, Object> profile(HttpSession session) {

        Long userId = (Long) session.getAttribute("userId");

        if (userId == null) {
            throw new ResponseStatusException(
                HttpStatus.UNAUTHORIZED,
                "Please login first."
            );
        }

        User user = userRepository.findById(userId)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Customer not found."
            ));

        return Map.of(
            "id", user.getId(),
            "name", user.getName(),
            "email", user.getEmail(),
            "role", user.getRole(),
            "avatar", user.getAvatar() == null
                ? "avatar1" : user.getAvatar()
        );
    }

    // LOGOUT
    @PostMapping("/logout")
    public Map<String, String> logout(HttpSession session) {

        session.invalidate();

        return Map.of(
            "message", "Logged out successfully!"
        );
    }

    public static class UserRequest {
        public String name;
        public String email;
        public String password;
        public String avatar;
    }
}
