package at.qe.skeleton.controllers;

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
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ShiftPlan> createShiftPlan(@RequestBody ShiftPlan shiftPlan) {
        ShiftPlan createdShiftPlan = shiftPlanService.createShiftPlan(shiftPlan);
        return ResponseEntity.ok(createdShiftPlan);
    }
}
