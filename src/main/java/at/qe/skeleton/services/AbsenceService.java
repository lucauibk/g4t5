package at.qe.skeleton.services;

import at.qe.skeleton.model.Absence;
import at.qe.skeleton.repositories.AbsenceRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AbsenceService {

    private final AbsenceRepository absenceRepository;

    public AbsenceService(AbsenceRepository absenceRepository) {
        this.absenceRepository = absenceRepository;
    }

    /**
     * Holt alle Abwesenheiten aus der Datenbank.
     *
     * @return Eine Liste von Abwesenheiten.
     */
    public List<Absence> getAllAbsences() {
        return absenceRepository.findAll();
    }

    /**
     * Holt eine spezifische Abwesenheit basierend auf ihrer ID.
     *
     * @param id Die ID der Abwesenheit.
     * @return Die Abwesenheit, falls gefunden.
     */
    public Optional<Absence> getAbsenceById(Long id) {
        return absenceRepository.findById(id);
    }

    /**
     * Speichert oder aktualisiert eine Abwesenheit in der Datenbank.
     *
     * @param absence Die zu speichernde Abwesenheit.
     * @return Die gespeicherte Abwesenheit.
     */
    public Absence saveAbsence(Absence absence) {
        return absenceRepository.save(absence);
    }

    /**
     * Löscht eine Abwesenheit basierend auf ihrer ID.
     *
     * @param id Die ID der zu löschenden Abwesenheit.
     */
    public void deleteAbsence(Long id) {
        absenceRepository.deleteById(id);
    }

    public boolean hasAbsence(Long id) {
        return absenceRepository.existsById(id);
    }
}
