package at.qe.skeleton.exceptions;

public class ShiftDoesNotExistException extends Exception {
    public ShiftDoesNotExistException(Long id) {
        super("Shift for user " + id + "does not exist");
    }
}
