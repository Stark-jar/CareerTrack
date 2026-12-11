
package com.careertrack.careertrack.entity;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "job_applications")
public class JobApplication {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String companyName;
    private String jobRole;
    private String location;
    private String salary;

    private LocalDate applicationDate;

    private String status;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;


public int getId() {
    return id;
}

public String getCompanyName() {
    return companyName;
}

public void setCompanyName(String companyName) {
    this.companyName = companyName;
}

public String getJobRole() {
    return jobRole;
}

public void setJobRole(String jobRole) {
    this.jobRole = jobRole;
}

public String getLocation() {
    return location;
}

public void setLocation(String location) {
    this.location = location;
}

public String getSalary() {
    return salary;
}

public void setSalary(String salary) {
    this.salary = salary;
}

public LocalDate getApplicationDate() {
    return applicationDate;
}

public void setApplicationDate(LocalDate applicationDate) {
    this.applicationDate = applicationDate;
}

public String getStatus() {
    return status;
}

public void setStatus(String status) {
    this.status = status;
}

public User getUser() {
    return user;
}

public void setUser(User user) {
    this.user = user;
}

}
