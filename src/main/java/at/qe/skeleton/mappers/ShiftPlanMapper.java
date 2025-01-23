package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

@Service
public class ShiftPlanMapper implements DTOMapper<ShiftPlan, ShiftPlanDTO> {

    private final DepartmentService departmentService;
    private final ShiftMapper shiftMapper;

    @Autowired
    public ShiftPlanMapper(DepartmentService departmentService, ShiftMapper shiftMapper) {
        this.departmentService = departmentService;
        this.shiftMapper = shiftMapper;
    }

    @Override
    public ShiftPlanDTO mapTo(ShiftPlan entity) {
        if (entity == null)
            return null;
        return new ShiftPlanDTO(
                entity.getId(),
                entity.getDepartment() != null ? entity.getDepartment().getId() : null,
                entity.getStatus(),
                entity.getShifts().stream().map(shiftMapper::mapTo).toList(),
                entity.getWeekStartDate()
        );
    }

    @Override
    public ShiftPlan mapFrom(ShiftPlanDTO dto) {
        var s = new ShiftPlan();
        s.setId(dto.id());
        s.setDepartment(departmentService.getDepartmentById(dto.departmentId()).orElse(null));
        s.setStatus(dto.status());
        s.setWeekStartDate(dto.weekStartDate());

        s.setShifts(dto.shifts().stream().map(shiftMapper::mapFrom).toList());

        s.getShifts().forEach(shift -> {
            if (shift.getShiftPlan() == null)
                shift.setShiftPlan(s);
        });
        return s;
    }
}
