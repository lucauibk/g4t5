package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UserIsNotAvailableForShiftTimeException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftRepository;
import at.qe.skeleton.services.ShiftPlanService;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import jakarta.transaction.Transactional;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationCredentialsNotFoundException;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.web.WebAppConfiguration;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@SpringBootTest
@WebAppConfiguration
public class ShiftServiceTest {

    @Autowired
    ShiftService shiftService;

    @Autowired
    UserxService userxService;

    @Autowired
    ShiftRepository shiftRepository;
    @Autowired
    private ShiftPlanService shiftPlanService;

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testSaveShift() {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);
        Assertions.assertNotNull(savedShift.getId(), "Shift should be saved with an ID");
        Assertions.assertEquals(shift.getStartDate(), savedShift.getStartDate(), "Start date should match");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testDeleteShift() {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);
        Assertions.assertNotNull(savedShift.getId(), "Shift should be saved");

        shiftService.deleteShift(savedShift);
        Optional<Shift> deletedShift = shiftRepository.findById(savedShift.getId());
        Assertions.assertTrue(deletedShift.isEmpty(), "Shift should be deleted");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testHasShift() {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);
        boolean hasShift = shiftService.hasShift(savedShift.getId());
        Assertions.assertTrue(hasShift, "Shift should exist");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testLoadShift() {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);
        Optional<Shift> loadedShift = shiftService.loadShift(savedShift.getId());
        Assertions.assertTrue(loadedShift.isPresent(), "Shift should be loaded successfully");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testAssignEmployeeToShift() throws ShiftDoesNotExistException, UserDoesNotExistException, UserIsNotAvailableForShiftTimeException {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);

        // Let's load a user from the test database
        Userx user = userxService.loadUser(2000L).orElseThrow(() -> new UserDoesNotExistException(2000L));

        Shift updatedShift = shiftService.assignEmployeeToShift(savedShift.getId(), user.getId());
        Assertions.assertTrue(updatedShift.getUsers().contains(user), "User should be assigned to the shift");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testRemoveEmployeeFromShift() throws ShiftDoesNotExistException, UserDoesNotExistException {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);

        // Assign a user to the shift
        Userx user = userxService.loadUser(2000L).orElseThrow(() -> new UserDoesNotExistException(2000L));
        shiftService.assignEmployeeToShift(savedShift.getId(), user.getId());

        // Remove the user from the shift
        Shift updatedShift = shiftService.removeEmployeeFromShift(savedShift.getId(), user.getId());
        Assertions.assertFalse(updatedShift.getUsers().contains(user), "User should be removed from the shift");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testSetEmployeesNeeded() throws ShiftDoesNotExistException {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);

        Shift updatedShift = shiftService.setEmployeesNeeded(savedShift.getId(), 5);
        Assertions.assertEquals(5, updatedShift.getEmployeesNeeded(), "Employees needed should be updated");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @Transactional
    public void testGetUsersForShift() throws ShiftDoesNotExistException, UserDoesNotExistException {
        Shift shift = new Shift();
        shift.setStartDate(LocalDateTime.of(2025, 1, 20, 9, 0));
        shift.setEndDate(LocalDateTime.of(2025, 1, 20, 17, 0));
        shift.setEmployeesNeeded(3);
        shift.setShiftPlan(shiftPlanService.getShiftPlanById(1L));

        Shift savedShift = shiftService.saveShift(shift);

        // Assign users to the shift
        Userx user1 = userxService.loadUser(2000L).orElseThrow(() -> new UserDoesNotExistException(2000L));
        Userx user2 = userxService.loadUser(3000L).orElseThrow(() -> new UserDoesNotExistException(3000L));
        shiftService.assignEmployeeToShift(savedShift.getId(), user1.getId());
        shiftService.assignEmployeeToShift(savedShift.getId(), user2.getId());

        List<Userx> usersForShift = shiftService.getUsersForShift(savedShift.getId());
        Assertions.assertTrue(usersForShift.contains(user1), "User1 should be assigned to the shift");
        Assertions.assertTrue(usersForShift.contains(user2), "User2 should be assigned to the shift");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"EMPLOYEE"})
    public void testUnauthorizedAccessToShift() {
        Assertions.assertThrows(AccessDeniedException.class, () -> {
            shiftService.getAllShifts();
        }, "Should throw AccessDeniedException if not authorized");
    }

    @Test
    public void testUnauthenticatedAccessToShift() {
        Assertions.assertThrows(AuthenticationCredentialsNotFoundException.class, () -> {
            shiftService.getAllShifts();
        }, "Should throw AuthenticationCredentialsNotFoundException if unauthenticated");
    }
}

