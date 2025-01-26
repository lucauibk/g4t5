package at.qe.skeleton.tests;

import at.qe.skeleton.controllers.DepartmentController;
import at.qe.skeleton.dtos.DepartmentDTO;
import at.qe.skeleton.dtos.ShiftDTO;
import at.qe.skeleton.dtos.ShiftPlanDTO;
import at.qe.skeleton.dtos.UserxDTO;
import at.qe.skeleton.mappers.DepartmentMapper;
import at.qe.skeleton.mappers.ShiftMapper;
import at.qe.skeleton.mappers.ShiftPlanMapper;
import at.qe.skeleton.mappers.UserxMapper;
import at.qe.skeleton.model.*;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.UserxService;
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

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;
import java.util.Set;
import java.util.stream.Collectors;

@WebMvcTest(DepartmentController.class)
@AutoConfigureMockMvc
public class DepartmentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private DepartmentService departmentService;

    @MockBean
    private DepartmentMapper departmentMapper;

    @MockBean
    private UserxMapper userxMapper;

    @MockBean
    private UserxService userxService;

    @MockBean
    private ShiftMapper shiftMapper;

    @MockBean
    private ShiftPlanMapper shiftPlanMapper;

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetAllDepartments() throws Exception {
        Department department = new Department();
        department.setId(1L);
        department.setName("Test Department");

        DepartmentDTO departmentDTO = new DepartmentDTO(1L, "Test Department", List.of(1L), List.of(1L));

        Mockito.when(departmentService.getAllDepartments()).thenReturn(List.of(department));
        Mockito.when(departmentMapper.mapTo(department)).thenReturn(departmentDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].name").value("Test Department"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetDepartmentIdByUserId() throws Exception {
        Long userId = 1L;
        Userx user = new Userx();
        user.setId(userId);
        Department department = new Department();
        department.setId(1L);
        user.setDepartment(department);

        Mockito.when(userxService.loadUser(userId)).thenReturn(Optional.of(user));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/{userId}", userId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetDepartmentIdsByManagerId() throws Exception {
        Long managerId = 1L;
        Userx manager = new Userx();
        manager.setId(managerId);
        manager.setRoles(Set.of(UserxRole.MANAGER));
        Department department = new Department();
        department.setId(1L);
        department.setManagerId(managerId);

        Mockito.when(userxService.loadUser(managerId)).thenReturn(Optional.of(manager));
        Mockito.when(departmentService.getAllDepartments()).thenReturn(List.of(department));
        Mockito.when(departmentMapper.mapTo(department)).thenReturn(new DepartmentDTO(1L, "Test Department", List.of(1L), List.of(1L)));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/manager/{managerId}", managerId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetDepartmentByCurrentUser() throws Exception {
        Userx currUser = new Userx();
        currUser.setId(1L);
        Department department = new Department();
        department.setId(1L);
        currUser.setDepartment(department);

        Mockito.when(userxService.getAuthenticatedUser()).thenReturn(currUser);
        Mockito.when(departmentService.getDepartmentById(1L)).thenReturn(Optional.of(department));
        Mockito.when(departmentMapper.mapTo(department)).thenReturn(new DepartmentDTO(1L, "Test Department", List.of(1L), List.of(1L)));

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/current"))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetShiftsByDepartmentIdAndWeekStartDate() throws Exception {
        Long departmentId = 1L;
        String weekStartDate = "2023-01-01";

        Department department = new Department();
        department.setId(departmentId);

        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setWeekStartDate(LocalDate.parse(weekStartDate));

        Shift shift1 = new Shift();
        shift1.setId(101L);
        shift1.setStartDate(LocalDateTime.of(2023, 1, 1, 9, 0));
        shift1.setEndDate(LocalDateTime.of(2023, 1, 1, 17, 0));
        shiftPlan.setShifts(List.of(shift1));

        department.setShiftPlans(List.of(shiftPlan));

        ShiftDTO shiftDTO = new ShiftDTO(
                shift1.getId(),
                departmentId,
                List.of(),
                shift1.getStartDate(),
                shift1.getEndDate()
        );

        Mockito.when(departmentService.getDepartmentById(departmentId)).thenReturn(Optional.of(department));
        Mockito.when(shiftMapper.mapTo(shift1)).thenReturn(shiftDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/{departmentId}/{weekStartDate}", departmentId, weekStartDate))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(101L))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].startDate").value("2023-01-01T09:00:00"))
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].endDate").value("2023-01-01T17:00:00"));
    }



    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetShiftPlanByDepartmentIdAndWeekStartDate() throws Exception {
        Long departmentId = 1L;
        String weekStartDate = "2023-01-01";
        Department department = new Department();
        department.setId(departmentId);
        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setWeekStartDate(LocalDate.parse(weekStartDate));
        department.setShiftPlans(List.of(shiftPlan));

        ShiftPlanDTO shiftPlanDTO = new ShiftPlanDTO(
                shiftPlan.getId(),
                departmentId,
                Set.of(ShiftPlanStatus.IN_DRAFT),
                List.of(),
                LocalDate.parse(weekStartDate)
        );


        Mockito.when(departmentService.getDepartmentById(departmentId)).thenReturn(Optional.of(department));
        Mockito.when(shiftPlanMapper.mapTo(shiftPlan)).thenReturn(shiftPlanDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/shiftPlan/{departmentId}/{weekStartDate}", departmentId, weekStartDate))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0]").exists());
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testSaveDepartment() throws Exception {
        Department department = new Department();
        department.setId(1L);
        department.setName("New Department");
        DepartmentDTO departmentDTO = new DepartmentDTO(1L, "New Department", List.of(1L), List.of(1L));

        Mockito.when(departmentMapper.mapFrom(departmentDTO)).thenReturn(department);
        Mockito.when(departmentService.saveDepartment(department)).thenReturn(department);
        Mockito.when(departmentMapper.mapTo(department)).thenReturn(departmentDTO);

        mockMvc.perform(MockMvcRequestBuilders.post("/api/department/save")
                        .with(SecurityMockMvcRequestPostProcessors.csrf())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(new ObjectMapper().writeValueAsString(departmentDTO)))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$.id").value(1L))
                .andExpect(MockMvcResultMatchers.jsonPath("$.name").value("New Department"));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testGetUsersByDepartment() throws Exception {
        Long departmentId = 1L;
        Userx user = new Userx();
        user.setId(1L);
        UserxDTO userxDTO = new UserxDTO(
                1L,
                1L,
                LocalDateTime.now(),
                1L,
                LocalDateTime.now(),
                "username",
                "firstName",
                "lastName",
                "email",
                "phone",
                true,
                Set.of(),
                List.of()
        );

        Mockito.when(departmentService.getUsersByDepartmentId(departmentId)).thenReturn(List.of(user));
        Mockito.when(userxMapper.mapTo(user)).thenReturn(userxDTO);

        mockMvc.perform(MockMvcRequestBuilders.get("/api/department/{departmentId}/users", departmentId))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(MockMvcResultMatchers.jsonPath("$[0].id").value(1L));
    }

    @Test
    @WithMockUser(username = "admin", roles = {"ADMIN"})
    void testDeleteDepartment() throws Exception {
        Long departmentId = 1L;

        Mockito.doNothing().when(departmentService).deleteDepartment(departmentId);

        mockMvc.perform(MockMvcRequestBuilders.delete("/api/department/{departmentId}", departmentId)
                        .with(SecurityMockMvcRequestPostProcessors.csrf()))
                .andExpect(MockMvcResultMatchers.status().isNoContent());
    }
}