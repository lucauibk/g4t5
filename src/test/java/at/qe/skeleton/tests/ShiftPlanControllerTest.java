package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.ShiftPlanController;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.ShiftPlanService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@WebMvcTest(ShiftPlanController.class)
@AutoConfigureMockMvc
public class ShiftPlanControllerTest {

   /* @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ShiftPlanService shiftPlanService;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createShiftPlanSuccess() throws Exception {
        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setId(1L);

        Mockito.when(shiftPlanService.createShiftPlan(Mockito.any(ShiftPlan.class))).thenReturn(shiftPlan);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shiftPlans")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(shiftPlan))
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void addShiftSuccess() throws Exception {
        Long shiftPlanId = 1L;

        Shift shift = new Shift();
        shift.setId(2L);

        Mockito.when(shiftPlanService.addShift(Mockito.eq(shiftPlanId), Mockito.any(Shift.class))).thenReturn(shift);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shiftPlans/{shiftPlanId}", shiftPlanId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"startDate\": \"2023-01-01T09:00\", \"endDate\": \"2023-01-01T17:00\"}")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(2L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void addShiftShiftPlanDoesNotExist() throws Exception {
        Long shiftPlanId = 1L;

        Mockito.when(shiftPlanService.addShift(Mockito.eq(shiftPlanId), Mockito.any(Shift.class)))
                .thenThrow(new ShiftPlanDoesNotExistException(shiftPlanId));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shiftPlans/{shiftPlanId}", shiftPlanId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"startDate\": \"2023-01-01T09:00\", \"endDate\": \"2023-01-01T17:00\"}")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void removeShiftSuccess() throws Exception {
        Long shiftPlanId = 1L;
        Long shiftId = 2L;

        Mockito.doNothing().when(shiftPlanService).removeShift(shiftPlanId, shiftId);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shiftPlans/{shiftPlanId}/{shiftId}", shiftPlanId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void removeShiftShiftOrShiftPlanDoesNotExist() throws Exception {
        Long shiftPlanId = 1L;
        Long shiftId = 2L;

        Mockito.doThrow(new ShiftDoesNotExistException(shiftId)).when(shiftPlanService).removeShift(shiftPlanId, shiftId);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shiftPlans/{shiftPlanId}/{shiftId}", shiftPlanId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void validateShiftPlanSuccess() throws Exception {
        Long shiftPlanId = 1L;

        Mockito.when(shiftPlanService.validateShiftPlan(shiftPlanId)).thenReturn(true);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/{shiftPlanId}", shiftPlanId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("true"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void validateShiftPlanShiftPlanDoesNotExist() throws Exception {
        Long shiftPlanId = 1L;

        Mockito.when(shiftPlanService.validateShiftPlan(shiftPlanId))
                .thenThrow(new ShiftPlanDoesNotExistException(shiftPlanId));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/{shiftPlanId}", shiftPlanId))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }*/
}
