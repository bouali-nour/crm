package com.iteam.crmback.controllers;

import java.util.HashMap; // Imports correct b-el package el jdid mte3na
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iteam.crmback.JwtUtils;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AuthController {

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtUtils jwtUtils;

    // Supposons que tu as déjà injecté ton UserRepository ou EmployeeRepository ici
    // @Autowired
    // private UserRepository userRepository;

    @PostMapping("/login")
    public ResponseEntity<?> authenticateUser(@RequestBody Map<String, String> loginRequest) {
        String username = loginRequest.get("username")!=null ? loginRequest.get("username"): loginRequest.get("email");
        String password = loginRequest.get("password");
System.out.println("👉 DEBUG LOGIN: username reçu = " + username + " | password reçu = " + password); // 👈 Hatha bech y-fichi l-data fil console mta3 backend!
    // Simulation Super Admin
if ("superadmin@crm.com".equals(username) || ("boualinour439@gmail.com".equals(username)) && "admin123".equals(password)) {
    List<String> roles = List.of("ROLE_SUPER_ADMIN");
    String token = jwtUtils.generateJwtToken(username, roles);
    
    Map<String, Object> response = new HashMap<>();
    response.put("id", 1);
    response.put("username", "superadmin");
    response.put("email", username);
    response.put("token", token);
    response.put("roles", roles);

    return ResponseEntity.ok(response);
}

// Simulation Employé
if ("employe@crm.com".equals(username) && "employe123".equals(password)) {
    List<String> roles = List.of("ROLE_EMPLOYEE");
    String token = jwtUtils.generateJwtToken(username, roles);

    Map<String, Object> response = new HashMap<>();
    response.put("id", 2);
    response.put("username", "employe");
    response.put("email", username);
    response.put("token", token);
    response.put("roles", roles);

    return ResponseEntity.ok(response);
}

        if ("employe@crm.com".equals(username) && passwordEncoder.matches(password, passwordEncoder.encode("employe123"))) {
            
            List<String> roles = List.of("ROLE_EMPLOYEE");
            String token = jwtUtils.generateJwtToken(username, roles);

            Map<String, Object> response = new HashMap<>();
            response.put("id", 2);
            response.put("username", "employe");
            response.put("email", username);
            response.put("token", token);
            response.put("roles", roles);

            return ResponseEntity.ok(response);
        }

        return ResponseEntity.status(401).body(Map.of("message", "Erreur: Identifiants incorrects."));
    }
}