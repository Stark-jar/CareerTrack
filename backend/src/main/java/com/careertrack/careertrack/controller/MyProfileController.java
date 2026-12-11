
package com.careertrack.careertrack.controller;

import com.careertrack.careertrack.dto.UserResponse;
import com.careertrack.careertrack.entity.User;
import com.careertrack.careertrack.repository.UserRepository;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/profile")
public class MyProfileController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public MyProfileController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Get logged-in user's profile
    @GetMapping
    public ResponseEntity<UserResponse> getMyProfile(
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(
                new UserResponse(
                        user.getId(),
                        user.getFullName(),
                        user.getEmail(),
                        user.getCreatedAt()
                )
        );
    }

    // Update logged-in user's profile
    @PutMapping
    public ResponseEntity<?> updateMyProfile(
            @RequestBody Map<String, String> request,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        String fullName = request.get("fullName");
        String email = request.get("email");

        if (fullName == null || fullName.isBlank()
                || email == null || email.isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Name and email are required.");
        }

        String newEmail = email.trim();

        if (!newEmail.equalsIgnoreCase(user.getEmail())
                && userRepository.existsByEmail(newEmail)) {
            return ResponseEntity.badRequest()
                    .body("Email is already registered.");
        }

        user.setFullName(fullName.trim());
        user.setEmail(newEmail);

        User updatedUser = userRepository.save(user);

        return ResponseEntity.ok(
                new UserResponse(
                        updatedUser.getId(),
                        updatedUser.getFullName(),
                        updatedUser.getEmail(),
                        updatedUser.getCreatedAt()
                )
        );
    }

    // Change logged-in user's password
    @PutMapping("/change-password")
    public ResponseEntity<String> changePassword(
            @RequestBody Map<String, String> request,
            Authentication authentication) {

        User user = userRepository
                .findByEmail(authentication.getName())
                .orElse(null);

        if (user == null) {
            return ResponseEntity.notFound().build();
        }

        String currentPassword = request.get("currentPassword");
        String newPassword = request.get("newPassword");

        if (currentPassword == null || newPassword == null
                || currentPassword.isBlank() || newPassword.isBlank()) {
            return ResponseEntity.badRequest()
                    .body("Current and new passwords are required.");
        }

        if (!passwordEncoder.matches(currentPassword, user.getPassword())) {
            return ResponseEntity.badRequest()
                    .body("Current password is incorrect.");
        }

        if (newPassword.length() < 8) {
            return ResponseEntity.badRequest()
                    .body("New password must contain at least 8 characters.");
        }

        user.setPassword(passwordEncoder.encode(newPassword));
        userRepository.save(user);

        return ResponseEntity.ok("Password changed successfully.");
    }
}
