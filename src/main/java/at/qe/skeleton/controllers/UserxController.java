package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.RoleDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.mappers.AbsenceMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.UserxService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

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

    private final AbsenceMapper absenceMapper;

    @Autowired
    public UserxController(UserxMapper userMapper, AbsenceMapper absenceMapper, UserxService userService) {
        this.userMapper = userMapper;
        this.userService = userService;
        this.absenceMapper = absenceMapper;
    }

    @GetMapping
    public Collection<UserxDTO> getAllUsers() {
        return userService.getAllUsers().stream().map(userMapper::mapTo).toList();
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserxDTO> getUserById(@PathVariable Long id) {
        Optional<Userx> user = userService.loadUser(id);
        return user.map(userMapper::mapTo).map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/me")
    public ResponseEntity<UserxDTO> getCurrentUser() {
        Userx authenticatedUser = userService.getAuthenticatedUser();
        return ResponseEntity.ok(userMapper.mapTo(authenticatedUser));
    }

    @GetMapping("/absents")
    public ResponseEntity<Collection<AbsenceDTO>> getAbsencesFromCurrentUser() {
        Userx authenticatedUser = userService.getAuthenticatedUser();
        Collection<Absence> absences = authenticatedUser.getAbsences();
        return ResponseEntity.ok(absences.stream().map(absenceMapper::mapTo).toList());
    }

    @PostMapping("/absent")
    public ResponseEntity<AbsenceDTO> createAbsence(@Valid @RequestBody AbsenceDTO absenceDTO) {
        Userx user = userService.getAuthenticatedUser();
        AbsenceMapper absenceMapper = new AbsenceMapper();
        Absence absence = absenceMapper.mapFrom(absenceDTO);
        user.getAbsences().add(absence);
        return ResponseEntity.status(HttpStatus.CREATED).body(absenceMapper.mapTo(absence));
    }

    @GetMapping("/authenticated")
    public ResponseEntity<String> isAuthenticated(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }
        return ResponseEntity.ok("User is authenticated: " + userDetails.getUsername());
    }

    @GetMapping("/available/{startDate}/{endDate}")
    public ResponseEntity<List<UserxDTO>> getAvailableEmployees(@PathVariable LocalDateTime startDate, @PathVariable LocalDateTime endDate) {
        List<UserxDTO> users = userService.getAvailableEmployees(startDate, endDate).stream().map(userMapper::mapTo).toList();
        return ResponseEntity.ok(users);
    }

    @GetMapping("/available/{userId}/{startDate}/{endDate}")
    public ResponseEntity<Boolean> isEmployeeAvailable(@PathVariable Long userId, @PathVariable LocalDateTime startDate, @PathVariable LocalDateTime endDate) {
        try {
            boolean isValid = userService.isEmployeeAvailable(userId, startDate, endDate);
            return ResponseEntity.ok(isValid);
        } catch (UserDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @PostMapping("/occupied/{userId}")
    public ResponseEntity<Boolean> addOccupiedToUser(@PathVariable Long userId, @RequestBody String occupiedDate) {
        try {
            boolean isOccupied = userService.addOccupiedToUser(userId, occupiedDate);
            return ResponseEntity.ok(isOccupied);
        } catch (UserDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/occupied/{userId}")
    public ResponseEntity<Boolean> removeOccupiedByUserId(@PathVariable Long userId, @RequestBody String occupiedDate) {
        try {
            boolean isOccupied = userService.removeOccupiedByUserId(userId, occupiedDate);
            return ResponseEntity.ok(isOccupied);
        } catch (UserDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/managers")
    public ResponseEntity<List<UserxDTO>> getManagers() {
        try {
            List<UserxDTO> managers = userService.getManagers().stream().map(userMapper::mapTo).toList();
            return ResponseEntity.ok(managers);
        } catch (RoleDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/employees")
    public ResponseEntity<List<UserxDTO>> getEmployees() {
        try {
            List<UserxDTO> employees = userService.getEmployees().stream().map(userMapper::mapTo).toList();
            return ResponseEntity.ok(employees);
        } catch (RoleDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
