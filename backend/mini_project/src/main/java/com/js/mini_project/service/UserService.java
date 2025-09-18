package com.js.mini_project.service;

import com.js.mini_project.dto.UserLoginRequest;
import com.js.mini_project.dto.UserRegisterRequest;
import com.js.mini_project.dto.UserResponse;
import com.js.mini_project.entity.User;
import com.js.mini_project.repository.UserRepository;
import org.springframework.stereotype.Service;
 
import java.util.Optional;
import java.util.List;
import java.util.stream.Collectors; 

@Service
public class UserService {
    private final UserRepository userRepository;
 
    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
 
    public UserResponse register(UserRegisterRequest request) {
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        User saved = userRepository.save(user);
        return new UserResponse(saved.getId(), saved.getName(), saved.getEmail());
    }
 
    public UserResponse login(UserLoginRequest request) {
        Optional<User> userOpt = userRepository.findByEmail(request.getEmail());
        if (userOpt.isPresent() && userOpt.get().getPassword().equals(request.getPassword())) {
            User user = userOpt.get();
            return new UserResponse(user.getId(), user.getName(), user.getEmail());
        } else {
            throw new RuntimeException("Invalid email or password");
        }
    }
    public List<UserResponse> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(user -> new UserResponse(user.getId(), user.getName(), user.getEmail()))
                .collect(Collectors.toList());
    }
     
    public UserResponse getUserById(Long id) {
        return userRepository.findById(id)
                .map(user -> new UserResponse(user.getId(), user.getName(), user.getEmail()))
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}