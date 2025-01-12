package at.qe.skeleton.dtos;

import at.qe.skeleton.model.ShiftPlanStatus;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

public record ShiftPlanDTO(
        Long id,
        Long departmentId,
        Set<ShiftPlanStatus> status,
        List<ShiftDTO> shifts,
        LocalDate weekStartDate
) { }
