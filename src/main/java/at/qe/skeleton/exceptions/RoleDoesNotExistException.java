package at.qe.skeleton.exceptions;

public class RoleDoesNotExistException extends Exception {
    public RoleDoesNotExistException(String role) {
        super("Role " + role + " does not exist.");
    }
}
