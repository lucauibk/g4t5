package at.qe.skeleton.exceptions;

public class UserDoesNotExistException extends Exception {
    public UserDoesNotExistException(Long id) {
        super("User with id: " + id + " does not exist!");
    }
}
