package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.ShiftPlanController;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.mappers.ShiftPlanMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftPlanService;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.util.List;
import java.util.Objects;
import java.util.Set;

@WebMvcTest(ShiftPlanController.class)
@AutoConfigureMockMvc
public class ShiftPlanControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    @Autowired
    private ShiftPlanService shiftPlanService;

    @MockBean
    @Autowired
    private UserxService userxService;

    @MockBean
    @Autowired
    private ShiftPlanMapper shiftPlanMapper;

    @MockBean
    @Autowired
    private ShiftMapper shiftMapper;

    @MockBean
    @Autowired
    private ShiftService shiftService;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createShiftPlanSuccess() throws Exception {
        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setId(1L);

        Mockito.when(shiftPlanService.createShiftPlan(shiftPlanMapper.mapFrom(Mockito.any(ShiftPlanDTO.class)))).thenReturn(shiftPlan);
        Mockito.when(shiftPlanMapper.mapTo(Mockito.any(ShiftPlan.class))).thenReturn(new ShiftPlanDTO(shiftPlan.getId(), null, null, null, null));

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

        Mockito.when(shiftMapper.mapFrom(Mockito.any(ShiftDTO.class))).thenReturn(shift);
        Mockito.when(shiftMapper.mapTo(Mockito.any(Shift.class))).thenReturn(new ShiftDTO(shift.getId(), 1L, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shiftPlans/{shiftPlanId}/addShift", shiftPlanId)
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

        Mockito.when(shiftMapper.mapTo(shiftPlanService.addShift(Mockito.eq(shiftPlanId), Mockito.any(Shift.class))))
                .thenThrow(new ShiftPlanDoesNotExistException(shiftPlanId));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shiftPlans/{shiftPlanId}/addShift", shiftPlanId)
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

        ShiftPlan mockedShiftPlan = new ShiftPlan();
        mockedShiftPlan.setId(shiftPlanId);

        Mockito.when(shiftPlanService.getShiftPlanById(shiftPlanId)).thenReturn(mockedShiftPlan);
        Mockito.when(shiftPlanService.removeShift(shiftPlanId, shiftId)).thenReturn(mockedShiftPlan);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shiftPlans/{shiftPlanId}/remove/{shiftId}", shiftPlanId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk());

        Assertions.assertTrue(shiftPlanService.getShiftPlanById(shiftPlanId).getShifts().stream().noneMatch(shift -> Objects.equals(shift.getId(), shiftId)), "Shift should be removed from the shift plan");
        Assertions.assertFalse(shiftService.hasShift(shiftId), "Shift should not still exist");
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void removeShiftShiftOrShiftPlanDoesNotExist() throws Exception {
        Long shiftPlanId = 1L;
        Long shiftId = 2L;

        Mockito.doThrow(new ShiftDoesNotExistException(shiftId)).when(shiftPlanService).removeShift(shiftPlanId, shiftId);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shiftPlans/{shiftPlanId}/remove/{shiftId}", shiftPlanId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void validateShiftPlanSuccess() throws Exception {
        Long shiftPlanId = 1L;

        Mockito.when(shiftPlanService.validateShiftPlan(shiftPlanId)).thenReturn(true);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/{shiftPlanId}/validate", shiftPlanId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("ShiftPlan is valid"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void validateShiftPlanShiftPlanDoesNotExist() throws Exception {
        Long shiftPlanId = 1L;

        Mockito.when(shiftPlanService.validateShiftPlan(shiftPlanId))
                .thenThrow(new ShiftPlanDoesNotExistException(shiftPlanId));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/{shiftPlanId}/validate", shiftPlanId))
                .andExpect(MockMvcResultMatchers.status().isBadRequest())
                .andExpect(MockMvcResultMatchers.content().string("ShiftPlan does not exist"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getAdminShiftPlanSuccess() throws Exception {
        Long shiftId = 1L;
        Userx admin = new Userx();
        admin.setId(1L);
        admin.setRoles(Set.of(UserxRole.ADMIN));

        ShiftPlan plan = new ShiftPlan();
        plan.setId(1L);

        Shift shift = new Shift();
        shift.setId(shiftId);
        Mockito.when(userxService.getAuthenticatedUser()).thenReturn(admin);

        Mockito.when(shiftPlanService.getAllShiftPlans()).thenReturn(List.of(plan));
        Mockito.when(shiftPlanMapper.mapTo(Mockito.any(ShiftPlan.class))).thenReturn(new ShiftPlanDTO(plan.getId(), null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(shiftId));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testCopyOldShiftPlanAndCreateNew() throws Exception {
        Long oldShiftPlanId = 1L;
        String newShiftPlanWeekStartDate = "2023-01-08";

        ShiftPlan oldShiftPlan = new ShiftPlan();
        oldShiftPlan.setId(oldShiftPlanId);

        ShiftPlan newShiftPlan = new ShiftPlan();
        newShiftPlan.setId(2L);

        Mockito.when(shiftPlanService.copyOldShiftPlan(oldShiftPlanId, newShiftPlanWeekStartDate))
                .thenReturn(newShiftPlan);
        Mockito.when(shiftPlanMapper.mapTo(newShiftPlan))
                .thenReturn(new ShiftPlanDTO(newShiftPlan.getId(), null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/{oldShiftPlanId}/copy/{newShiftPlanWeekStartDate}", oldShiftPlanId, newShiftPlanWeekStartDate))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(2L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAllShiftPlans() throws Exception {
        ShiftPlan shiftPlan1 = new ShiftPlan();
        shiftPlan1.setId(1L);

        ShiftPlan shiftPlan2 = new ShiftPlan();
        shiftPlan2.setId(2L);

        Mockito.when(shiftPlanService.getAllShiftPlans()).thenReturn(List.of(shiftPlan1, shiftPlan2));
        Mockito.when(shiftPlanMapper.mapTo(shiftPlan1)).thenReturn(new ShiftPlanDTO(1L, null, null, null, null));
        Mockito.when(shiftPlanMapper.mapTo(shiftPlan2)).thenReturn(new ShiftPlanDTO(2L, null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(2L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetShiftPlansByDepartment() throws Exception {
        Long departmentId = 1L;

        ShiftPlan shiftPlan1 = new ShiftPlan();
        shiftPlan1.setId(1L);

        ShiftPlan shiftPlan2 = new ShiftPlan();
        shiftPlan2.setId(2L);

        Mockito.when(shiftPlanService.getShiftPlansByDepartment(departmentId)).thenReturn(List.of(shiftPlan1, shiftPlan2));
        Mockito.when(shiftPlanMapper.mapTo(shiftPlan1)).thenReturn(new ShiftPlanDTO(1L, null, null, null, null));
        Mockito.when(shiftPlanMapper.mapTo(shiftPlan2)).thenReturn(new ShiftPlanDTO(2L, null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shiftPlans/department/{departmentId}", departmentId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(2L));
    }

}
