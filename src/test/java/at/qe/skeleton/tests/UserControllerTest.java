package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.AdminController;
import at.qe.skeleton.controllers.UserxController;
import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.mappers.AbsenceMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.UserxRepository;
import at.qe.skeleton.services.UserxService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.json.JsonMapper;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.web.WebAppConfiguration;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;

@WebMvcTest(UserxController.class)
@AutoConfigureMockMvc
public class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserxMapper userxMapper;

    @MockBean
    private UserxRepository userxRepository;

    @MockBean
    private UserxService userService;

    @MockBean
    private AbsenceMapper absenceMapper;

    @Test
    @WithMockUser(username = "user1", authorities = {"EMPLOYEE"})
    void testAbsenceCreate() throws Exception {
        Long userId = 1L;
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

        Absence absence1 = new Absence();
        absence1.setId(userId);
        absence1.setStartDateTime(LocalDateTime.of(2023, 1, 1, 9, 0));
        absence1.setEndDateTime(LocalDateTime.of(2023, 1, 1, 17, 0));
        absence1.setRecurring(false);
        absence1.setUser(user);

        ObjectMapper mapper = JsonMapper.builder()
                .findAndAddModules()
                .build();

        AbsenceDTO absenceDTO = new AbsenceDTO(1L, user.getId(), LocalDateTime.now(), LocalDateTime.now(), false);
        user.setAbsences(new ArrayList<>());

        Mockito.when(userService.getAuthenticatedUser()).thenReturn(user);
        Mockito.when(absenceMapper.mapTo(absence1)).thenReturn(absenceDTO);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/users/absent")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(absenceDTO)))
                .andExpect(MockMvcResultMatchers.status().isCreated());

        assertEquals(1, user.getAbsences().size());
    }

    @Test
    @WithMockUser(username = "user1", authorities = {"EMPLOYEE"})
    void testGetAbsencesFromUser() throws Exception {
        Long id = 1L;
        String username = "testUser";
        Userx user1 = new Userx();
        user1.setId(id);
        user1.setUsername(username);
        user1.setFirstName("First");
        user1.setLastName("Last");

        Absence absence1 = new Absence();
        absence1.setId(id);
        absence1.setStartDateTime(LocalDateTime.of(2023, 1, 1, 9, 0));
        absence1.setEndDateTime(LocalDateTime.of(2023, 1, 1, 17, 0));
        absence1.setRecurring(false);
        absence1.setUser(user1);

        List<Absence> absences = List.of(absence1);
        user1.setAbsences(absences);

        Mockito.when(userService.getAuthenticatedUser()).thenReturn(user1);
        Mockito.when(absenceMapper.mapTo(absence1))
                .thenReturn(new AbsenceDTO(id, user1.getId(), absence1.getStartDateTime(), absence1.getEndDateTime(), false));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/absents")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(id));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testIsAuthenticatedSuccess() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/authenticated"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("User is authenticated: admin"));
    }

    @Test
    void testIsAuthenticatedUnauthorized() throws Exception {
        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/authenticated"))
                .andExpect(MockMvcResultMatchers.status().isUnauthorized())
                .andExpect(MockMvcResultMatchers.content().string(""));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAvailableEmployees() throws Exception {
        LocalDateTime startDate = LocalDateTime.of(2023, 1, 1, 9, 0);
        LocalDateTime endDate = LocalDateTime.of(2023, 1, 1, 17, 0);

        Userx user = new Userx();
        user.setId(1L);
        user.setUsername("testUser");

        Mockito.when(userService.getAvailableEmployees(startDate, endDate)).thenReturn(List.of(user));
        Mockito.when(userxMapper.mapTo(user)).thenReturn(new UserxDTO(1L, null, null, null, null, null, null, null, null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/available/{startDate}/{endDate}", startDate, endDate))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testIsEmployeeAvailableSuccess() throws Exception {
        Long userId = 1L;
        LocalDateTime startDate = LocalDateTime.of(2023, 1, 1, 9, 0);
        LocalDateTime endDate = LocalDateTime.of(2023, 1, 1, 17, 0);

        Mockito.when(userService.isEmployeeAvailable(userId, startDate, endDate)).thenReturn(true);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/available/{userId}/{startDate}/{endDate}", userId, startDate, endDate))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("true"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testIsEmployeeAvailableNotFound() throws Exception {
        Long userId = 1L;
        LocalDateTime startDate = LocalDateTime.of(2023, 1, 1, 9, 0);
        LocalDateTime endDate = LocalDateTime.of(2023, 1, 1, 17, 0);

        Mockito.when(userService.isEmployeeAvailable(userId, startDate, endDate)).thenThrow(new UserDoesNotExistException(userId));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/available/{userId}/{startDate}/{endDate}", userId, startDate, endDate))
                .andExpect(MockMvcResultMatchers.status().isBadRequest());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testAddOccupiedToUserSuccess() throws Exception {
        Long userId = 1L;
        String occupiedDate = "2023-01-01";

        Userx user1 = new Userx();
        user1.setId(userId);
        user1.setUsername("ASD");
        user1.setFirstName("First");
        user1.setLastName("Last");
        user1.setOccupiedList(new ArrayList<>());

        Mockito.when(userxRepository.save(Mockito.any(Userx.class))).thenReturn(user1);
        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(user1));
        Mockito.when(userService.addOccupiedToUser(userId, occupiedDate)).thenReturn(Boolean.TRUE);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/users/occupied/{userId}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("\"2023-01-01\"")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("false"));
    }


    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    @DirtiesContext
    void testAddOccupiedToUserNotFound() throws Exception {
        Long userId = 10000L;
        String occupiedDate = "2023-01-01";

        Mockito.when(userService.addOccupiedToUser(userId, occupiedDate)).thenThrow(new UserDoesNotExistException(userId));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/users/occupied/{userId}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("\"2023-01-01\"")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testRemoveOccupiedByUserIdSuccess() throws Exception {
        Long userId = 1L;
        String occupiedDate = "2023-01-01";

        Mockito.when(userService.removeOccupiedByUserId(userId, occupiedDate)).thenReturn(true);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/users/occupied/{userId}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("\"2023-01-01\"")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.content().string("false"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testRemoveOccupiedByUserIdNotFound() throws Exception {
        Long userId = 1L;
        String occupiedDate = "2023-01-01";

        Mockito.when(userService.removeOccupiedByUserId(userId, occupiedDate)).thenThrow(new UserDoesNotExistException(userId));

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/users/occupied/{userId}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("\"2023-01-01\"")
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetManagersSuccess() throws Exception {
        Userx manager = new Userx();
        manager.setId(1L);

        Mockito.when(userService.getManagers()).thenReturn(List.of(manager));
        Mockito.when(userxMapper.mapTo(manager)).thenReturn(new UserxDTO(1L, null, null, null, null, null, null, null, null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/managers"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetEmployeesSuccess() throws Exception {
        Userx employee = new Userx();
        employee.setId(1L);

        Mockito.when(userService.getEmployees()).thenReturn(List.of(employee));
        Mockito.when(userxMapper.mapTo(employee)).thenReturn(new UserxDTO(1L, null, null, null, null, null, null, null, null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/users/employees"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }
}
