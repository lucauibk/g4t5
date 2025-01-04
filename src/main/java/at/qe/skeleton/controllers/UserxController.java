package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.AvailabilityDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.mappers.AvailabilityMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Availability;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collection;

/**
 * Userx endpoints exposed by the server.
 *
 * This class is part of the skeleton project provided for students of the
 * course "Software Architecture" offered by Innsbruck University.
 */
@RestController
@RequestMapping("/api/users")
public class UserxController {
 
    private final UserxMapper userMapper;
    private final UserxService userService;

    private final AvailabilityMapper availabilityMapper;

    @Autowired
    public UserxController(UserxMapper userMapper, AvailabilityMapper availabilityMapper, UserxService userService) {
        this.userMapper = userMapper;
        this.userService = userService;
        this.availabilityMapper = availabilityMapper;
    }
    
    @GetMapping("/me")
    public ResponseEntity<UserxDTO> getCurrentUser() {
        Userx authenticatedUser = userService.getAuthenticatedUser();
        return ResponseEntity.ok(userMapper.mapTo(authenticatedUser));
    }

    @GetMapping("/absents")
    public ResponseEntity<Collection<AvailabilityDTO>> getAvailabilitiesFromCurrentUser() {
        Userx authenticatedUser = userService.getAuthenticatedUser();
        Collection<Availability> availabilities = authenticatedUser.getAvailabilities();
        return ResponseEntity.ok(availabilities.stream().map(availabilityMapper::mapTo).toList());
    }

    @GetMapping("/authenticated")
    public ResponseEntity<String> isAuthenticated(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }
        return ResponseEntity.ok("User is authenticated: " + userDetails.getUsername());
    }
}
