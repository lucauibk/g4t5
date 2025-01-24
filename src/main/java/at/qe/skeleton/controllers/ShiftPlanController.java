package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.exceptions.*;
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
    public ResponseEntity<ShiftPlanDTO> createShiftPlan(@RequestBody ShiftPlanDTO shiftPlanDTO) {
        ShiftPlan createdShiftPlan = shiftPlanService.createShiftPlan(shiftPlanMapper.mapFrom(shiftPlanDTO));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(createdShiftPlan));
    }

    @PostMapping("/{shiftPlanId}/addShift")
    public ResponseEntity<ShiftDTO> addShift(@PathVariable Long shiftPlanId, @RequestBody ShiftDTO shift) {
        try {

            ShiftDTO createdShift = shiftMapper.mapTo(shiftPlanService.addShift(shiftPlanId, shiftMapper.mapFrom(shift)));

            return ResponseEntity.ok(createdShift);
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{shiftPlanId}/remove/{shiftId}")
    public ResponseEntity<ShiftPlanDTO> removeShift(@PathVariable Long shiftPlanId, @PathVariable Long shiftId) {
        try {
            var s = shiftPlanService.removeShift(shiftPlanId, shiftId);
            return ResponseEntity.ok().body(shiftPlanMapper.mapTo(s));
        } catch (ShiftDoesNotExistException | ShiftPlanDoesNotExistException | UserDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/{oldShiftPlanId}/copy/{newShiftPlanWeekStartDate}")
    public ResponseEntity<ShiftPlanDTO> copyOldShiftPlanAndCreateNew(@PathVariable Long oldShiftPlanId, @PathVariable String newShiftPlanWeekStartDate) {
        try {
            ShiftPlan s = shiftPlanService.copyOldShiftPlan(oldShiftPlanId, newShiftPlanWeekStartDate);
            return ResponseEntity.ok().body(shiftPlanMapper.mapTo(s));
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping
    public ResponseEntity<Collection<ShiftPlanDTO>> getAllShiftPlans() {
        var s = shiftPlanService.getAllShiftPlans().stream().map(shiftPlanMapper::mapTo).toList();
        return ResponseEntity.ok(s);
    }

    @GetMapping("/{shiftPlanId}/validate")
    public ResponseEntity<String> validateShiftPlan(@PathVariable Long shiftPlanId) {
        try {
            shiftPlanService.validateShiftPlan(shiftPlanId);
            return ResponseEntity.ok("ShiftPlan is valid");
        } catch (ShiftPlanDoesNotExistException e) {
            return ResponseEntity.badRequest().body("ShiftPlan does not exist");
        } catch (ShiftIsNotValidException e) {
            return ResponseEntity.badRequest().body("ShiftPlan has a shift that is not valid");
        } catch (ShiftHasNotEnoughEmployeesException e) {
            return ResponseEntity.badRequest().body("ShiftPlan has not enough employees");
        } catch (ShiftPlanIsEmptyException e) {
            return ResponseEntity.badRequest().body("ShiftPlan is empty");
        }
    }

    @GetMapping("/department/{departmentId}")
    public ResponseEntity<Collection<ShiftPlanDTO>> getShiftPlansByDepartment(@PathVariable Long departmentId) {
        var shiftPlans = shiftPlanService.getShiftPlansByDepartment(departmentId)
                .stream()
                .map(shiftPlanMapper::mapTo)
                .toList();
        return ResponseEntity.ok(shiftPlans);
    }
    //getshiftplan for users without permission 
}
