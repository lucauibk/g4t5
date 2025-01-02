package at.qe.skeleton.exceptions;

public class UserIsNotAvailableForShiftTimeException extends RuntimeException {
    public UserIsNotAvailableForShiftTimeException(Long id) {
        super("Shift for user " + id + "does not exist");
    }
}
