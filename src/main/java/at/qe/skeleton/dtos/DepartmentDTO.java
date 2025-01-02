package at.qe.skeleton.dtos;

import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;

import java.util.List;

public record DepartmentDTO(
     Long id,
     String name,
     List<ShiftPlan> shiftPlans,
     List<Userx> employees
) { }
