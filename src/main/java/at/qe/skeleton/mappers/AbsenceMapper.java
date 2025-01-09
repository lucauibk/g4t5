package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.model.Absence;
import org.springframework.stereotype.Service;

@Service
public class AbsenceMapper  implements DTOMapper<Absence, AbsenceDTO> {
    @Override
    public AbsenceDTO mapTo(Absence entity) {
        return new AbsenceDTO(
                entity.getId(),
                entity.getUser(),
                entity.getStartDateTime(),
                entity.getEndDateTime(),
                entity.isRecurring()
        );
    }

    @Override
    public Absence mapFrom(AbsenceDTO dto) {
        Absence absence = new Absence();
        absence.setId(dto.id());
        absence.setUser(dto.user());
        absence.setStartDateTime(dto.startDateTime());
        absence.setEndDateTime(dto.endDateTime());
        absence.setRecurring(dto.recurring());
        return absence;
    }
}
