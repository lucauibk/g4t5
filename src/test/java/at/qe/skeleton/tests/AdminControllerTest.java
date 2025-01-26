package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.AdminController;
import at.qe.skeleton.dtos.AbsenceDTO;
import at.qe.skeleton.dtos.UserxCreateDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.mappers.AbsenceMapper;
import at.qe.skeleton.mappers.UserxCreateMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.UserxService;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.json.JsonMapper;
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

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;

/**
 * Some very basic tests for {@link AdminController}.
 *
 * This class is part of the skeleton project provided for students of the
 * courses "Software Architecture" and "Software Engineering" offered by the
 * University of Innsbruck.
 */
@WebMvcTest(AdminController.class)
@AutoConfigureMockMvc
public class AdminControllerTest {

    @Autowired
    private MockMvc mockMvc;
    
    @MockBean    
    private UserxService userService;

    @MockBean
    private UserxMapper userMapper;

    @MockBean
    private AbsenceMapper absenceMapper;

    @MockBean
    private UserxCreateMapper userCreateMapper;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getAllUsers() throws Exception {
        Long id = 1L;
        String username = "testUser";
        Userx user1 = new Userx();
        user1.setId(id);
        user1.setUsername(username);
        user1.setFirstName("First");
        user1.setLastName("Last");
        List<Userx> users = List.of(user1);
        
        Mockito.when(userService.getAllUsers()).thenReturn(users);
        Mockito.when(userMapper.mapTo(Mockito.any(Userx.class))).thenReturn(new UserxDTO(
                id, null, null, null, null, "testUser", "First", "Last", null, null, false, null, null));

        
        mockMvc.perform(MockMvcRequestBuilders.get("/api/admin"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(id))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].username").value(username));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getUserUserExists() throws Exception {
        Long id = 1L;
        String username = "testUser";
        Userx user1 = new Userx();
        user1.setId(id);
        user1.setUsername(username);
        user1.setFirstName("First");
        user1.setLastName("Last");
        Mockito.when(userService.loadUser(id)).thenReturn(Optional.of(user1));
        Mockito.when(userMapper.mapTo(user1)).thenReturn(new UserxDTO(id, null, null, null, null, username, "First", "Last", null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/admin/{id}", id))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$.username").value(username));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void getUserUserDoesNotExist() throws Exception {
        Mockito.when(userService.loadUser(1L)).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.get("/api/admin/1"))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void createUserValidInput() throws Exception {
        Long id = 1L;
        String username = "newUser";
        String password = "password";
        String firstName = "first";
        String lastName = "last";
        String email = "new@example.com";
        boolean isEnabled = true;
        
        UserxCreateDTO newUser = new UserxCreateDTO(username, password, firstName, lastName, email, "", true, null, null);
        Userx user = new Userx();
        user.setId(id);
        user.setUsername(username);
        user.setPassword(password);
        user.setEmail(email);
        user.setEnabled(isEnabled);

        Mockito.when(userCreateMapper.mapFrom(newUser)).thenReturn(user);
        Mockito.when(userService.saveUser(user)).thenReturn(user);
        Mockito.when(userMapper.mapTo(user)).thenReturn(new UserxDTO(id, null, null, null, null, username, firstName, lastName, email, "", isEnabled, null, null));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/admin")
                .with(SecurityMockMvcRequestPostProcessors.csrf())
                .contentType(MediaType.APPLICATION_JSON)
                .content(new ObjectMapper().writeValueAsString(newUser)))
                .andExpect(MockMvcResultMatchers.status().isCreated())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$.username").value(username));
    }
    
    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void deleteUserUserExists() throws Exception {
        Long id = 1L;
        String username = "newUser";
        Userx user = new Userx();
        user.setId(id);
        user.setUsername(username);
        
        Mockito.when(userService.loadUser(1L)).thenReturn(Optional.of(user));

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/admin/{id}", id)
                .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNoContent());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void deleteUserUserDoesNotExist() throws Exception {
        Long id = 1L;
        Mockito.when(userService.loadUser(id)).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/admin/{id}", id)
                .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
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

        ObjectMapper mapper = JsonMapper.builder()
                .findAndAddModules()
                .build();

        AbsenceDTO absenceDTO = new AbsenceDTO(1L, user.getId(), LocalDateTime.now(), LocalDateTime.now(), false);
        user.setAbsences(new ArrayList<>());

        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(user));
        Mockito.when(userMapper.mapTo(user)).thenReturn(new UserxDTO(userId, null, null, null, null, username, "First", "Last", null, null, false, null, null));

        mockMvc.perform(MockMvcRequestBuilders.post("/api/admin/absent/{userId}", userId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(mapper.writeValueAsString(absenceDTO)))
                .andExpect(MockMvcResultMatchers.status().isCreated());

        assertEquals(1, user.getAbsences().size());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAllAbsences() throws Exception {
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

        Mockito.when(userService.getAllUsers()).thenReturn(List.of(user1));
        Mockito.when(absenceMapper.mapTo(absence1))
                .thenReturn(new AbsenceDTO(id, user1.getId(), absence1.getStartDateTime(), absence1.getEndDateTime(), false));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/admin/allAbsents")
                .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(id));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testUpdateUserSuccess() throws Exception {
        Long userId = 1L;
        String username = "updatedUser";
        String firstName = "UpdatedFirst";
        String lastName = "UpdatedLast";
        String email = "updated@example.com";
        boolean isEnabled = true;

        Userx existingUser = new Userx();
        existingUser.setId(userId);
        existingUser.setUsername("originalUser");
        existingUser.setFirstName("OriginalFirst");
        existingUser.setLastName("OriginalLast");
        existingUser.setEmail("original@example.com");
        existingUser.setEnabled(true);

        Userx updatedUser = new Userx();
        updatedUser.setId(userId);
        updatedUser.setUsername(username);
        updatedUser.setFirstName(firstName);
        updatedUser.setLastName(lastName);
        updatedUser.setEmail(email);
        updatedUser.setEnabled(isEnabled);

        UserxDTO updateDto = new UserxDTO(userId, null, null, null, null, username, firstName, lastName, email, null, isEnabled, null, null);

        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.of(existingUser));
        Mockito.when(userMapper.mapFrom(updateDto)).thenReturn(updatedUser);
        Mockito.when(userService.saveUser(updatedUser)).thenReturn(updatedUser);
        Mockito.when(userMapper.mapTo(updatedUser)).thenReturn(updateDto);

        mockMvc.perform(MockMvcRequestBuilders.patch("/api/admin/{id}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(updateDto))
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(userId))
                .andExpect(MockMvcResultMatchers.jsonPath("$.username").value(username))
                .andExpect(MockMvcResultMatchers.jsonPath("$.firstName").value(firstName))
                .andExpect(MockMvcResultMatchers.jsonPath("$.lastName").value(lastName))
                .andExpect(MockMvcResultMatchers.jsonPath("$.email").value(email));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testUpdateUserNotFound() throws Exception {
        Long userId = 1L;
        UserxDTO updateDto = new UserxDTO(userId, null, null, null, null, "updatedUser", "UpdatedFirst", "UpdatedLast", "updated@example.com", null, true, null, null);

        Mockito.when(userService.loadUser(userId)).thenReturn(Optional.empty());

        mockMvc.perform(MockMvcRequestBuilders.patch("/api/admin/{id}", userId)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(updateDto))
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNotFound());
    }
}
