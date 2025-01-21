package at.qe.skeleton.repositories;

import at.qe.skeleton.model.Shift;

import java.time.LocalDateTime;
import java.util.List;

public interface ShiftRepository extends AbstractRepository<Shift, Long> {
    boolean existsById(Long id);
}
