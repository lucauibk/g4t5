package at.qe.skeleton.dtos;

import at.qe.skeleton.model.Userx;

import java.time.LocalDateTime;

public record AvailabilityDTO(
        Long id,
        Userx user,
        LocalDateTime startDateTime,
        LocalDateTime endDateTime,
        boolean recurring
) { }
