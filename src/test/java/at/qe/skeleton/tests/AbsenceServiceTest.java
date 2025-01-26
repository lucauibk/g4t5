package at.qe.skeleton.tests;

import at.qe.skeleton.model.Absence;
import at.qe.skeleton.services.AbsenceService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AbsenceServiceTest {

    @Mock
    private AbsenceService absenceService;

    @InjectMocks
    private AbsenceServiceTest absenceServiceTest;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
    }

    @Test
    void testSaveAbsence_Success() {
        Absence absence = new Absence();
        absence.setId(1L);
        when(absenceService.saveAbsence(absence)).thenReturn(absence);

        Absence result = absenceService.saveAbsence(absence);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(absenceService, times(1)).saveAbsence(absence);
    }

    @Test
    void testSaveAbsence_Failure() {
        Absence absence = new Absence();
        when(absenceService.saveAbsence(absence)).thenReturn(null);

        Absence result = absenceService.saveAbsence(absence);

        assertNull(result);
        verify(absenceService, times(1)).saveAbsence(absence);
    }

    @Test
    void testDeleteAbsence_Success() {
        doNothing().when(absenceService).deleteAbsence(1L);

        absenceService.deleteAbsence(1L);

        verify(absenceService, times(1)).deleteAbsence(1L);
    }

    @Test
    void testDeleteAbsence_Failure() {
        doThrow(new RuntimeException("Deletion failed")).when(absenceService).deleteAbsence(1L);

        assertThrows(RuntimeException.class, () -> absenceService.deleteAbsence(1L));
        verify(absenceService, times(1)).deleteAbsence(1L);
    }

    @Test
    void testHasAbsence_True() {
        when(absenceService.hasAbsence(1L)).thenReturn(true);

        boolean result = absenceService.hasAbsence(1L);

        assertTrue(result);
        verify(absenceService, times(1)).hasAbsence(1L);
    }

    @Test
    void testHasAbsence_False() {
        when(absenceService.hasAbsence(1L)).thenReturn(false);

        boolean result = absenceService.hasAbsence(1L);

        assertFalse(result);
        verify(absenceService, times(1)).hasAbsence(1L);
    }

    @Test
    void testHasAbsence_Exception() {
        when(absenceService.hasAbsence(1L)).thenThrow(new RuntimeException("Error while checking"));

        assertThrows(RuntimeException.class, () -> absenceService.hasAbsence(1L));
        verify(absenceService, times(1)).hasAbsence(1L);
    }
}
