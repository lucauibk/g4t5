package at.qe.skeleton.exceptions;

public class ShiftIsNotValidException extends Exception {
    public ShiftIsNotValidException(long id) {
        super("ShiftPlan with id: " + id + " has a shift that is not valid");
    }
}
