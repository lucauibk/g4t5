package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.dtos.UserxDTO;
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
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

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
    @PreAuthorize("hasAuthority('ADMIN')")
    public Collection<Userx> getAllUsers() {
        return userService.getAllUsers();
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Userx> getUserById(@PathVariable Long id) {
        Optional<Userx> user = userService.loadUser(id);
        return user.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping("/absent")
    public ResponseEntity<AbsenceDTO> createAbsence(@Valid @RequestBody AbsenceDTO absenceDTO) {
        Userx user = userService.getAuthenticatedUser();
        AbsenceMapper absenceMapper = new AbsenceMapper();
        Absence absence = absenceMapper.mapFrom(absenceDTO);
        user.getAbsences().add(absence);
        return ResponseEntity.status(HttpStatus.CREATED).body(absenceMapper.mapTo(absence));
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
}
