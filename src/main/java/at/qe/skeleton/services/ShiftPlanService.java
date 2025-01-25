package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.*;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.ShiftPlanStatus;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftPlanRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.DayOfWeek;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;
import java.util.function.BiFunction;
import java.util.function.Function;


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
    public boolean validateShiftPlan(Long shiftPlanId) throws ShiftPlanDoesNotExistException, ShiftPlanIsEmptyException, ShiftIsNotValidException, ShiftHasNotEnoughEmployeesException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        Collection<Shift> shifts = shiftPlan.getShifts();
        if (shifts.isEmpty())
            throw new ShiftPlanIsEmptyException(shiftPlanId);
        if (shifts.stream().allMatch(Shift::validate))
            throw new ShiftIsNotValidException(shiftPlanId);
        for (Shift s : shifts) {
            if (s.getUsers().size() < s.getEmployeesNeeded())
                throw new ShiftHasNotEnoughEmployeesException(shiftPlanId);
        }
        shiftPlan.setStatus(new HashSet<>(Set.of(ShiftPlanStatus.PUBLISHED)));
        saveShiftPlan(shiftPlan);
        return true;
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER') or hasRole('ADMIN') or hasRole('MANAGER')")
    public ShiftPlan copyOldShiftPlan(Long oldShiftPlanId, String newShiftPlanWeekStartDate) throws ShiftPlanDoesNotExistException {
        ShiftPlan oldShiftPlan = shiftPlanRepository.findById(oldShiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(oldShiftPlanId));
        ShiftPlan newShiftPlan = new ShiftPlan();
        newShiftPlan.setDepartment(oldShiftPlan.getDepartment());
        newShiftPlan.setStatus(new HashSet<>(oldShiftPlan.getStatus()));
        newShiftPlan.setWeekStartDate(LocalDate.parse(newShiftPlanWeekStartDate, DateTimeFormatter.ofPattern("yyyy-MM-dd")));

        LocalDate newWeekStartDate = newShiftPlan.getWeekStartDate();

        newShiftPlan.setStatus(Set.of(ShiftPlanStatus.IN_DRAFT));

        BiFunction<LocalDateTime, Duration, Duration> getDurationOffset = (LocalDateTime currentStartDate, Duration duration) -> switch (currentStartDate.getDayOfWeek()) {
            case DayOfWeek.MONDAY -> duration.plusDays(0);
            case DayOfWeek.TUESDAY -> duration.plusDays(1);
            case DayOfWeek.WEDNESDAY -> duration.plusDays(2);
            case DayOfWeek.THURSDAY -> duration.plusDays(3);
            case DayOfWeek.FRIDAY -> duration.plusDays(4);
            case DayOfWeek.SATURDAY -> duration.plusDays(5);
            case DayOfWeek.SUNDAY -> duration.plusDays(6);
        };

        Function<LocalDateTime, LocalDateTime> calcNewDate = (LocalDateTime currentDate) -> {
            Duration duration = Duration.between(currentDate, newWeekStartDate.atStartOfDay());
            duration = getDurationOffset.apply(currentDate, duration);
            LocalDateTime newStartDate = currentDate.plus(duration);
            newStartDate = newStartDate.plusHours(currentDate.getHour())
                    .plusMinutes(currentDate.getMinute())
                    .plusSeconds(currentDate.getSecond())
                    .plusNanos(currentDate.getNano());
            return newStartDate;
        };

        List<Shift> newShifts = new ArrayList<>();

        oldShiftPlan.getShifts().forEach(shift -> {
            LocalDateTime currentStartDate = shift.getStartDate();
            LocalDateTime newStartDate = calcNewDate.apply(currentStartDate);

            LocalDateTime currentEndDate = shift.getEndDate();
            LocalDateTime newEndDate = calcNewDate.apply(currentEndDate);

            Shift s = new Shift();
            s.setStartDate(newStartDate);
            s.setEndDate(newEndDate);
            s.setUsers(new ArrayList<>(shift.getUsers()));
            s.setEmployeesNeeded(shift.getEmployeesNeeded());

            newShifts.add(s);
        });

        ShiftPlan savedShiftPlan = createShiftPlan(newShiftPlan);
        newShifts.forEach(s -> addShift(savedShiftPlan.getId(), s));
        return savedShiftPlan;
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
