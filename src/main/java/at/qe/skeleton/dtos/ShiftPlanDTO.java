package at.qe.skeleton.dtos;

import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlanStatus;

import java.time.LocalDate;
import java.util.List;

public record ShiftPlanDTO(
        Long id,
        Long departmentId,
        ShiftPlanStatus status,
        List<Shift> shifts,
        LocalDate weekStartDate
) { }
