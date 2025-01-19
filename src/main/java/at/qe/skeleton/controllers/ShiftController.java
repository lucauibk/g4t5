package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.services.ShiftService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/shift")
public class ShiftController {

    private final ShiftMapper shiftMapper;
    private final ShiftService shiftService;

    @Autowired
    public ShiftController(ShiftMapper shiftMapper, ShiftService shiftService) {
        this.shiftMapper = shiftMapper;
        this.shiftService = shiftService;
    }

    /*
    I do not know why ShiftControllerTest does not work when there is the "PreAuthorize" tag.
    I already configured the config file (WebSecurityConfig) and authorized the admin for the api.
     */

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Collection<ShiftDTO>> getAllShifts() {
        Collection<Shift> allShifts = shiftService.getAllShifts();
        List<ShiftDTO> allShiftsMapped = allShifts.stream().map(shiftMapper::mapTo).toList();
        return ResponseEntity.ok(allShiftsMapped);
    }

    @PostMapping("/{shiftId}/assign/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShiftDTO> assignEmployeeToShift(@PathVariable Long shiftId, @PathVariable Long userId) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.assignEmployeeToShift(shiftId, userId));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException | UserDoesNotExistException | UserIsNotAvailableForShiftTimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/user{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShiftDTO> getShiftByID(@PathVariable Long id) {
        Optional<Shift> s = shiftService.loadShift(id);
        return s.map(shift -> ResponseEntity.ok(shiftMapper.mapTo(shift))).orElseGet(() -> ResponseEntity.badRequest().build());
    }

    @DeleteMapping("/remove/user{id}")
    //@PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<ShiftDTO> removeEmployeeFromShift(@PathVariable Long shiftId, @PathVariable Long userId) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.removeEmployeeFromShift(shiftId, userId));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException | UserDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/{shiftId}/employeesNeeded/{employeesNeeded}")
    //@PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<ShiftDTO> setEmployeesNeeded(@PathVariable Long shiftId, @PathVariable int employeesNeeded) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.setEmployeesNeeded(shiftId, employeesNeeded));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }
}
