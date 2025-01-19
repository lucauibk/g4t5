package at.qe.skeleton.dtos;

import at.qe.skeleton.model.Day;
import at.qe.skeleton.model.UserxRole;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Set;

/**
 * Data transfer object for the Userx Entity.
 * 
 * This class is part of the skeleton project provided for students of the course "Software
 * Architecture" offered by Innsbruck University.
 */
public record UserxDTO (
        Long id,
        Long createdBy,
        LocalDateTime createDate,
        Long updatedBy,
        LocalDateTime updateDate,
        String username,
        String firstName,
        String lastName,
        String email,
        String phone,
        boolean enabled,
        Set<UserxRole> roles,
        List<LocalDate> occupiedList
) {}
