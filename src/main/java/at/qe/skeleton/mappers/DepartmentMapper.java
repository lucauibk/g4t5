package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.ShiftPlanService;
import at.qe.skeleton.services.UserxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;

@Service
public class DepartmentMapper implements DTOMapper<Department, DepartmentDTO> {

    private final ShiftPlanMapper shiftPlanMapper;
    private final UserxMapper userxMapper;
    private final UserxService userxService;
    private final ShiftPlanService shiftPlanService;

    @Autowired
    public DepartmentMapper(ShiftPlanMapper shiftPlanMapper, UserxMapper userxMapper, UserxService userxService, ShiftPlanService shiftPlanService) {
        this.shiftPlanMapper = shiftPlanMapper;
        this.userxMapper = userxMapper;
        this.userxService = userxService;
        this.shiftPlanService = shiftPlanService;
    }

    @Override
    public DepartmentDTO mapTo(Department entity) {
        return new DepartmentDTO(
                entity.getId(),
                entity.getName(),
                entity.getShiftPlans().stream().map(ShiftPlan::getId).toList(),
                entity.getEmployees().stream().map(Userx::getId).toList()
        );
    }

    @Override
    public Department mapFrom(DepartmentDTO dto) {
        Department department = new Department();
        department.setId(dto.id());
        department.setName(dto.name());

        department.setEmployees(
                (dto.employeeIds() != null ? dto.employeeIds() : new ArrayList<>())
                        .stream()
                        .map(id -> userxService.loadUser((Long) id).orElseThrow(null))
                        .toList()
        );
        department.setShiftPlans(
                (dto.shiftPlanIds() != null ? dto.shiftPlanIds() : new ArrayList<>())
                        .stream()
                        .map(id -> shiftPlanService.getShiftPlanById((Long) id))
                        .toList()
        );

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
