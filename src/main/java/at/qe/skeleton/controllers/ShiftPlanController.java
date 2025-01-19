package at.qe.skeleton.controllers;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.ShiftPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/shiftPlans")
public class ShiftPlanController {

    private final ShiftPlanService shiftPlanService;

    @Autowired
    public ShiftPlanController(ShiftPlanService shiftPlanService) {
        this.shiftPlanService = shiftPlanService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShiftPlanDTO> createShiftPlan(@RequestBody ShiftPlanDTO shiftPlanDTO) {
        ShiftPlan createdShiftPlan = shiftPlanService.createShiftPlan(shiftPlanMapper.mapFrom(shiftPlanDTO));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(createdShiftPlan));
    }

    @PostMapping("/{shiftPlanId}/addShift")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ShiftDTO> addShift(@PathVariable Long shiftPlanId, @RequestBody ShiftDTO shift) {
        try {
            Shift createdShift = shiftPlanService.addShift(shiftPlanId, shift);
            return ResponseEntity.ok(createdShift);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{shiftPlanId}/remove/{shiftId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Void> removeShift(@PathVariable Long shiftPlanId, @PathVariable Long shiftId) {
        try {
            shiftPlanService.removeShift(shiftPlanId, shiftId);
            return ResponseEntity.ok().build();
        } catch (ShiftDoesNotExistException | ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Collection<ShiftPlanDTO>> getAllShiftPlans() {
        Userx admin = userxService.getAuthenticatedUser();
        if (!admin.getRoles().contains(UserxRole.ADMIN))
            return ResponseEntity.badRequest().build();
        var s = shiftPlanService.getAllShiftPlans().stream().map(shiftPlanMapper::mapTo).toList();
        return ResponseEntity.ok(s);
    }

    @GetMapping("/{shiftPlanId}/validate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Boolean> validateShiftPlan(@PathVariable Long shiftPlanId) {
        try {
            boolean isValid = shiftPlanService.validateShiftPlan(shiftPlanId);
            return ResponseEntity.ok(isValid);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
