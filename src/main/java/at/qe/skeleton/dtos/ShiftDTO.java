package at.qe.skeleton.dtos;

import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;

import java.time.LocalDateTime;
import java.util.List;

public record ShiftDTO(
        Long id,
        ShiftPlan shiftPlan,
        List<Userx> users,
        LocalDateTime startDate,
        LocalDateTime endDate
) { }
