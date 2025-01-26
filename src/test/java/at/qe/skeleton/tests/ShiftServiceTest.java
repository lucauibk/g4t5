package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.ShiftDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.ShiftRepository;
import at.qe.skeleton.services.ShiftService;
import at.qe.skeleton.services.UserxService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.time.LocalDateTime;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ShiftServiceTest {

    @Mock
    private ShiftRepository shiftRepository;

    @Mock
    private UserxService userxService;

    @InjectMocks
    private ShiftService shiftService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testSetEmployeesNeeded_Success() throws ShiftDoesNotExistException {
        Shift shift = new Shift();
        shift.setId(1L);
        shift.setEmployeesNeeded(1);

        when(shiftRepository.findById(1L)).thenReturn(Optional.of(shift));
        when(shiftRepository.save(any(Shift.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Shift result = shiftService.setEmployeesNeeded(1L, 5);

        assertNotNull(result);
        assertEquals(5, result.getEmployeesNeeded());
        verify(shiftRepository, times(1)).findById(1L);
        verify(shiftRepository, times(1)).save(shift);
    }

    @Test
    void testSetEmployeesNeeded_ShiftNotFound() {
        when(shiftRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(ShiftDoesNotExistException.class, () -> shiftService.setEmployeesNeeded(1L, 5));
        verify(shiftRepository, times(1)).findById(1L);
        verify(shiftRepository, never()).save(any());
    }

    @Test
    void testSaveShift_Success() {
        Shift shift = new Shift();
        shift.setId(1L);
        when(shiftRepository.save(shift)).thenReturn(shift);

        Shift result = shiftService.saveShift(shift);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(shiftRepository, times(1)).save(shift);
    }

    @Test
    void testSaveShift_Failure() {
        Shift shift = new Shift();
        when(shiftRepository.save(shift)).thenReturn(null);

        Shift result = shiftService.saveShift(shift);

        assertNull(result);
        verify(shiftRepository, times(1)).save(shift);
    }

    @Test
    void testHasShift_True() {
        when(shiftRepository.existsById(1L)).thenReturn(true);

        boolean result = shiftService.hasShift(1L);

        assertTrue(result);
        verify(shiftRepository, times(1)).existsById(1L);
    }

    @Test
    void testHasShift_False() {
        when(shiftRepository.existsById(1L)).thenReturn(false);

        boolean result = shiftService.hasShift(1L);

        assertFalse(result);
        verify(shiftRepository, times(1)).existsById(1L);
    }

    @Test
    void testAssignEmployeeToShift_Success() throws ShiftDoesNotExistException, UserDoesNotExistException {
        Shift shift = new Shift();
        shift.setId(1L);
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusHours(4));
        Userx user = new Userx();
        user.setId(2L);

        when(shiftRepository.findById(1L)).thenReturn(Optional.of(shift));
        when(userxService.loadUser(2L)).thenReturn(Optional.of(user));
        when(shiftRepository.save(any(Shift.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Shift result = shiftService.assignEmployeeToShift(1L, 2L);

        assertNotNull(result);
        verify(shiftRepository, times(1)).findById(1L);
        verify(userxService, times(1)).loadUser(2L);
        verify(shiftRepository, times(1)).save(shift);
    }

    @Test
    void testAssignEmployeeToShift_Failure() {
        when(shiftRepository.findById(1L)).thenThrow(new RuntimeException("Assignment failed"));

        assertThrows(RuntimeException.class, () -> shiftService.assignEmployeeToShift(1L, 2L));
        verify(shiftRepository, times(1)).findById(1L);
    }

    @Test
    void testRemoveEmployeeFromShift_Success() throws ShiftDoesNotExistException, UserDoesNotExistException {
        Shift shift = new Shift();
        shift.setId(1L);
        shift.setStartDate(LocalDateTime.now());
        shift.setEndDate(LocalDateTime.now().plusHours(4));
        Userx user = new Userx();
        user.setId(2L);

        when(shiftRepository.findById(1L)).thenReturn(Optional.of(shift));
        when(userxService.loadUser(2L)).thenReturn(Optional.of(user));
        when(shiftRepository.save(any(Shift.class))).thenAnswer(invocation -> invocation.getArgument(0));

        Shift result = shiftService.removeEmployeeFromShift(1L, 2L);

        assertNotNull(result);
        verify(shiftRepository, times(1)).findById(1L);
        verify(userxService, times(1)).loadUser(2L);
        verify(shiftRepository, times(1)).save(shift);
    }

    @Test
    void testRemoveEmployeeFromShift_Failure() {
        when(shiftRepository.findById(1L)).thenThrow(new RuntimeException("Removal failed"));

        assertThrows(RuntimeException.class, () -> shiftService.removeEmployeeFromShift(1L, 2L));
        verify(shiftRepository, times(1)).findById(1L);
    }
}
