package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.repositories.ShiftPlanRepository;
import at.qe.skeleton.repositories.ShiftRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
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
        Optional<ShiftPlan> shiftPlanOpt = shiftPlanRepository.findById(shiftPlanId);
        if (shiftPlanOpt.isPresent()) {
            ShiftPlan shiftPlan = shiftPlanOpt.get();
            shift.setShiftPlan(shiftPlan);
            shiftPlan.getShifts().add(shift);
            shiftPlanRepository.save(shiftPlan);
            return shiftRepository.save(shift);
        } else {
            throw new ShiftPlanDoesNotExistException(shiftPlanId);
        }
    }

    public void removeShift(Long shiftPlanId, Long shiftId) throws ShiftDoesNotExistException, ShiftPlanDoesNotExistException {
        Optional<ShiftPlan> shiftPlanOpt = shiftPlanRepository.findById(shiftPlanId);
        if (shiftPlanOpt.isPresent()) {
            ShiftPlan shiftPlan = shiftPlanOpt.get();
            Optional<Shift> shiftOpt = shiftRepository.findById(shiftId);
            if (shiftOpt.isPresent()) {
                Shift shift = shiftOpt.get();
                shiftPlan.getShifts().remove(shift);
                shiftRepository.delete(shift);
                shiftPlanRepository.save(shiftPlan);
            } else {
                throw new ShiftDoesNotExistException(shiftId);
            }
        } else {
            throw new ShiftPlanDoesNotExistException(shiftPlanId);
        }
    }

    public boolean validateShiftPlan(Long shiftPlanId) throws ShiftPlanDoesNotExistException {
        Optional<ShiftPlan> shiftPlanOpt = shiftPlanRepository.findById(shiftPlanId);
        if (shiftPlanOpt.isPresent()) {
            ShiftPlan shiftPlan = shiftPlanOpt.get();
            for (Shift shift : shiftPlan.getShifts()) {
                int employeesNeeded = shift.getEmployeesNeeded();
                if (shift.getUsers().size() < employeesNeeded) {
                    return false;
                }
            }
            return true;
        } else {
            throw new ShiftPlanDoesNotExistException(shiftPlanId);
        }
    }
}
