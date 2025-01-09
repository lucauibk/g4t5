package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.repositories.ShiftPlanRepository;
import at.qe.skeleton.repositories.ShiftRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.stereotype.Component;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Component
@Scope("application")
public class ShiftPlanService {

    private final ShiftPlanRepository shiftPlanRepository;
    private final ShiftRepository shiftRepository;

    @Autowired
    public ShiftPlanService(ShiftPlanRepository shiftPlanRepository, ShiftRepository shiftRepository) {
        this.shiftPlanRepository = shiftPlanRepository;
        this.shiftRepository = shiftRepository;
    }

    public ShiftPlan createShiftPlan(ShiftPlan shiftPlan) {
        return shiftPlanRepository.save(shiftPlan);
    }

    public Shift addShift(Long shiftPlanId, Shift shift) throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId).orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        shift.setShiftPlan(shiftPlan);
        shiftPlan.getShifts().add(shift);
        shiftPlanRepository.save(shiftPlan);
        return shiftRepository.save(shift);
    }

    public void removeShift(Long shiftPlanId, Long shiftId) throws ShiftDoesNotExistException, ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        Shift shift = shiftRepository.findById(shiftId)
                .orElseThrow(() -> new ShiftDoesNotExistException(shiftId));
        shiftPlan.getShifts().remove(shift);
        shiftRepository.delete(shift);
        shiftPlanRepository.save(shiftPlan);
    }

    public boolean validateShiftPlan(Long shiftPlanId) throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanRepository.findById(shiftPlanId)
                .orElseThrow(() -> new ShiftPlanDoesNotExistException(shiftPlanId));
        return shiftPlan.getShifts().stream().noneMatch(shift -> shift.getUsers().isEmpty());
    }
}
