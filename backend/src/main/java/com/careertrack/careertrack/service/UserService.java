
package com.careertrack.careertrack.service;

import com.careertrack.careertrack.entity.User;
import com.careertrack.careertrack.repository.UserRepository;

import org.springframework.stereotype.Service;
import java.util.List;
import com.careertrack.careertrack.dto.UserRequest;
import com.careertrack.careertrack.dto.UserResponse;
import org.springframework.security.crypto.password.PasswordEncoder;
import com.careertrack.careertrack.dto.UserUpdateRequest;

@Service
public class UserService {
    

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    

    
    public UserService(UserRepository userRepository,
                   PasswordEncoder passwordEncoder) {
    this.userRepository = userRepository;
    this.passwordEncoder = passwordEncoder;
}

    // Get all users
    // Get all users
    public List<UserResponse> getAllUsers() {

      List<User> users = userRepository.findAll();

       return users.stream()
            .map(user -> new UserResponse(
                    user.getId(),
                    user.getFullName(),
                    user.getEmail(),
                    user.getCreatedAt()
            ))
            .toList();
}


    // Get user by ID
    public UserResponse getUserById(int id) {

    User user = userRepository.findById(id).orElse(null);

    if (user == null) {
        return null;
    }

    return new UserResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getCreatedAt()
    );
}

    // Save user
    public User saveUser(User user) {
        return userRepository.save(user);
    }

    // Delete user
    public boolean deleteUser(int id) {

    if (!userRepository.existsById(id)) {
        return false;
    }

    userRepository.deleteById(id);
    return true;
}

    public UserResponse registerUser(UserRequest request) {

    User user = new User();

    user.setFullName(request.getFullName());
    user.setEmail(request.getEmail());

    // Hash the password
    user.setPassword(passwordEncoder.encode(request.getPassword()));

    // Save user into database
    User savedUser = userRepository.save(user);

    // Return response without password
    return new UserResponse(
        savedUser.getId(),
        savedUser.getFullName(),
        savedUser.getEmail(),
        savedUser.getCreatedAt()
    );
}

public UserResponse updateUser(int id, UserUpdateRequest request) {

    User user = userRepository.findById(id).orElse(null);

    if (user == null) {
        return null;
    }

    user.setFullName(request.getFullName());
    user.setEmail(request.getEmail());

    // Hash the updated password
    user.setPassword(passwordEncoder.encode(request.getPassword()));

    User updatedUser = userRepository.save(user);

    return new UserResponse(
            updatedUser.getId(),
            updatedUser.getFullName(),
            updatedUser.getEmail(),
            updatedUser.getCreatedAt()
    );
}

    
    
}
