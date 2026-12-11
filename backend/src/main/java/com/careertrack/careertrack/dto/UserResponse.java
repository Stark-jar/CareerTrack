
package com.careertrack.careertrack.dto;

import java.time.LocalDateTime;

public class UserResponse {

    private int id;
    private String fullName;
    private String email;
    private LocalDateTime createdAt;

    public UserResponse(int id, String fullName, String email,
                        LocalDateTime createdAt) {
        this.id = id;
        this.fullName = fullName;
        this.email = email;
        this.createdAt = createdAt;
    }

    public int getId() {
        return id;
    }

    public String getFullName() {
        return fullName;
    }

    public String getEmail() {
        return email;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
