package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.ShiftController;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.mappers.ShiftPlanMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import jakarta.servlet.Filter;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;
import org.springframework.web.context.WebApplicationContext;

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@WebMvcTest(ShiftController.class)
@AutoConfigureMockMvc
public class ShiftControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ShiftMapper shiftMapper;

    @MockBean
    private UserxMapper userxMapper;

    @MockBean
    private ShiftService shiftService;

    @MockBean
    private UserxService userService;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getAllShifts() throws Exception {
        Long userId = 1L;
        String username = "newUser";
        String password = "password";
        String email = "new@example.com";
        boolean isEnabled = true;

        Shift shift1 = new Shift();
        shift1.setId(1L);
        shift1.setStartDate(LocalDateTime.of(2023, 1, 1, 9, 0));
        shift1.setEndDate(LocalDateTime.of(2023, 1, 1, 17, 0));

        Shift shift2 = new Shift();
        shift2.setId(2L);
        shift2.setStartDate(LocalDateTime.of(2023, 1, 1, 9, 0));
        shift2.setEndDate(LocalDateTime.of(2023, 1, 1, 17, 0));

        Userx user = new Userx();
        user.setId(userId);
        user.setUsername(username);
        user.setPassword(password);
        user.setEmail(email);
        user.setEnabled(isEnabled);

        shift1.setUsers(List.of(user));
        shift2.setUsers(List.of(user));

        Collection<Shift> shifts = List.of(shift1, shift2);
        Mockito.when(shiftService.getAllShifts()).thenReturn(shifts);
        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(user));

        Mockito.when(shiftMapper.mapTo(Mockito.any(Shift.class))).thenReturn(new ShiftDTO(1L, 2L, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", password = "passwd", roles = {"ADMIN"})
    void testAssignEmployeeToShiftSuccess() throws Exception {
        Long shiftId = 1000L;
        Long userId = 2000L;
        String username = "newUser";
        String password = "password";
        String email = "new@example.com";
        boolean isEnabled = true;

        Userx user = new Userx();
        user.setId(userId);
        user.setUsername(username);
        user.setPassword(password);
        user.setEmail(email);
        user.setEnabled(isEnabled);

        Shift shift = new Shift();
        shift.setId(shiftId);
        shift.setStartDate(LocalDateTime.of(2023, 1, 1, 9, 0));
        shift.setEndDate(LocalDateTime.of(2023, 1, 1, 17, 0));

        Mockito.when(shiftService.loadShift(shiftId)).thenReturn(Optional.of(shift));
        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(user));

        Mockito.when(shiftService.assignEmployeeToShift(shiftId, userId)).thenReturn(shift);

        Mockito.when(shiftMapper.mapTo(Mockito.any(Shift.class))).thenReturn(new ShiftDTO(1L, 2L, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shift/{shiftId}/assign/{userId}", shiftId, userId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void assignEmployeeToShiftShiftDoesNotExist() throws Exception {
        Long shiftId = 1L;
        Long userId = 2L;

        Mockito.when(shiftService.assignEmployeeToShift(shiftId, userId))
                .thenThrow(new ShiftDoesNotExistException(shiftId));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shift/{shiftId}/assign/{userId}", shiftId, userId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getShiftByIdSuccess() throws Exception {
        Long shiftId = 1L;

        Userx user = new Userx();
        user.setId(1L);

        Shift shift = new Shift();
        shift.setId(shiftId);

        Mockito.when(userService.getAuthenticatedUser()).thenReturn(user);
        Mockito.when(shiftService.loadShift(shiftId)).thenReturn(Optional.of(shift));
        Mockito.when(shiftMapper.mapTo(Mockito.any(Shift.class))).thenReturn(new ShiftDTO(1L, 2L, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/{shiftId}", shiftId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(shiftId));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testRemoveEmployeeFromShiftSuccess() throws Exception {
        Long userId = 1L;
        Long shiftId = 1L;

        Shift shift = new Shift();
        shift.setId(shiftId);

        Mockito.when(shiftService.removeEmployeeFromShift(shiftId, userId)).thenReturn(shift);
        Mockito.when(shiftMapper.mapTo(shift)).thenReturn(new ShiftDTO(shiftId, null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shift/remove/{userId}/from/{shiftId}", userId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(shiftId));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testRemoveEmployeeFromShiftNotFound() throws Exception {
        Long userId = 1L;
        Long shiftId = 1L;

        Mockito.when(shiftService.removeEmployeeFromShift(shiftId, userId))
                .thenThrow(new ShiftDoesNotExistException(shiftId));

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/shift/remove/{userId}/from/{shiftId}", userId, shiftId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testSetEmployeesNeededSuccess() throws Exception {
        Long shiftId = 1L;
        int employeesNeeded = 5;

        Shift shift = new Shift();
        shift.setId(shiftId);

        Mockito.when(shiftService.setEmployeesNeeded(shiftId, employeesNeeded)).thenReturn(shift);
        Mockito.when(shiftMapper.mapTo(shift)).thenReturn(new ShiftDTO(shiftId, null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shift/{shiftId}/employeesNeeded/{employeesNeeded}", shiftId, employeesNeeded)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(shiftId));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testSetEmployeesNeededShiftNotFound() throws Exception {
        Long shiftId = 1L;
        int employeesNeeded = 5;

        Mockito.when(shiftService.setEmployeesNeeded(shiftId, employeesNeeded))
                .thenThrow(new ShiftDoesNotExistException(shiftId));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shift/{shiftId}/employeesNeeded/{employeesNeeded}", shiftId, employeesNeeded)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetUsersForShiftSuccess() throws Exception {
        Long shiftId = 1L;

        Userx user1 = new Userx();
        user1.setId(1L);

        Userx user2 = new Userx();
        user2.setId(2L);

        Mockito.when(shiftService.getUsersForShift(shiftId)).thenReturn(List.of(user1, user2));
        Mockito.when(userxMapper.mapTo(user1)).thenReturn(new UserxDTO(1L, null, null, null, null, null, null, null, null, null, false, null, null));
        Mockito.when(userxMapper.mapTo(user2)).thenReturn(new UserxDTO(2L, null, null, null, null, null, null, null, null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/{shiftId}/users", shiftId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(2L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetUsersForShiftNotFound() throws Exception {
        Long shiftId = 1L;

        Mockito.when(shiftService.getUsersForShift(shiftId))
                .thenThrow(new ShiftDoesNotExistException(shiftId));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/{shiftId}/users", shiftId))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetShiftsForUserSuccess() throws Exception {
        Long userId = 1L;

        Shift shift1 = new Shift();
        shift1.setId(1L);

        Shift shift2 = new Shift();
        shift2.setId(2L);

        Mockito.when(shiftService.getShiftsForUser(userId)).thenReturn(List.of(shift1, shift2));
        Mockito.when(shiftMapper.mapTo(shift1)).thenReturn(new ShiftDTO(1L, null, null, null, null));
        Mockito.when(shiftMapper.mapTo(shift2)).thenReturn(new ShiftDTO(2L, null, null, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/{userId}/shifts", userId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(2L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetShiftsForUserNotFound() throws Exception {
        Long userId = 1L;

        Mockito.when(shiftService.getShiftsForUser(userId))
                .thenThrow(new UserDoesNotExistException(userId));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/{userId}/shifts", userId))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testCreateShiftSuccess() throws Exception {
        Shift shift = new Shift();
        shift.setId(1L);

        ShiftDTO shiftDTO = new ShiftDTO(1L, null, null, null, null);

        Mockito.when(shiftMapper.mapFrom(shiftDTO)).thenReturn(shift);
        Mockito.when(shiftService.saveShift(shift)).thenReturn(shift);
        Mockito.when(shiftMapper.mapTo(shift)).thenReturn(shiftDTO);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/shift")
                        .contentType("application/json")
                        .content("{\"id\":1}")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L));
    }
}