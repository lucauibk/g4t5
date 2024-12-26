package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/shift")
public class ShiftController {
    private final ShiftMapper shiftPlanMapper;
    private final ShiftService shiftService;

    private final UserxService userxService;

    @Autowired
    public ShiftController(ShiftMapper shiftMapper, ShiftService shiftService, UserxService userxService) {
        this.shiftPlanMapper = shiftMapper;
        this.shiftService = shiftService;
        this.userxService = userxService;
    }

    @GetMapping("/admin")
    public ResponseEntity<ShiftDTO> getAdminShiftPlan() throws ShiftDoesNotExistException {
        Userx admin = userxService.getAuthenticatedUser();
        if (!admin.getRoles().contains(UserxRole.ADMIN))
            return ResponseEntity.badRequest().build();
        Shift s = shiftService.loadShift(admin.getId()).orElseThrow(() -> new ShiftDoesNotExistException(admin.getId()));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(s));
    }

    @GetMapping("/user{id}")
    public ResponseEntity<ShiftDTO> getShiftByID(@PathVariable Long id) throws ShiftDoesNotExistException {
        Userx user = userxService.getAuthenticatedUser();
        Shift s = shiftService.loadShift(id).orElseThrow(() -> new ShiftDoesNotExistException(user.getId()));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(s));
    }
}
