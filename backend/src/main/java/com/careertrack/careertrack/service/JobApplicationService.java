
package com.careertrack.careertrack.service;

import com.careertrack.careertrack.repository.JobApplicationRepository;
import com.careertrack.careertrack.repository.UserRepository;
import com.careertrack.careertrack.entity.User;
import com.careertrack.careertrack.entity.JobApplication;
import org.springframework.security.core.context.SecurityContextHolder;
import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class JobApplicationService {

    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;

    public JobApplicationService(
            JobApplicationRepository jobApplicationRepository,
            UserRepository userRepository) {

        this.jobApplicationRepository = jobApplicationRepository;
        this.userRepository = userRepository;
    }

public JobApplication createApplication(JobApplication application) {

    // Get logged-in user's email from JWT authentication
    String email = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

    // Find the user in the database
    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    // Connect application with logged-in user
    application.setUser(user);

    // Save application in database
    return jobApplicationRepository.save(application);
}

public List<JobApplication> getMyApplications() {

    String email = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    return jobApplicationRepository.findByUserId(user.getId());
}


public JobApplication updateApplication(int id, JobApplication updatedApplication) {

    String email = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    JobApplication existingApplication = jobApplicationRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found"));

    if (existingApplication.getUser().getId() != user.getId()) {
        throw new RuntimeException("You cannot update another user's application");
    }

    existingApplication.setCompanyName(updatedApplication.getCompanyName());
    existingApplication.setJobRole(updatedApplication.getJobRole());
    existingApplication.setLocation(updatedApplication.getLocation());
    existingApplication.setSalary(updatedApplication.getSalary());
    existingApplication.setApplicationDate(updatedApplication.getApplicationDate());
    existingApplication.setStatus(updatedApplication.getStatus());

    return jobApplicationRepository.save(existingApplication);
}


public void deleteApplication(int id) {

    String email = SecurityContextHolder
            .getContext()
            .getAuthentication()
            .getName();

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    JobApplication application = jobApplicationRepository
            .findById(id)
            .orElseThrow(() -> new RuntimeException("Application not found"));

    if (application.getUser().getId() != user.getId()) {
        throw new RuntimeException("You cannot delete another user's application");
    }

    jobApplicationRepository.delete(application);
}


}
