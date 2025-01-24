package at.qe.skeleton.exceptions;

public class ShiftHasNotEnoughEmployeesException extends Exception {
    public ShiftHasNotEnoughEmployeesException(long id) {
        super("ShiftPlan with id: " + id + " has not enough employees");
    }
}
