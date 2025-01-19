package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.model.Department;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DepartmentMapper implements DTOMapper<Department, DepartmentDTO> {

    private final ShiftPlanMapper shiftPlanMapper;
    private final UserxMapper userxMapper;

    @Autowired
    public DepartmentMapper(ShiftPlanMapper shiftPlanMapper, UserxMapper userxMapper) {
        this.shiftPlanMapper = shiftPlanMapper;
        this.userxMapper = userxMapper;
    }

    @Override
    public DepartmentDTO mapTo(Department entity) {
        return new DepartmentDTO(
                entity.getId(),
                entity.getName(),
                entity.getShiftPlans().stream().map(shiftPlanMapper::mapTo).toList(),
                entity.getEmployees().stream().map(userxMapper::mapTo).toList()
        );
    }

    @Override
    public Department mapFrom(DepartmentDTO dto) {
        Department department = new Department();
        department.setId(dto.id());
        department.setName(dto.name());

        department.setEmployees(dto.employees().stream().map(userxMapper::mapFrom).toList());
        department.setShiftPlans(dto.shiftPlans().stream().map(shiftPlanMapper::mapFrom).toList());

        department.getEmployees().forEach(user -> user.setDepartment(department));
        department.getShiftPlans().forEach(shiftPlan -> shiftPlan.setDepartment(department));

        department.getShiftPlans().forEach(shiftPlan -> {
            shiftPlan.getShifts().forEach(shift -> {
                if (shift.getShiftPlan() == null)
                    shift.setShiftPlan(shiftPlan);
                shift.getUsers().forEach(user -> user.setDepartment(department));
            });
        });

        return department;
    }
}
