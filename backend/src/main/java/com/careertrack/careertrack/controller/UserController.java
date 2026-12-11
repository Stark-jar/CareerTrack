
package com.careertrack.careertrack.controller;

import com.careertrack.careertrack.service.UserService;
import com.careertrack.careertrack.dto.UserRequest;
import com.careertrack.careertrack.dto.UserResponse;
import com.careertrack.careertrack.dto.UserUpdateRequest;



import org.springframework.web.bind.annotation.*;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    // Get all users
    @GetMapping
    public List<UserResponse> getAllUsers() {
        return userService.getAllUsers();
    }

    // Get user by ID
    @GetMapping("/{id}")
    public UserResponse getUserById(@PathVariable int id) {
        return userService.getUserById(id);
    }

    // Register user
    @PostMapping
    public ResponseEntity<UserResponse> registerUser(
            @RequestBody UserRequest request) {

        UserResponse response = userService.registerUser(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }
    @DeleteMapping("/{id}")
public ResponseEntity<String> deleteUser(@PathVariable int id) {

    boolean deleted = userService.deleteUser(id);

    if (!deleted) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body("User not found");
    }

    return ResponseEntity.ok("User deleted successfully");
}

@PutMapping("/{id}")
public ResponseEntity<?> updateUser(
        @PathVariable int id,
        @RequestBody UserUpdateRequest request) {

    UserResponse response = userService.updateUser(id, request);

    if (response == null) {
        return ResponseEntity
                .status(HttpStatus.NOT_FOUND)
                .body("User not found");
    }

    return ResponseEntity.ok(response);
}

}
