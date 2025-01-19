package at.qe.skeleton.controllers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.mappers.AbsenceMapper;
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
    private final AbsenceMapper absenceMapper;

    public AbsenceController(AbsenceService absenceService, AbsenceMapper absenceMapper) {
        this.absenceService = absenceService;
        this.absenceMapper = absenceMapper;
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
    public ResponseEntity<AbsenceDTO> getAbsenceById(@PathVariable Long id) {
        return absenceService.getAbsenceById(id)
                .map(absenceMapper::mapTo)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<AbsenceDTO> createAbsence(@RequestBody AbsenceDTO absence) {
        Absence savedAbsence = absenceService.saveAbsence(absenceMapper.mapFrom(absence));
        return ResponseEntity.status(HttpStatus.CREATED).body(absenceMapper.mapTo(savedAbsence));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAbsence(@PathVariable Long id) {
        absenceService.deleteAbsence(id);
        return ResponseEntity.noContent().build();
    }
}
