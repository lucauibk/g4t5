package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.AbsenceController;
import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.mappers.AbsenceMapper;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.AbsenceService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import static org.mockito.Mockito.*;
import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.csrf;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(AbsenceController.class)
public class AbsenceControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private AbsenceService absenceService;

    @MockBean
    private AbsenceMapper absenceMapper;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAbsenceById() throws Exception {
        Long absenceId = 1L;
        Absence absence = new Absence();
        absence.setId(absenceId);

        AbsenceDTO absenceDTO = new AbsenceDTO(absenceId, null, null, null, false);

        when(absenceService.getAbsenceById(absenceId)).thenReturn(Optional.of(absence));
        when(absenceMapper.mapTo(absence)).thenReturn(absenceDTO);

        mockMvc.perform(get("/api/absences/{id}", absenceId))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(absenceId));
    }


    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testSaveAbsence() throws Exception {
        AbsenceDTO absenceDTO = new AbsenceDTO(1L, null, null, null, false);
        Absence absence = new Absence();
        absence.setId(1L);

        when(absenceMapper.mapFrom(any(AbsenceDTO.class))).thenReturn(absence);
        when(absenceService.saveAbsence(any(Absence.class))).thenReturn(absence);
        when(absenceMapper.mapTo(any(Absence.class))).thenReturn(absenceDTO);

        mockMvc.perform(post("/api/absences")
                        .with(csrf())
                        .contentType("application/json")
                        .content(new ObjectMapper().writeValueAsString(absenceDTO)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testDeleteAbsence() throws Exception {
        Long absenceId = 1L;
        Absence mockAbsence = new Absence();
        mockAbsence.setId(absenceId);
        when(absenceService.hasAbsence(absenceId)).thenReturn(true);
        when(absenceService.getAbsenceById(absenceId)).thenReturn(Optional.of(mockAbsence));
        doNothing().when(absenceService).deleteAbsence(absenceId);
        mockMvc.perform(delete("/api/absences/{id}", absenceId)
                        .with(csrf()))
                .andExpect(status().isNoContent());
    }


    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAllAbsences() throws Exception {
        Absence absence = new Absence();
        absence.setId(1L);

        AbsenceDTO absenceDTO = new AbsenceDTO(1L, null, null, null, false);

        when(absenceService.getAllAbsences()).thenReturn(List.of(absence));
        when(absenceMapper.mapTo(absence)).thenReturn(absenceDTO);

        mockMvc.perform(get("/api/absences"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(1L));
    }

}