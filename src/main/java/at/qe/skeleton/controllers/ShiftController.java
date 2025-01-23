package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/shift")
public class ShiftController {

    private final ShiftMapper shiftMapper;
    private final UserxMapper userxMapper;
    private final ShiftService shiftService;
    private final UserxService userxService;

    @Autowired
    public ShiftController(ShiftMapper shiftMapper, ShiftService shiftService, UserxMapper userxMapper, UserxService userxService) {
        this.shiftMapper = shiftMapper;
        this.shiftService = shiftService;
        this.userxMapper = userxMapper;
        this.userxService = userxService;
    }

    @GetMapping
    public ResponseEntity<Collection<ShiftDTO>> getAllShifts() {
        Collection<Shift> allShifts = shiftService.getAllShifts();
        List<ShiftDTO> allShiftsMapped = allShifts.stream().map(shiftMapper::mapTo).toList();
        if (allShiftsMapped.isEmpty())
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(allShiftsMapped);
    }

    @PostMapping
    public ResponseEntity<ShiftDTO> createShift(@RequestBody ShiftDTO shiftDTO) {
        Shift createdShift = shiftService.saveShift(shiftMapper.mapFrom(shiftDTO));
        return ResponseEntity.ok(shiftMapper.mapTo(createdShift));
    }

    @PostMapping("/{shiftId}/assign/{userId}")
    public ResponseEntity<ShiftDTO> assignEmployeeToShift(@PathVariable Long shiftId, @PathVariable Long userId) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.assignEmployeeToShift(shiftId, userId));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException | UserDoesNotExistException | UserIsNotAvailableForShiftTimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{shiftId}")
    public ResponseEntity<ShiftDTO> getShiftByID(@PathVariable Long shiftId) {
        Optional<Shift> s = shiftService.loadShift(shiftId);
        return s.map(shift -> ResponseEntity.ok(shiftMapper.mapTo(shift))).orElseGet(() -> ResponseEntity.badRequest().build());
    }

    @DeleteMapping("/remove/{userId}/from/{shiftId}")
    public ResponseEntity<ShiftDTO> removeEmployeeFromShift(@PathVariable Long userId, @PathVariable Long shiftId) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.removeEmployeeFromShift(shiftId, userId));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException | UserDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{shiftId}/employeesNeeded/{employeesNeeded}")
    public ResponseEntity<ShiftDTO> setEmployeesNeeded(@PathVariable Long shiftId, @PathVariable int employeesNeeded) {
        try {
            ShiftDTO shift = shiftMapper.mapTo(shiftService.setEmployeesNeeded(shiftId, employeesNeeded));
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{shiftId}/users")
    public ResponseEntity<List<UserxDTO>> getUsersForShift(@PathVariable Long shiftId) {
        try {
            List<Userx> users = shiftService.getUsersForShift(shiftId);
            List<UserxDTO> userxDTOs = users.stream()
                    .map(userxMapper::mapTo)
                    .toList();
            return ResponseEntity.ok(userxDTOs);
        } catch (ShiftDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{userId}/shifts")
    public ResponseEntity<List<ShiftDTO>> getShiftsForUser(@PathVariable Long userId) {
        try {
            List<Shift> shifts = shiftService.getShiftsForUser(userId);
            List<ShiftDTO> shiftDTOs = shifts.stream()
                    .map(shiftMapper::mapTo)
                    .toList();
            return ResponseEntity.ok(shiftDTOs);
        } catch (UserDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
