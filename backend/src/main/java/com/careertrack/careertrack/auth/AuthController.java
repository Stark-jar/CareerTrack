
package com.careertrack.careertrack.auth;

import com.careertrack.careertrack.dto.LoginRequest;
import com.careertrack.careertrack.dto.LoginResponse;
import com.careertrack.careertrack.dto.UserRequest;
import com.careertrack.careertrack.entity.User;
import com.careertrack.careertrack.service.PasswordResetService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final PasswordResetService passwordResetService;

    public AuthController(
            AuthService authService,
            PasswordResetService passwordResetService) {

        this.authService = authService;
        this.passwordResetService = passwordResetService;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRequest request) {

        try {
            User user = authService.register(request);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body("User registered successfully: " + user.getEmail());

        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {

        try {
            LoginResponse response = authService.login(request);
            return ResponseEntity.ok(response);

        } catch (RuntimeException ex) {
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .body("Invalid email or password");
        }
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<?> forgotPassword(
            @RequestBody Map<String, String> request) {

        String email = request.get("email");

        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body("Email is required");
        }

        if (!passwordResetService.emailExists(email)) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND)
                    .body("Email does not exist");
        }

        return ResponseEntity.ok("Email exists. You can reset your password.");
    }

    @PostMapping("/reset-password")
    public ResponseEntity<?> resetPassword(
            @RequestBody Map<String, String> request) {

        try {
            String email = request.get("email");
            String newPassword = request.get("newPassword");

            if (email == null || email.isBlank()) {
                return ResponseEntity.badRequest().body("Email is required");
            }

            passwordResetService.resetPassword(email, newPassword);

            return ResponseEntity.ok(
                    "Password reset successfully. Please login."
            );

        } catch (RuntimeException ex) {
            return ResponseEntity.badRequest().body(ex.getMessage());
        }
    }
}
