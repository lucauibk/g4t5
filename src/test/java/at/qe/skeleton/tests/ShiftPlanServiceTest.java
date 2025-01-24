package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.ShiftPlanDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.repositories.ShiftPlanRepository;
import at.qe.skeleton.services.DepartmentService;
import at.qe.skeleton.services.ShiftPlanService;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.web.WebAppConfiguration;

import java.time.LocalDateTime;
import java.util.Collection;

@SpringBootTest
@WebAppConfiguration
public class ShiftPlanServiceTest {

    @Autowired
    private ShiftPlanService shiftPlanService;

    @Autowired
    private ShiftPlanRepository shiftPlanRepository;

    @Autowired
    private ShiftService shiftService;

    @Autowired
    private UserxService userxService;
    @Autowired
    private DepartmentService departmentService;

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testGetAllShiftPlans() {
        ShiftPlan s = new ShiftPlan();
        ShiftPlan s1 = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        s.setDepartment(departmentService.getDepartmentById(1L).orElse(null));
        s1.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        int beforeShiftPlanCount = shiftPlanService.getAllShiftPlans().size();

        shiftPlanRepository.save(s);
        shiftPlanRepository.save(s1);

        Collection<ShiftPlan> shiftPlans = shiftPlanService.getAllShiftPlans();

        Assertions.assertNotNull(shiftPlans, "Shift plans should not be null");
        Assertions.assertEquals(beforeShiftPlanCount + 2, shiftPlans.size(), "Should return 2 shift plans");
    }

    @Test
    @WithMockUser(username = "user1", authorities = {"EMPLOYEE"})
    public void testGetAllShiftPlansUnauthorized() {
        Assertions.assertThrows(AccessDeniedException.class, () -> {
            shiftPlanService.getAllShiftPlans();
        });
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testGetShiftPlanById() throws ShiftPlanDoesNotExistException {
        ShiftPlan s = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        s.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        ShiftPlan shiftPlan = shiftPlanRepository.save(s);
        ShiftPlan fetchedShiftPlan = shiftPlanService.getShiftPlanById(shiftPlan.getId());
        Assertions.assertNotNull(fetchedShiftPlan, "Shift plan should be found");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testCreateShiftPlan() {
        ShiftPlan shiftPlan = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        shiftPlan.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        ShiftPlan savedShiftPlan = shiftPlanService.createShiftPlan(shiftPlan);
        Assertions.assertNotNull(savedShiftPlan.getId(), "Saved shift plan should have an ID");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testAddShift() throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = shiftPlanService.getShiftPlanById(1L);
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusDays(1));

        Shift addedShift = shiftPlanService.addShift(shiftPlan.getId(), shift);

        Assertions.assertNotNull(addedShift, "Shift should be added successfully");
        Assertions.assertTrue(shiftPlan.getShifts().contains(addedShift), "Shift should be added to the shift plan");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testRemoveShift() throws ShiftPlanDoesNotExistException, ShiftDoesNotExistException, UserDoesNotExistException {
        ShiftPlan s = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        s.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusDays(1));

        Shift shift2 = new Shift();
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusDays(1));

        s = shiftPlanService.createShiftPlan(s);

        shift = shiftPlanService.addShift(s.getId(), shift);
        shiftPlanService.addShift(s.getId(), shift2);

        Assertions.assertTrue(shiftPlanService.getShiftPlanById(s.getId()).getShifts().contains(shift), "Shift should be added to the shift plan");

        s = shiftPlanService.removeShift(s.getId(), shift.getId());

        Assertions.assertFalse(shiftPlanService.getShiftPlanById(s.getId()).getShifts().contains(shift), "Shift should be removed from the shift plan");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testValidateShiftPlan() throws ShiftPlanDoesNotExistException {
        ShiftPlan shiftPlan = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        shiftPlan.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        shiftPlan = shiftPlanService.createShiftPlan(shiftPlan);

        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusDays(1));
        shift.setEmployeesNeeded(3); // Example of insufficient employees

        shiftPlanService.addShift(shiftPlan.getId(), shift);

        boolean isValid = shiftPlanService.validateShiftPlan(shiftPlan.getId());

        Assertions.assertFalse(isValid, "Shift plan should not be valid due to insufficient employees");
    }

    @DirtiesContext
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testGetShiftPlansByDepartment() {
        ShiftPlan shiftPlan = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        shiftPlan.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        // Act
        Collection<ShiftPlan> shiftPlans = shiftPlanService.getShiftPlansByDepartment(1L);

        // Assert
        Assertions.assertNotNull(shiftPlans, "Shift plans for department should not be null");
        Assertions.assertEquals(7, shiftPlans.size(), "Should return 7 shift plan for the IT Department");
    }

    @Test
    @WithMockUser(username = "user1", authorities = {"EMPLOYEE"})
    public void testUnauthorizedGetShiftPlansByDepartment() {
        // Act & Assert
        Assertions.assertThrows(AccessDeniedException.class, () -> {
            shiftPlanService.getShiftPlansByDepartment(1L);
        });
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testHasShiftPlan() {
        ShiftPlan shiftPlan = new ShiftPlan();
        Assertions.assertTrue(departmentService.hasDepartment(1L), "Department should exist");
        shiftPlan.setDepartment(departmentService.getDepartmentById(1L).orElse(null));

        shiftPlan = shiftPlanService.createShiftPlan(shiftPlan);
        boolean exists = shiftPlanService.hasShiftPlan(shiftPlan.getId());

        // Assert
        Assertions.assertTrue(exists, "Shift plan should exist");
    }
}
