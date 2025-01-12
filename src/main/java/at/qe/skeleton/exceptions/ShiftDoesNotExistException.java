package at.qe.skeleton.exceptions;

public class ShiftDoesNotExistException extends Exception {
    public ShiftDoesNotExistException(Long id) {
        super("Shift for shift " + id + " does not exist");
    }
}
