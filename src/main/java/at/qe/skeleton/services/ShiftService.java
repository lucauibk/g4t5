package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.util.Collection;
import java.util.List;
import java.util.Optional;

@Component
@Scope("application")
public class ShiftService {

    private final ShiftRepository shiftRepository;
    private final UserxService userxService;

    @Autowired
    public ShiftService(ShiftRepository shiftRepository, UserxService userxService) {
        this.shiftRepository = shiftRepository;
        this.userxService = userxService;
    }

    public Shift saveShift(Shift shift) {
        return shiftRepository.save(shift);
    }

    public void deleteShift(Shift shift) {
        shiftRepository.delete(shift);
    }

    public boolean hasShift(Long id) {
        return shiftRepository.existsById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Optional<Shift> loadShift(Long id) {
        return shiftRepository.findById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<Shift> getAllShifts() {
        return shiftRepository.findAll();
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Shift assignEmployeeToShift(Long shiftId, Long userId)
            throws ShiftDoesNotExistException, UserDoesNotExistException, UserIsNotAvailableForShiftTimeException {

        Shift shift = loadShift(shiftId)
                .orElseThrow(() -> new ShiftDoesNotExistException(shiftId));

        Userx user = userxService.loadUser(userId)
                .orElseThrow(() -> new UserDoesNotExistException(userId));

        if (!isUserAvailableForShift(user, shift)) {
            throw new UserIsNotAvailableForShiftTimeException(userId);
        }

        shift.getUsers().add(user);
        user.getShifts().add(shift);

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate startDate = shift.getStartDate().toLocalDate();
        LocalDate endDate = shift.getEndDate().toLocalDate();

        for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
            String formattedDate = date.format(formatter);
            userxService.addOccupiedToUser(user.getId(), formattedDate);
        }

        userxService.saveUser(user);
        return shiftRepository.save(shift);
    }


    private boolean isUserAvailableForShift(Userx user, Shift shift) {
        LocalDateTime shiftStart = shift.getStartDate();
        LocalDateTime shiftEnd = shift.getEndDate();
        for (Absence absence : user.getAbsences()) {
            if (absence.getStartDateTime().isBefore(shiftEnd) && absence.getEndDateTime().isAfter(shiftStart)) {
                return false;
            }
        }
        return !user.getOccupiedList().contains(shiftStart.toLocalDate());
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Shift removeEmployeeFromShift(Long shiftId, Long userId) throws ShiftDoesNotExistException, UserDoesNotExistException {
        Shift shift = loadShift(shiftId).orElseThrow(() -> new ShiftDoesNotExistException(shiftId));
        Userx user = userxService.loadUser(userId).orElseThrow(() -> new UserDoesNotExistException(userId));

        shift.getUsers().remove(user);
        user.getShifts().remove(shift);

        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate startDate = shift.getStartDate().toLocalDate();
        LocalDate endDate = shift.getEndDate().toLocalDate();
        for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
            String formattedDate = date.format(formatter);
            userxService.removeOccupiedByUserId(user.getId(), formattedDate);
        }

        userxService.saveUser(user);
        return shiftRepository.save(shift);
    }


    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Shift setEmployeesNeeded(Long shiftId, int employeesNeeded) throws ShiftDoesNotExistException {
        Optional<Shift> shiftOpt = loadShift(shiftId);
        return shiftOpt.map(shift -> {
            shift.setEmployeesNeeded(employeesNeeded);
            return shiftRepository.save(shift);
        }).orElseThrow(() -> new ShiftDoesNotExistException(shiftId));
    }

    public List<Userx> getUsersForShift(Long shiftId) throws ShiftDoesNotExistException {
        Shift shift = shiftRepository.findById(shiftId)
                .orElseThrow(() -> new ShiftDoesNotExistException(shiftId));
        return shift.getUsers();
    }

    public List<Shift> getShiftsForUser(Long userId) throws UserDoesNotExistException {
        Userx user = userxService.loadUser(userId)
                .orElseThrow(() -> new UserDoesNotExistException(userId));
        return user.getShifts();
    }
}
