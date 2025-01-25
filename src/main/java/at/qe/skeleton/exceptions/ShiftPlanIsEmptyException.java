package at.qe.skeleton.exceptions;

public class ShiftPlanIsEmptyException extends Exception {
    public ShiftPlanIsEmptyException(long id) {
        super("ShiftPlan with id: " + id + " is empty");
    }
}
