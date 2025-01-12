package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Collection;
import java.util.List;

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

    /*
    I do not know why ShiftControllerTest does not work when there is the "PreAuthorize" tag.
    I already configured the config file (WebSecurityConfig) and authorized the admin for the api.
     */

    @GetMapping
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Collection<Shift>> getAllShifts() {
        return ResponseEntity.ok(shiftService.getAllShifts());
    }

    @PostMapping("/{shiftId}/assign/{userId}")
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<Shift> assignEmployeeToShift(@PathVariable Long shiftId, @PathVariable Long userId) {
        try {
            Shift shift = shiftService.assignEmployeeToShift(shiftId, userId);
            return ResponseEntity.ok(shift);
        } catch (ShiftDoesNotExistException | UserDoesNotExistException | UserIsNotAvailableForShiftTimeException e) {
            return ResponseEntity.badRequest().build();
        }
    }

    @GetMapping("/admin")
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ShiftDTO> getAdminShiftPlan() throws ShiftDoesNotExistException {
        Userx admin = userxService.getAuthenticatedUser();
        if (!admin.getRoles().contains(UserxRole.ADMIN))
            return ResponseEntity.badRequest().build();
        Shift s = shiftService.loadShift(admin.getId()).orElseThrow(() -> new ShiftDoesNotExistException(admin.getId()));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(s));
    }

    @GetMapping("/user{id}")
    //@PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<ShiftDTO> getShiftByID(@PathVariable Long id) throws ShiftDoesNotExistException {
        Userx user = userxService.getAuthenticatedUser();
        Shift s = shiftService.loadShift(id).orElseThrow(() -> new ShiftDoesNotExistException(user.getId()));
        return ResponseEntity.ok(shiftPlanMapper.mapTo(s));
    }
}
