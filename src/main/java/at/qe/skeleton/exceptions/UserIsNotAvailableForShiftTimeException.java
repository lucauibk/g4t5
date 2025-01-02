package at.qe.skeleton.exceptions;

public class UserIsNotAvailableForShiftTimeException extends RuntimeException {
    public UserIsNotAvailableForShiftTimeException(Long id) {
        super("User with id:" + id + " is not available for the shift time.");
    }
}
