package com.siadmess.controller;

import com.siadmess.dto.AuthDTOs.AuthResponse;
import com.siadmess.dto.AuthDTOs.LoginRequest;
import com.siadmess.dto.AuthDTOs.RegisterRequest;
import com.siadmess.dto.AuthDTOs.UserDto;
import com.siadmess.model.User;
import com.siadmess.security.JwtTokenProvider;
import com.siadmess.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthenticationManager authenticationManager;
    private final UserService userService;
    private final JwtTokenProvider tokenProvider;

    public AuthController(AuthenticationManager authenticationManager,
                          UserService userService,
                          JwtTokenProvider tokenProvider) {
        this.authenticationManager = authenticationManager;
        this.userService = userService;
        this.tokenProvider = tokenProvider;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getEmail().toLowerCase().trim(), request.getPassword())
        );

        SecurityContextHolder.getContext().setAuthentication(authentication);
        String jwt = tokenProvider.generateToken(authentication);

        User user = userService.getUserByEmail(request.getEmail());
        UserDto userDto = userService.mapToUserDto(user);

        return ResponseEntity.ok(new AuthResponse(jwt, userDto));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        User registered = userService.registerUser(request);
        String jwt = tokenProvider.generateTokenFromEmail(registered.getEmail());
        UserDto userDto = userService.mapToUserDto(registered);

        return ResponseEntity.ok(new AuthResponse(jwt, userDto));
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(Principal principal) {
        if (principal == null) {
            return ResponseEntity.status(401).build();
        }
        User user = userService.getUserByEmail(principal.getName());
        return ResponseEntity.ok(userService.mapToUserDto(user));
    }
}
