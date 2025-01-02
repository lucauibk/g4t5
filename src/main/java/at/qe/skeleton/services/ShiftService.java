package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.model.Availability;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftRepository;
import at.qe.skeleton.repositories.UserxRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Component
@Scope("application")
public class ShiftService {
    private final ShiftRepository shiftRepository;
    private final UserxRepository userxRepository;

    @Autowired
    public ShiftService(ShiftRepository shiftRepository, UserxRepository userxRepository) {
        this.shiftRepository = shiftRepository;
        this.userxRepository = userxRepository;
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    public Optional<Shift> loadShift(Long id) {
        return shiftRepository.findById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    public List<Shift> getAllShifts() {
        return shiftRepository.findAll();
    }

    @PreAuthorize("hasAuthority('ADMIN')")
    public Shift assignEmployeeToShift(Long shiftId, Long userId) throws ShiftDoesNotExistException, UserDoesNotExistException, UserIsNotAvailableForShiftTimeException {
        Optional<Shift> shiftOpt = shiftRepository.findById(shiftId);
        Optional<Userx> userOpt = userxRepository.findById(userId);

        if (shiftOpt.isPresent()) {
            if(userOpt.isPresent()) {
                Shift shift = shiftOpt.get();
                Userx user = userOpt.get();
                if (isUserAvailableForShift(user, shift)) {
                    shift.getUsers().add(user);
                    user.getShifts().add(shift);
                    userxRepository.save(user);
                    return shiftRepository.save(shift);
                } else {
                    throw new UserIsNotAvailableForShiftTimeException(userId);
                }
            } else {
                throw new UserDoesNotExistException(userId);
            }
        } else {
            throw new ShiftDoesNotExistException(shiftId);
        }
    }

    private boolean isUserAvailableForShift(Userx user, Shift shift) {
        LocalDateTime shiftStart = shift.getStartDate();
        LocalDateTime shiftEnd = shift.getEndDate();
        for (Availability availability : user.getAvailabilities()) {
            if (availability.getStartDateTime().isBefore(shiftEnd) && availability.getEndDateTime().isAfter(shiftStart)) {
                return true;
            }
        }
        return false;
    }
}
