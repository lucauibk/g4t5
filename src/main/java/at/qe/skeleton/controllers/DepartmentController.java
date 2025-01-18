package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.mappers.DepartmentMapper;
import at.qe.skeleton.mappers.UserxCreateMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Collection;
import java.util.List;

@RestController
@RequestMapping("/api/department")
public class DepartmentController {

    private final DepartmentService departmentService;
    private final DepartmentMapper departmentMapper;

    private final UserxService userxService;

    @Autowired
    public DepartmentController(DepartmentMapper departmentMapper, DepartmentService departmentService, UserxService userxService) {
        this.departmentService = departmentService;
        this.departmentMapper = departmentMapper;
        this.userxService = userxService;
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

    @GetMapping("/save")
    @PreAuthorize("hasAuthority('ADMIN')")
    public ResponseEntity<DepartmentDTO> saveDepartment(@RequestBody DepartmentDTO departmentDTO) {
        Department createdDepartment = departmentService.saveDepartment(departmentMapper.mapFrom(departmentDTO));
        return ResponseEntity.ok(departmentMapper.mapTo(createdDepartment));
    }
}
