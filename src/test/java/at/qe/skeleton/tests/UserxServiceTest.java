package at.qe.skeleton.tests;

import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.model.Userx;
import at.qe.skeleton.repositories.UserxRepository;
import at.qe.skeleton.services.UserxService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.MockitoAnnotations;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import java.time.LocalDateTime;
import java.util.*;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class UserxServiceTest {

    @Mock
    private UserxRepository userxRepository;

    @Mock
    private Authentication authentication;

    @Mock
    private SecurityContext securityContext;

    @InjectMocks
    private UserxService userxService;

    @BeforeEach
    void setUp() {
        MockitoAnnotations.openMocks(this);
        SecurityContextHolder.setContext(securityContext);
        when(securityContext.getAuthentication()).thenReturn(authentication);
    }

    @Test
    void testGetAllUsers() {
        List<Userx> users = Arrays.asList(new Userx(), new Userx());
        when(userxRepository.findAll()).thenReturn(users);

        Collection<Userx> result = userxService.getAllUsers();

        assertEquals(2, result.size());
        verify(userxRepository, times(1)).findAll();
    }

    @Test
    void testHasUser_True() {
        when(userxRepository.existsById(1L)).thenReturn(true);

        boolean result = userxService.hasUser(1L);

        assertTrue(result);
        verify(userxRepository, times(1)).existsById(1L);
    }

    @Test
    void testHasUser_False() {
        when(userxRepository.existsById(1L)).thenReturn(false);

        boolean result = userxService.hasUser(1L);

        assertFalse(result);
        verify(userxRepository, times(1)).existsById(1L);
    }

    @Test
    void testLoadUser_Success() {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));

        Optional<Userx> result = userxService.loadUser(1L);

        assertTrue(result.isPresent());
        assertEquals(1L, result.get().getId());
        verify(userxRepository, times(1)).findById(1L);
    }

    @Test
    void testLoadUser_NotFound() {
        when(userxRepository.findById(1L)).thenReturn(Optional.empty());

        Optional<Userx> result = userxService.loadUser(1L);

        assertFalse(result.isPresent());
        verify(userxRepository, times(1)).findById(1L);
    }

    @Test
    void testSaveUser_Success() {
        Userx user = new Userx();
        user.setId(1L);
        when(authentication.getName()).thenReturn("testUser");
        when(userxRepository.save(user)).thenReturn(user);

        Userx result = userxService.saveUser(user);

        assertNotNull(result);
        assertEquals(1L, result.getId());
        verify(userxRepository, times(1)).save(user);
    }

    @Test
    void testSaveUser_Failure() {
        Userx user = new Userx();
        when(authentication.getName()).thenReturn("testUser");
        when(userxRepository.save(user)).thenReturn(null);

        Userx result = userxService.saveUser(user);

        assertNull(result);
        verify(userxRepository, times(1)).save(user);
    }

    @Test
    void testDeleteUser_Success() {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));
        doNothing().when(userxRepository).delete(user);

        userxService.deleteUser(user);

        verify(userxRepository, times(1)).delete(user);
    }

    @Test
    void testDeleteUser_Failure() {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));
        doThrow(new RuntimeException("Deletion failed")).when(userxRepository).delete(user);

        assertThrows(RuntimeException.class, () -> userxService.deleteUser(user));

        verify(userxRepository, times(1)).findById(1L);
        verify(userxRepository, times(1)).delete(user);
    }

    @Test
    void testIsEmployeeAvailable_Success() throws UserDoesNotExistException {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));

        boolean result = userxService.isEmployeeAvailable(1L, LocalDateTime.now(), LocalDateTime.now().plusHours(4));

        assertTrue(result);
        verify(userxRepository, times(1)).findById(1L);
    }

    @Test
    void testIsEmployeeAvailable_UserDoesNotExist() {
        when(userxRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(UserDoesNotExistException.class, () ->
                userxService.isEmployeeAvailable(1L, LocalDateTime.now(), LocalDateTime.now().plusHours(4)));

        verify(userxRepository, times(1)).findById(1L);
    }

    @Test
    void testAddOccupiedToUser_Success() throws UserDoesNotExistException {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userxRepository.save(user)).thenReturn(user);

        boolean result = userxService.addOccupiedToUser(1L, "2025-01-01");

        assertTrue(result);
        verify(userxRepository, times(1)).findById(1L);
        verify(userxRepository, times(1)).save(user);
    }

    @Test
    void testAddOccupiedToUser_UserDoesNotExist() {
        when(userxRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(UserDoesNotExistException.class, () -> userxService.addOccupiedToUser(1L, "2025-01-01"));

        verify(userxRepository, times(1)).findById(1L);
    }

    @Test
    void testRemoveOccupiedByUserId_Success() throws UserDoesNotExistException {
        Userx user = new Userx();
        user.setId(1L);
        when(userxRepository.findById(1L)).thenReturn(Optional.of(user));
        when(userxRepository.save(user)).thenReturn(user);

        boolean result = userxService.removeOccupiedByUserId(1L, "2025-01-01");

        assertTrue(result);
        verify(userxRepository, times(1)).findById(1L);
        verify(userxRepository, times(1)).save(user);
    }

    @Test
    void testRemoveOccupiedByUserId_UserDoesNotExist() {
        when(userxRepository.findById(1L)).thenReturn(Optional.empty());

        assertThrows(UserDoesNotExistException.class, () -> userxService.removeOccupiedByUserId(1L, "2025-01-01"));

        verify(userxRepository, times(1)).findById(1L);
    }
}
