
package com.careertrack.careertrack.controller;

import com.careertrack.careertrack.entity.JobApplication;
import com.careertrack.careertrack.service.JobApplicationService;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    private final JobApplicationService jobApplicationService;

    public JobApplicationController(
            JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }
    @PostMapping
    public ResponseEntity<JobApplication> createApplication(
        @RequestBody JobApplication application) {

    JobApplication savedApplication =
            jobApplicationService.createApplication(application);

    return ResponseEntity.status(HttpStatus.CREATED)
            .body(savedApplication);
    }

    @GetMapping
    public ResponseEntity<List<JobApplication>> getMyApplications() {

    List<JobApplication> applications =
            jobApplicationService.getMyApplications();

    return ResponseEntity.ok(applications);
    }

    @PutMapping("/{id}")
    public ResponseEntity<JobApplication> updateApplication(
        @PathVariable int id,
        @RequestBody JobApplication application) {

    JobApplication updatedApplication =
            jobApplicationService.updateApplication(id, application);

    return ResponseEntity.ok(updatedApplication);
}
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteApplication(
        @PathVariable int id) {

    jobApplicationService.deleteApplication(id);

    return ResponseEntity.ok("Application deleted successfully");
}
}
