package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.DepartmentNotFoundException;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.DepartmentService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.mockito.internal.util.collections.Sets;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.web.WebAppConfiguration;

import java.util.Collection;
import java.util.Optional;

@SpringBootTest
@WebAppConfiguration
public class DepartmentServiceTest {

    @Autowired
    private DepartmentService departmentService;

    @DirtiesContext
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testDataInitialization() {
        Collection<Department> departments = departmentService.getAllDepartments();
        Assertions.assertNotNull(departments, "Department list should not be null.");
        Assertions.assertEquals(3, departments.size(), "Incorrect number of departments initialized in the test data.");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testGetDepartmentById() {
        Long departmentId = 1L;
        Optional<Department> department = departmentService.getDepartmentById(departmentId);

        Assertions.assertTrue(department.isPresent(), "Department with ID " + departmentId + " could not be retrieved.");
        Assertions.assertEquals("IT Department", department.get().getName(), "Incorrect department name for ID " + departmentId);
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @DirtiesContext
    public void testUpdateDepartment() {
        Long departmentId = 1L;
        Optional<Department> departmentOpt = departmentService.getDepartmentById(departmentId);

        Assertions.assertTrue(departmentOpt.isPresent(), "Department with ID " + departmentId + " could not be retrieved for update.");
        Department department = departmentOpt.get();

        String updatedName = "Updated Department Name";
        department.setName(updatedName);
        Department updatedDepartment = departmentService.saveDepartment(department);

        Assertions.assertEquals(updatedName, updatedDepartment.getName(), "Department name was not updated correctly.");
    }

    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testDeleteDepartment() throws DepartmentNotFoundException {
        Long departmentId = 2L;

        Optional<Department> departmentOpt = departmentService.getDepartmentById(departmentId);
        Assertions.assertTrue(departmentOpt.isPresent(), "Department with ID " + departmentId + " should exist before deletion.");
        departmentService.deleteDepartment(departmentId);
        Assertions.assertFalse(departmentService.getDepartmentById(departmentId).isPresent(), "Department with ID " + departmentId + " could not be deleted.");
    }
}

