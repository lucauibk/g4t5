package at.qe.skeleton.repositories;

import at.qe.skeleton.model.Absence;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface AbsenceRepository extends JpaRepository<Absence, Long> {
    // Zusätzliche benutzerdefinierte Abfragen können hier hinzugefügt werden
}
