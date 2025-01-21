package at.qe.skeleton.repositories;

import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;

public interface ShiftPlanRepository extends AbstractRepository<ShiftPlan, Long>{
    List<ShiftPlan> findByDepartmentId(Long departmentId);

    boolean existsById(Long id);
}
