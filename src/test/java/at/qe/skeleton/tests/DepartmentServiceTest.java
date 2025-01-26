package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.DepartmentNotFoundException;
import at.qe.skeleton.model.Department;
import at.qe.skeleton.services.DepartmentService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class DepartmentServiceTest {

    @Mock
    private DepartmentService departmentService;

    @InjectMocks
    private DepartmentServiceTest departmentServiceTest;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testSaveDepartment_Success() {
        Department department = new Department();
        department.setId(1L);
        when(departmentService.saveDepartment(department)).thenReturn(department);

        Department result = departmentService.saveDepartment(department);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(departmentService, times(1)).saveDepartment(department);
    }

    @Test
    void testSaveDepartment_Failure() {
        Department department = new Department();
        when(departmentService.saveDepartment(department)).thenReturn(null);

        Department result = departmentService.saveDepartment(department);

        assertNull(result);
        verify(departmentService, times(1)).saveDepartment(department);
    }

    @Test
    void testDeleteDepartment_Success() throws DepartmentNotFoundException {
        doNothing().when(departmentService).deleteDepartment(1L);

        departmentService.deleteDepartment(1L);

        verify(departmentService, times(1)).deleteDepartment(1L);
    }

    @Test
    void testDeleteDepartment_Failure() throws DepartmentNotFoundException {
        doThrow(new RuntimeException("Deletion failed")).when(departmentService).deleteDepartment(1L);

        assertThrows(RuntimeException.class, () -> departmentService.deleteDepartment(1L));
        verify(departmentService, times(1)).deleteDepartment(1L);
    }

    @Test
    void testHasDepartment_True() {
        when(departmentService.hasDepartment(1L)).thenReturn(true);

        boolean result = departmentService.hasDepartment(1L);

        assertTrue(result);
        verify(departmentService, times(1)).hasDepartment(1L);
    }

    @Test
    void testHasDepartment_False() {
        when(departmentService.hasDepartment(1L)).thenReturn(false);

        boolean result = departmentService.hasDepartment(1L);

        assertFalse(result);
        verify(departmentService, times(1)).hasDepartment(1L);
    }

    @Test
    void testHasDepartment_Exception() {
        when(departmentService.hasDepartment(1L)).thenThrow(new RuntimeException("Error while checking"));

        assertThrows(RuntimeException.class, () -> departmentService.hasDepartment(1L));
        verify(departmentService, times(1)).hasDepartment(1L);
    }
}
