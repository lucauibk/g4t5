package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import org.springframework.stereotype.Service;

@Service
public class AbsenceMapper  implements DTOMapper<Absence, AbsenceDTO> {
    @Override
    public AbsenceDTO mapTo(Absence entity) {
        return new AbsenceDTO(
                entity.getId(),
                entity.getUser() != null ? entity.getUser().getId() : null,
                entity.getStartDateTime(),
                entity.getEndDateTime(),
                entity.isRecurring()
        );
    }

    @Override
    public Absence mapFrom(AbsenceDTO dto) {
        Absence absence = new Absence();
        absence.setId(dto.id());
        Userx user = new Userx();
        user.setId(dto.userId());
        absence.setUser(user);
        absence.setStartDateTime(dto.startDateTime());
        absence.setEndDateTime(dto.endDateTime());
        absence.setRecurring(dto.recurring());
        return absence;
    }
}
