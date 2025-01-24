package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.ShiftPlanService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

@Service
public class ShiftMapper implements DTOMapper<Shift, ShiftDTO> {

    private final UserxMapper userxMapper;
    private final ShiftPlanService shiftPlanService;

    @Autowired
    public ShiftMapper(UserxMapper userxMapper, ShiftPlanService shiftPlanService) {
        this.userxMapper = userxMapper;
        this.shiftPlanService = shiftPlanService;
    }

    @Override
    public ShiftDTO mapTo(Shift entity) {

        if (entity == null)
            return null;
        return new ShiftDTO(
                entity.getId(),
                entity.getShiftPlan().getId(),
                entity.getUsers() != null ? entity.getUsers().stream().map(userxMapper::mapTo).toList() : null,
                entity.getStartDate(),
                entity.getEndDate()
        );
    }

    @Override
    public Shift mapFrom(ShiftDTO dto) {

        var s = new Shift();
        s.setId(dto.id());
        if (dto.users() != null)
            s.setUsers(dto.users().stream().map(userxMapper::mapFrom).toList());
        s.setShiftPlan(shiftPlanService.getShiftPlanById(dto.shiftPlanId()));
        s.setStartDate(dto.startDate());
        s.setEndDate(dto.endDate());
        return s;
    }
}
