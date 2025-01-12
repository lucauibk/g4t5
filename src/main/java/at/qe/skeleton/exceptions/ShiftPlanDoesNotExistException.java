package at.qe.skeleton.exceptions;

public class ShiftPlanDoesNotExistException extends RuntimeException {
    public ShiftPlanDoesNotExistException(Long id) {
      super("Shiftplan for shiftplan " + id + " does not exist");
    }
}
