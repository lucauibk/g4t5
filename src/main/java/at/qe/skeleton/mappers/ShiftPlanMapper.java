package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ShiftPlanMapper implements DTOMapper<ShiftPlan, ShiftPlanDTO> {

    private final DepartmentService departmentService;

    @Autowired
    public ShiftPlanMapper(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    @Override
    public ShiftPlanDTO mapTo(ShiftPlan entity) {
        if (entity == null)
            return null;
        return new ShiftPlanDTO(
                entity.getId(),
                entity.getDepartment().getId(),
                entity.getStatus(),
                entity.getShifts(),
                entity.getWeekStartDate()
        );
    }

    @Override
    public ShiftPlan mapFrom(ShiftPlanDTO dto) {
        var s = new ShiftPlan();
        s.setId(dto.id());
        s.setShifts(dto.shifts());
        s.setDepartment(departmentService.getDepartmentById(dto.departmentId()).orElse(new Department()));
        s.setStatus(dto.status());
        s.setWeekStartDate(dto.weekStartDate());
        return s;
    }
}
