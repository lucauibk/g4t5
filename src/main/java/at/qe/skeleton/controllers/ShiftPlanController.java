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
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<ShiftPlan> createShiftPlan(@RequestBody ShiftPlan shiftPlan) {
        ShiftPlan createdShiftPlan = shiftPlanService.createShiftPlan(shiftPlan);
        return ResponseEntity.ok(createdShiftPlan);
    }

    @PostMapping("/add/{shiftPlanId}")
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<Shift> addShift(@PathVariable Long shiftPlanId, @RequestBody Shift shift) {
        try {
            Shift createdShift = shiftPlanService.addShift(shiftPlanId, shift);
            return ResponseEntity.ok(createdShift);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{shiftPlanId}/{shiftId}")
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<Void> removeShift(@PathVariable Long shiftPlanId, @PathVariable Long shiftId) {
        try {
            shiftPlanService.removeShift(shiftPlanId, shiftId);
            return ResponseEntity.ok().build();
        } catch (ShiftDoesNotExistException | ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/validate/{shiftPlanId}")
    @PreAuthorize("hasAuthority('MANAGER')")
    public ResponseEntity<Boolean> validateShiftPlan(@PathVariable Long shiftPlanId) {
        try {
            boolean isValid = shiftPlanService.validateShiftPlan(shiftPlanId);
            return ResponseEntity.ok(isValid);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
