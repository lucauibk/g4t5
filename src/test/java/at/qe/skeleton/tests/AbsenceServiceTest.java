package at.qe.skeleton.tests;

import at.qe.skeleton.model.Absence;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.services.AbsenceService;
import at.qe.skeleton.services.UserxService;
import org.junit.jupiter.api.Assertions;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.annotation.DirtiesContext;
import org.springframework.test.context.web.WebAppConfiguration;

import java.util.Objects;
import java.util.Optional;

@SpringBootTest()
@WebAppConfiguration
public class AbsenceServiceTest {

    @Autowired
    private AbsenceService absenceService;
    @Autowired
    private UserxService userxService;

    /**
     * Test for data initialization in the test database.
     * Ensures all absences are loaded correctly from the database.
     */
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testDataInitialization() {
        Assertions.assertEquals(21, absenceService.getAllAbsences().size(),
                "Insufficient number of absences initialized in the test database");

        for (Absence absence : absenceService.getAllAbsences()) {
            Assertions.assertNotNull(absence.getUser(),
                    "Absence \"" + absence.getId() + "\" does not have a user assigned");
            Assertions.assertNotNull(absence.getStartDateTime(),
                    "Absence \"" + absence.getId() + "\" does not have a start date defined");
            Assertions.assertNotNull(absence.getEndDateTime(),
                    "Absence \"" + absence.getId() + "\" does not have an end date defined");
        }
    }

    /**
     * Test loading a specific absence by ID.
     */
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testLoadAbsenceById() {
        Long absenceId = 1L;
        Optional<Absence> absenceOpt = absenceService.getAbsenceById(absenceId);
        Assertions.assertTrue(absenceOpt.isPresent(),
                "Absence with ID " + absenceId + " could not be loaded");
        Absence absence = absenceOpt.get();

        Assertions.assertEquals(absenceId, absence.getId(),
                "Loaded absence ID does not match the requested ID");
        Assertions.assertNotNull(absence.getUser(),
                "Absence does not have a user assigned");
    }

    /**
     * Test saving a new absence.
     */
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testSaveAbsence() {
        Optional<Userx> adminUser = userxService.loadUser(1000L);
        Assertions.assertFalse(adminUser.isEmpty(), "Admin user could not be loaded from test data source");

        Absence newAbsence = new Absence();
        newAbsence.setStartDateTime(java.time.LocalDateTime.now().plusDays(1));
        newAbsence.setEndDateTime(java.time.LocalDateTime.now().plusDays(2));
        newAbsence.setUser(adminUser.get());

        Absence savedAbsence = absenceService.saveAbsence(newAbsence);

        //Keine Ahnung warum Intellij meint, dass savedAbsence null sein könnte, daher Objects.equals...
        Assertions.assertTrue(absenceService.getAllAbsences().stream().anyMatch(absence -> Objects.equals(absence.getId(), savedAbsence.getId())),  "Saved absence does not have an ID assigned");
    }

    /**
     * Test updating an existing absence.
     */
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    @DirtiesContext
    public void testUpdateAbsence() {
        Long absenceId = 1L;
        Optional<Absence> absenceOpt = absenceService.getAbsenceById(absenceId);
        Assertions.assertTrue(absenceOpt.isPresent(),
                "Absence with ID " + absenceId + " could not be loaded");
        Absence absence = absenceOpt.get();

        absenceService.saveAbsence(absence);

        Optional<Absence> updatedAbsenceOpt = absenceService.getAbsenceById(absenceId);
        Assertions.assertTrue(updatedAbsenceOpt.isPresent(),
                "Updated absence with ID " + absenceId + " could not be loaded");
    }

    /**
     * Test deleting an absence by ID.
     */
    @Test
    @WithMockUser(username = "admin", authorities = {"ADMIN"})
    public void testDeleteAbsence() {
        Long absenceId = 1L;
        Assertions.assertTrue(absenceService.hasAbsence(absenceId),
                "Absence with ID " + absenceId + " does not exist before deletion");

        absenceService.deleteAbsence(absenceId);

        Assertions.assertFalse(absenceService.hasAbsence(absenceId),
                "Absence with ID " + absenceId + " still exists after deletion");
    }
}
