package at.qe.skeleton.dtos;

import java.time.LocalDateTime;
import java.util.List;

public record ShiftDTO(
        Long id,
        Long shiftPlanId,
        List<UserxDTO> users,
        LocalDateTime startDate,
        LocalDateTime endDate
) { }
