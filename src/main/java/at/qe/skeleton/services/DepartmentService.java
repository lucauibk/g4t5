package at.qe.skeleton.services;

import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.DepartmentRepository;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;

import java.util.Collection;
import java.util.Optional;

@Component
@Scope("application")
public class DepartmentService {
    private final DepartmentRepository departmentRepository;

    public DepartmentService(DepartmentRepository departmentRepository) {
        this.departmentRepository = departmentRepository;
    }

    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public Collection<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public Optional<Department> getDepartmentById(Long id) {
        return departmentRepository.findById(id);
    }

    @PreAuthorize("hasRole('ADMIN') or hasAuthority('ADMIN')")
    public Department saveDepartment(Department department) {
        return departmentRepository.save(department);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<Userx> getUsersByDepartmentId(Long departmentId) {
        Optional<Department> department = departmentRepository.findById(departmentId);
        return department.map(Department::getEmployees).orElseThrow(() -> new IllegalArgumentException("Department not found"));
    }
}
