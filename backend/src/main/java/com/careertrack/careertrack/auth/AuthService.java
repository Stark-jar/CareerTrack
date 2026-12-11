
package com.careertrack.careertrack.auth;

import com.careertrack.careertrack.dto.LoginRequest;
import com.careertrack.careertrack.dto.LoginResponse;
import com.careertrack.careertrack.dto.UserRequest;
import com.careertrack.careertrack.entity.User;
import com.careertrack.careertrack.repository.UserRepository;
import com.careertrack.careertrack.config.JwtUtil;


import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;

    public AuthService(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtUtil jwtUtil) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtUtil = jwtUtil;
    }

    public LoginResponse login(LoginRequest request) {

        User user = userRepository
                .findByEmail(request.getEmail())
                .orElse(null);

        if (user == null) {
            throw new RuntimeException("Invalid email or password");
        }

        boolean passwordMatches = passwordEncoder.matches(
                request.getPassword(),
                user.getPassword()
        );

        if (!passwordMatches) {
            throw new RuntimeException("Invalid email or password");
        }

        // Generate JWT token
        String token = jwtUtil.generateToken(user.getEmail());

        // Return login response with token
        return new LoginResponse(
                "Login successful",
                user.getEmail(),
                token
        );
    }

    public boolean checkPassword(String rawPassword) {

        User user = userRepository
                .findByEmail("abhishek.updated@gmail.com")
                .orElseThrow();

        return passwordEncoder.matches(
                rawPassword,
                user.getPassword()
        );
    }
    public User register(UserRequest request) {

    if (userRepository.findByEmail(request.getEmail()).isPresent()) {
        throw new RuntimeException("Email already registered");
    }

    User user = new User();

    user.setFullName(request.getFullName());
    user.setEmail(request.getEmail());

    // Hash password using BCrypt
    user.setPassword(passwordEncoder.encode(request.getPassword()));

    return userRepository.save(user);
}
}
