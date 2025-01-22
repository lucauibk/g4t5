package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.DepartmentNotFoundException;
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

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Optional<Department> getDepartmentById(Long id) {
        return departmentRepository.findById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Department saveDepartment(Department department) {
        return departmentRepository.save(department);
    }

    public boolean hasDepartment(Long id) {
        return departmentRepository.existsById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<Userx> getUsersByDepartmentId(Long departmentId) throws DepartmentNotFoundException {
        Optional<Department> department = departmentRepository.findById(departmentId);
        return department.map(Department::getEmployees).orElseThrow(() -> new DepartmentNotFoundException(departmentId));
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasRole('ADMIN')")
    public void deleteDepartment(Long id) throws DepartmentNotFoundException {
        Department department = departmentRepository.findById(id)
                .orElseThrow(() -> new DepartmentNotFoundException(id));
        department.getEmployees().forEach(user -> user.setDepartment(null));
        department.getShiftPlans().forEach(shiftPlan -> shiftPlan.setDepartment(null));
        departmentRepository.deleteById(id);
    }
}
