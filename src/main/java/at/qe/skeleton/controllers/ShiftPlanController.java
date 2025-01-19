package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.mappers.ShiftPlanMapper;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftPlanService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;

@RestController
@RequestMapping("/api/shiftPlans")
public class ShiftPlanController {

    private final ShiftPlanService shiftPlanService;
    private final ShiftPlanMapper shiftPlanMapper;

    private final ShiftMapper shiftMapper;

    private final UserxService userxService;

    @Autowired
    public ShiftPlanController(ShiftPlanService shiftPlanService, ShiftPlanMapper shiftPlanMapper, ShiftMapper shiftMapper, UserxService userxService) {
        this.shiftPlanService = shiftPlanService;
        this.userxService = userxService;
        this.shiftPlanMapper = shiftPlanMapper;
        this.shiftMapper = shiftMapper;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public ResponseEntity<ShiftPlanDTO> createShiftPlan(@RequestBody ShiftPlanDTO shiftPlanDTO) {
        ShiftPlan createdShiftPlan = shiftPlanService.createShiftPlan(shiftPlanMapper.mapFrom(shiftPlanDTO));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(createdShiftPlan));
    }

    @PostMapping("/{shiftPlanId}/addShift")
    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public ResponseEntity<ShiftDTO> addShift(@PathVariable Long shiftPlanId, @RequestBody ShiftDTO shift) {
        try {
            ShiftDTO createdShift = shiftMapper.mapTo(shiftPlanService.addShift(shiftPlanId, shiftMapper.mapFrom(shift)));
            return ResponseEntity.ok(createdShift);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @DeleteMapping("/{shiftPlanId}/remove/{shiftId}")
    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public ResponseEntity<Void> removeShift(@PathVariable Long shiftPlanId, @PathVariable Long shiftId) {
        try {
            shiftPlanService.removeShift(shiftPlanId, shiftId);
            return ResponseEntity.ok().build();
        } catch (ShiftDoesNotExistException | ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public ResponseEntity<Collection<ShiftPlanDTO>> getAllShiftPlans() {
        Userx admin = userxService.getAuthenticatedUser();
        if (!admin.getRoles().contains(UserxRole.ADMIN))
            return ResponseEntity.badRequest().build();
        var s = shiftPlanService.getAllShiftPlans().stream().map(shiftPlanMapper::mapTo).toList();
        return ResponseEntity.ok(s);
    }

    @GetMapping("/{shiftPlanId}/validate")
    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public ResponseEntity<Boolean> validateShiftPlan(@PathVariable Long shiftPlanId) {
        try {
            boolean isValid = shiftPlanService.validateShiftPlan(shiftPlanId);
            return ResponseEntity.ok(isValid);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/department/{departmentId}")
    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public ResponseEntity<Collection<ShiftPlanDTO>> getShiftPlansByDepartment(@PathVariable Long departmentId) {
        var shiftPlans = shiftPlanService.getShiftPlansByDepartment(departmentId)
                .stream()
                .map(shiftPlanMapper::mapTo)
                .toList();
        return ResponseEntity.ok(shiftPlans);
    }
}
