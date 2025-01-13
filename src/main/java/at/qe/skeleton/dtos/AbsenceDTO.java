package at.qe.skeleton.dtos;

import at.qe.skeleton.model.Userx;

import java.time.LocalDateTime;

public record AbsenceDTO(
        Long id,
        Long userId,
        LocalDateTime startDateTime,
        LocalDateTime endDateTime,
        boolean recurring
) { }
