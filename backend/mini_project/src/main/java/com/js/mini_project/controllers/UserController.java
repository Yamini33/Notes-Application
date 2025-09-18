//package com.js.mini_project.controllers;
//
//import com.js.mini_project.dto.UserLoginRequest;
//import com.js.mini_project.dto.UserRegisterRequest;
//import com.js.mini_project.dto.UserResponse;
//import com.js.mini_project.service.UserService;
//import org.springframework.web.bind.annotation.*;
// 
//import java.util.List;
// 
//@CrossOrigin(origins = "http://localhost:5173")
//@RestController
//@RequestMapping("/api/users")
//public class UserController {
// 
//    private final UserService userService;
// 
//    public UserController(UserService userService) {
//        this.userService = userService;
//    }
// 
//    @PostMapping("/register")
//    public UserResponse register(@RequestBody UserRegisterRequest request) {
//        return userService.register(request);
//    }
// 
//    @PostMapping("/login")
//    public UserResponse login(@RequestBody UserLoginRequest request) {
//        return userService.login(request);
//    }
// 
//    
//    @GetMapping
//    public List<UserResponse> getAllUsers() {
//        return userService.getAllUsers();
//    }
// 
//    
//    @GetMapping("/{id}")
//    public UserResponse getUserById(@PathVariable Long id) {
//        return userService.getUserById(id);
//    }
//}
package com.js.mini_project.controllers;

import com.js.mini_project.dto.UserLoginRequest;
import com.js.mini_project.dto.UserRegisterRequest;
import com.js.mini_project.dto.UserResponse;
import com.js.mini_project.service.UserService;

import jakarta.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserService userService;

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody UserRegisterRequest request) {
        UserResponse response = userService.register(request);
        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<UserResponse> login(@Valid @RequestBody UserLoginRequest request) {
        UserResponse response = userService.login(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping
    public ResponseEntity<List<UserResponse>> getAllUsers() {
        List<UserResponse> users = userService.getAllUsers();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getUserById(@PathVariable Long id) {
        UserResponse user = userService.getUserById(id);
        return ResponseEntity.ok(user);
    }
}
