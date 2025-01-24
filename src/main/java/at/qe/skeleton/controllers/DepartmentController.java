package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.DepartmentNotFoundException;
import at.qe.skeleton.mappers.*;
import at.qe.skeleton.model.*;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Collection;
import java.util.List;
import java.util.Objects;
import java.util.Optional;

@RestController
@RequestMapping("/api/department")
public class DepartmentController {

    private final DepartmentService departmentService;
    private final DepartmentMapper departmentMapper;

    private final UserxMapper userxMapper;
    private final UserxService userxService;

    private final ShiftMapper shiftMapper;
    private final ShiftPlanMapper shiftPlanMapper;

    @Autowired
    public DepartmentController(DepartmentMapper departmentMapper, DepartmentService departmentService, UserxService userxService, UserxMapper userxMapper, ShiftMapper shiftMapper, ShiftPlanMapper shiftPlanMapper) {
        this.departmentService = departmentService;
        this.departmentMapper = departmentMapper;
        this.userxService = userxService;
        this.userxMapper = userxMapper;
        this.shiftMapper = shiftMapper;
        this.shiftPlanMapper = shiftPlanMapper;
    }

    @GetMapping
    public ResponseEntity<Collection<DepartmentDTO>> getAllDepartments() {
        Collection<Department> allDepartments = departmentService.getAllDepartments();
        List<DepartmentDTO> allDepartmentsMapped = allDepartments.stream().map(departmentMapper::mapTo).toList();
        if (allDepartmentsMapped.isEmpty())
            return ResponseEntity.notFound().build();
        return ResponseEntity.ok(allDepartmentsMapped);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<Long> getDepartmentIdByUserId(@PathVariable Long userId) {
        if (userId == null)
            return ResponseEntity.badRequest().build();
        Userx user = userxService.loadUser(userId).orElse(null);
        return user == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(user.getDepartment().getId());
    }

    @GetMapping("/manager/{managerId}")
    public ResponseEntity<List<DepartmentDTO>> getDepartmentIdsByManagerId(@PathVariable Long managerId) {
        if (managerId == null)
            return ResponseEntity.badRequest().build();
        Userx user = userxService.loadUser(managerId).orElse(null);
        if (user == null || !user.getRoles().contains(UserxRole.MANAGER))
            return ResponseEntity.notFound().build();
        Collection<Department> deps = departmentService.getAllDepartments();
        Collection<Department> allDepartmentsManagedByManager = deps.stream().filter((dep) -> Objects.equals(dep.getManagerId(), user.getId())).toList();
        return ResponseEntity.ok(allDepartmentsManagedByManager.stream().map(departmentMapper::mapTo).toList());
    }

    @GetMapping("/current")
    public ResponseEntity<DepartmentDTO> getDepartmentByCurrentUser() {
        Userx currUser = userxService.getAuthenticatedUser();
        if (currUser == null)
            return ResponseEntity.internalServerError().build();
        Department department = departmentService.getDepartmentById(currUser.getDepartment().getId()).orElse(null);
        return department == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(departmentMapper.mapTo(department));
    }

    @GetMapping("/{departmentId}/{weekStartDate}")
    public ResponseEntity<Collection<ShiftDTO>> getShiftsByDepartmentIdAndWeekStartDate(@PathVariable Long departmentId, @PathVariable String weekStartDate) {
        System.out.println("WeekStartdate"+weekStartDate);
        if (departmentId == null || weekStartDate == null)
            return ResponseEntity.badRequest().build();
        Optional<Department> department = departmentService.getDepartmentById(departmentId);
        if (department.isEmpty())
            return ResponseEntity.notFound().build();
        Collection<ShiftPlan> shiftPlans = department.get().getShiftPlans();
        Collection<Shift> shifts = shiftPlans.stream()
                .filter(shiftPlan -> shiftPlan.getWeekStartDate().equals(LocalDate.parse(weekStartDate, DateTimeFormatter.ofPattern("yyyy-MM-dd"))))
                .map(ShiftPlan::getShifts)
                .flatMap(Collection::stream).toList();
        return shifts.isEmpty() ?  ResponseEntity.notFound().build() : ResponseEntity.ok(shifts.stream().map(shiftMapper::mapTo).toList());
    }

    @GetMapping("/shiftPlan/{departmentId}/{weekStartDate}")
    public ResponseEntity<Collection<ShiftPlanDTO>> getShiftPlanByDepartmentIdAndWeekStartDate(@PathVariable Long departmentId, @PathVariable String weekStartDate) {
        if (departmentId == null || weekStartDate == null)
            return ResponseEntity.badRequest().build();
        Optional<Department> department = departmentService.getDepartmentById(departmentId);
        if (department.isEmpty())
            return ResponseEntity.notFound().build();
        Collection<ShiftPlan> shiftPlans = department.get().getShiftPlans();
        Collection<ShiftPlan> filtered = shiftPlans.stream()
                .filter(sp -> sp.getWeekStartDate().equals(LocalDate.parse(weekStartDate, DateTimeFormatter.ofPattern("yyyy-MM-dd"))))
                .toList();
        return filtered.isEmpty() ?
                ResponseEntity.notFound().build() :
                ResponseEntity.ok(filtered.stream().map(shiftPlanMapper::mapTo).toList());
    }

    @PostMapping("/save")
    public ResponseEntity<DepartmentDTO> saveDepartment(@RequestBody DepartmentDTO departmentDTO) {
        Department createdDepartment = departmentService.saveDepartment(departmentMapper.mapFrom(departmentDTO));
        return ResponseEntity.ok(departmentMapper.mapTo(createdDepartment));
    }

    @GetMapping("/{departmentId}/users")
    public ResponseEntity<Collection<UserxDTO>> getUsersByDepartment(@PathVariable Long departmentId) {
        try {
            Collection<UserxDTO> users = departmentService.getUsersByDepartmentId(departmentId).stream()
                    .map(userxMapper::mapTo)
                    .toList();
            return ResponseEntity.ok(users);
        } catch (DepartmentNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{departmentId}")
    public ResponseEntity<Void> deleteDepartment(@PathVariable Long departmentId) {
        try {
            departmentService.deleteDepartment(departmentId);
            return ResponseEntity.noContent().build();
        } catch (DepartmentNotFoundException e) {
            return ResponseEntity.notFound().build();
        }
    }
}
