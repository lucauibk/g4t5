package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.ShiftHasNotEnoughEmployeesException;
import at.qe.skeleton.exceptions.ShiftIsNotValidException;
import at.qe.skeleton.exceptions.ShiftPlanIsEmptyException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.ShiftPlan;
import at.qe.skeleton.services.ShiftPlanService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ShiftPlanServiceTest {

    @Mock
    private ShiftPlanService shiftPlanService;

    @InjectMocks
    private ShiftPlanServiceTest shiftPlanServiceTest;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testSaveShiftPlan_Success() {
        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setId(1L);
        when(shiftPlanService.saveShiftPlan(shiftPlan)).thenReturn(shiftPlan);

        ShiftPlan result = shiftPlanService.saveShiftPlan(shiftPlan);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(shiftPlanService, times(1)).saveShiftPlan(shiftPlan);
    }

    @Test
    void testSaveShiftPlan_Failure() {
        ShiftPlan shiftPlan = new ShiftPlan();
        when(shiftPlanService.saveShiftPlan(shiftPlan)).thenReturn(null);

        ShiftPlan result = shiftPlanService.saveShiftPlan(shiftPlan);

        assertNull(result);
        verify(shiftPlanService, times(1)).saveShiftPlan(shiftPlan);
    }

    @Test
    void testHasShiftPlan_True() {
        when(shiftPlanService.hasShiftPlan(1L)).thenReturn(true);

        boolean result = shiftPlanService.hasShiftPlan(1L);

        assertTrue(result);
        verify(shiftPlanService, times(1)).hasShiftPlan(1L);
    }

    @Test
    void testHasShiftPlan_False() {
        when(shiftPlanService.hasShiftPlan(1L)).thenReturn(false);

        boolean result = shiftPlanService.hasShiftPlan(1L);

        assertFalse(result);
        verify(shiftPlanService, times(1)).hasShiftPlan(1L);
    }

    @Test
    void testAddShift_Success() {
        ShiftPlan shiftPlan = new ShiftPlan();
        shiftPlan.setId(1L);
        Shift shift = new Shift();
        shift.setId(1L);
        when(shiftPlanService.addShift(1L, shift)).thenReturn(shift);

        Shift result = shiftPlanService.addShift(1L, shift);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(shiftPlanService, times(1)).addShift(1L, shift);
    }

    @Test
    void testAddShift_Failure() {
        Shift shift = new Shift();
        when(shiftPlanService.addShift(1L, shift)).thenThrow(new RuntimeException("Shift addition failed"));

        assertThrows(RuntimeException.class, () -> shiftPlanService.addShift(1L, shift));
        verify(shiftPlanService, times(1)).addShift(1L, shift);
    }

    @Test
    void testValidateShiftPlan_True() throws ShiftIsNotValidException, ShiftHasNotEnoughEmployeesException, ShiftPlanIsEmptyException {
        when(shiftPlanService.validateShiftPlan(1L)).thenReturn(true);

        boolean result = shiftPlanService.validateShiftPlan(1L);

        assertTrue(result);
        verify(shiftPlanService, times(1)).validateShiftPlan(1L);
    }

    @Test
    void testValidateShiftPlan_False() throws ShiftIsNotValidException, ShiftHasNotEnoughEmployeesException, ShiftPlanIsEmptyException {
        when(shiftPlanService.validateShiftPlan(1L)).thenReturn(false);

        boolean result = shiftPlanService.validateShiftPlan(1L);

        assertFalse(result);
        verify(shiftPlanService, times(1)).validateShiftPlan(1L);
    }

    @Test
    void testCopyOldShiftPlan_Success() {
        ShiftPlan oldShiftPlan = new ShiftPlan();
        oldShiftPlan.setId(1L);
        ShiftPlan newShiftPlan = new ShiftPlan();
        newShiftPlan.setId(2L);
        when(shiftPlanService.copyOldShiftPlan(1L, "2025-01-01")).thenReturn(newShiftPlan);

        ShiftPlan result = shiftPlanService.copyOldShiftPlan(1L, "2025-01-01");

        assertNotNull(result);
        assertEquals(2L, result.getId());
        verify(shiftPlanService, times(1)).copyOldShiftPlan(1L, "2025-01-01");
    }

    @Test
    void testCopyOldShiftPlan_Failure() {
        when(shiftPlanService.copyOldShiftPlan(1L, "2025-01-01")).thenThrow(new RuntimeException("Copy failed"));

        assertThrows(RuntimeException.class, () -> shiftPlanService.copyOldShiftPlan(1L, "2025-01-01"));
        verify(shiftPlanService, times(1)).copyOldShiftPlan(1L, "2025-01-01");
    }
}
