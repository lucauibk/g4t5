package at.qe.skeleton.exceptions;

public class DepartmentNotFoundException extends Exception {
    public DepartmentNotFoundException(Long id) {
        super("Department not found with id:" + id);
    }
}
