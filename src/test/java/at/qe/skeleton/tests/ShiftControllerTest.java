package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.ShiftController;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.model.UserxRole;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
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

import java.time.LocalDateTime;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.Set;

@WebMvcTest(ShiftController.class)
@AutoConfigureMockMvc
public class ShiftControllerTest {

    /*@Autowired
    private MockMvc mockMvc;

    @MockBean
    private ShiftMapper shiftPlanMapper;

    @MockBean
    private ShiftService shiftService;

    @MockBean
    private UserxService userService;
    @Autowired
    private ShiftMapper shiftMapper;

    @Test
    @WithMockUser(username = "admin", password = "passwd", roles = {"ADMIN"})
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

        Collection<Shift> shifts = List.of(shift1, shift2);
        Mockito.when(shiftService.getAllShifts()).thenReturn(shifts);
        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(user));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[1].id").value(2L))
                .andExpect(MockMvcResultMatchers.status().isOk());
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
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getAdminShiftPlanSuccess() throws Exception {
        Long shiftId = 1L;
        Userx admin = new Userx();
        admin.setId(1L);
        admin.setRoles(Set.of(UserxRole.ADMIN));

        Shift shift = new Shift();
        shift.setId(shiftId);

        ShiftDTO shiftDTO = new ShiftDTO(shiftId, null, null, null);

        Mockito.when(userService.getAuthenticatedUser()).thenReturn(admin);
        Mockito.when(shiftService.loadShift(admin.getId())).thenReturn(Optional.of(shift));
        Mockito.when(shiftPlanMapper.mapTo(shift)).thenReturn(shiftDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/admin"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(shiftId));
    }

    @Test
    @WithMockUser(username = "user", roles = {"USER"})
    void getShiftByIdSuccess() throws Exception {
        Long shiftId = 1L;

        Userx user = new Userx();
        user.setId(1L);

        Shift shift = new Shift();
        shift.setId(shiftId);

        ShiftDTO shiftDTO = new ShiftDTO(shiftId, null, null, null);

        Mockito.when(userService.getAuthenticatedUser()).thenReturn(user);
        Mockito.when(shiftService.loadShift(shiftId)).thenReturn(Optional.of(shift));
        Mockito.when(shiftPlanMapper.mapTo(shift)).thenReturn(shiftDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/shift/user{id}", shiftId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(shiftId));
    }*/
}