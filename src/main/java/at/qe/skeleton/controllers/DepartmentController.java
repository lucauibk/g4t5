package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.DepartmentNotFoundException;
import at.qe.skeleton.mappers.DepartmentMapper;
import at.qe.skeleton.mappers.UserxCreateMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api/department")
public class DepartmentController {

    private final DepartmentService departmentService;
    private final DepartmentMapper departmentMapper;
    private final UserxMapper userxMapper;

    private final UserxService userxService;

    @Autowired
    public DepartmentController(DepartmentMapper departmentMapper, DepartmentService departmentService, UserxService userxService,UserxMapper userxMapper) {
        this.departmentService = departmentService;
        this.departmentMapper = departmentMapper;
        this.userxService = userxService;
        this.userxMapper = userxMapper;
    }

    @GetMapping
    public ResponseEntity<Collection<DepartmentDTO>> getAllDepartments() {
        Collection<Department> allDepartments = departmentService.getAllDepartments();
        List<DepartmentDTO> allDepartmentsMapped = allDepartments.stream().map(departmentMapper::mapTo).toList();
        return ResponseEntity.ok(allDepartmentsMapped);
    }

    @GetMapping("/current")
    public ResponseEntity<DepartmentDTO> getDepartmentByCurrentUser() {
        Userx currUser = userxService.getAuthenticatedUser();
        Department department = departmentService.getDepartmentById(currUser.getDepartment().getId()).orElse(null);
        return department == null ? ResponseEntity.notFound().build() : ResponseEntity.ok(departmentMapper.mapTo(department));
    }

    @GetMapping("/{departmentId}/users")
    public ResponseEntity<Collection<UserxDTO>> getUsersByDepartment(@PathVariable Long departmentId) {
        Collection<UserxDTO> users = departmentService.getUsersByDepartmentId(departmentId).stream()
                .map(userxMapper::mapTo)
                .toList();
        return ResponseEntity.ok(users);
    }
}
