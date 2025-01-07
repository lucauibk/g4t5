package at.qe.skeleton.mappers;

import at.qe.skeleton.dtos.AvailabilityDTO;
import at.qe.skeleton.model.Availability;
import org.springframework.stereotype.Service;

@Service
public class AvailabilityMapper  implements DTOMapper<Availability, AvailabilityDTO> {
    @Override
    public AvailabilityDTO mapTo(Availability entity) {
        return new AvailabilityDTO(
                entity.getId(),
                entity.getUser(),
                entity.getStartDateTime(),
                entity.getEndDateTime(),
                entity.isRecurring()
        );
    }

    @Override
    public Availability mapFrom(AvailabilityDTO dto) {
        Availability availability = new Availability();
        availability.setId(dto.id());
        availability.setUser(dto.user());
        availability.setStartDateTime(dto.startDateTime());
        availability.setEndDateTime(dto.endDateTime());
        availability.setRecurring(dto.recurring());
        return availability;
    }
}
