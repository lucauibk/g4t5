package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.util.Collection;


@Component
@Scope("application")
public class ShiftPlanService {

    private final ShiftPlanRepository shiftPlanRepository;

    private final ShiftService shiftService;
    private final UserxService userxService;

    @Autowired
    public ShiftPlanService(ShiftPlanRepository shiftPlanRepository, ShiftService shiftService, UserxService userxService) {
        this.shiftPlanRepository = shiftPlanRepository;
        this.shiftService = shiftService;
        this.userxService = userxService;
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<ShiftPlan> getAllShiftPlans() {
        return shiftPlanRepository.findAll();
    }

    public boolean hasShiftPlan(Long id) {
        return shiftPlanRepository.existsById(id);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public ShiftPlan getShiftPlanById(Long shiftPlanId) throws ShiftPlanDoesNotExistException {
        return shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public ShiftPlan createShiftPlan(ShiftPlan shiftPlan) {
        return shiftPlanRepository.save(shiftPlan);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Shift addShift(Long shiftPlanId, Shift shift) throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId).orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        shift.setShiftPlan(shiftPlan);
        shiftPlan.getShifts().add(shift);
        return shiftService.saveShift(shift);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    @Transactional
    public ShiftPlan removeShift(Long shiftPlanId, Long shiftId) throws ShiftDoesNotExistException, ShiftPlanDoesNotExistException, UserDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        Shift shift = shiftService.loadShift(shiftId)
                .orElseThrow(() -> new ShiftDoesNotExistException(shiftId));
        shiftPlan.getShifts().remove(shift);
        shiftPlan = shiftPlanRepository.save(shiftPlan);
        shift.setShiftPlan(null);
        DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
        LocalDate startDate = shift.getStartDate().toLocalDate();
        LocalDate endDate = shift.getEndDate().toLocalDate();
        for (Userx user : shift.getUsers()) {
            user.getShifts().remove(shift);
            for (LocalDate date = startDate; !date.isAfter(endDate); date = date.plusDays(1)) {
                String formattedDate = date.format(formatter);
                userxService.removeOccupiedByUserId(user.getId(), formattedDate);
            }
            userxService.saveUser(user);
        }
        shiftService.deleteShift(shift);
        return shiftPlan;
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public boolean validateShiftPlan(Long shiftPlanId) throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        return shiftPlan.getShifts().stream().noneMatch(shift -> shift.getUsers().size() != shift.getEmployeesNeeded());
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public Collection<ShiftPlan> getShiftPlansByDepartment(Long departmentId) {
        return shiftPlanRepository.findByDepartmentId(departmentId);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public ShiftPlan saveShiftPlan(ShiftPlan shiftPlan) {
        return shiftPlanRepository.save(shiftPlan);
    }
}
