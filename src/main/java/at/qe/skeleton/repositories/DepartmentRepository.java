package at.qe.skeleton.repositories;

import at.qe.skeleton.model.Department;

public interface DepartmentRepository extends AbstractRepository<Department, Long> {
    boolean existsById(Long id);

    void deleteById(Long id);
}
