package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.services.AbsenceService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/absences")
public class AbsenceController {

    private final AbsenceService absenceService;

    public AbsenceController(AbsenceService absenceService) {
        this.absenceService = absenceService;
    }

    @GetMapping
    public List<AbsenceDTO> getAbsences() {
        List<Absence> absences = absenceService.getAllAbsences();
        return absences.stream()
                .map(absence -> new AbsenceDTO(
                        absence.getId(),
                        absence.getUser() != null ? absence.getUser().getId() : null, // Only include user_id
                        absence.getStartDateTime(),
                        absence.getEndDateTime(),
                        absence.isRecurring()
                ))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Absence> getAbsenceById(@PathVariable Long id) {
        return absenceService.getAbsenceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Absence> createAbsence(@RequestBody Absence absence) {
        Absence savedAbsence = absenceService.saveAbsence(absence);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAbsence);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAbsence(@PathVariable Long id) {
        absenceService.deleteAbsence(id);
        return ResponseEntity.noContent().build();
    }
}
