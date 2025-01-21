package at.qe.skeleton.services;

import at.qe.skeleton.exceptions.RoleDoesNotExistException;
import at.qe.skeleton.exceptions.UserDoesNotExistException;
import at.qe.skeleton.exceptions.UsernameDuplicateException;
import at.qe.skeleton.model.Shift;
import at.qe.skeleton.model.Userx;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.*;

import at.qe.skeleton.model.UserxRole;
import org.apache.catalina.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Scope;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import at.qe.skeleton.repositories.UserxRepository;

import java.util.stream.Collectors;

/**
 * Service for accessing and manipulating user data.
 *
 * This class is part of the skeleton project provided for students of the
 * course "Software Architecture" offered by Innsbruck University.
 */
@Component
@Scope("application")
public class UserxService {
 
    private final UserxRepository userRepository;

    @Autowired
    public UserxService(UserxRepository userRepository) {
        this.userRepository = userRepository;
    }
    
    /**
     * Returns a collection of all users.
     *
     * @return the userx collection
     */
    @PreAuthorize("hasAuthority('MANAGER') or hasAuthority('ADMIN')")
    public Collection<Userx> getAllUsers() {
        return userRepository.findAll();
    }

    public boolean hasUser(Long id) {
        return userRepository.existsById(id);
    }

    /**
     * Loads a single user identified by its id.
     *
     * @param id the id to search for
     * @return the user with the id
     */
    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public Optional<Userx> loadUser(Long id) {
        return userRepository.findById(id);
    }
    
    /**
     * Saves the user. This method will also set {@link Userx#createDate} for new
     * entities or {@link Userx#updateDate} for updated entities. The user
     * requesting this operation will also be stored as {@link Userx#createDate}
     * or {@link Userx#updateUser} respectively.
     *
     * @param user the user to save
     * @return the updated user
     */
    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public Userx saveUser(Userx user) {
        if (user.isNew()) {
            if (userRepository.existsByUsername(user.getUsername())) {
                throw new UsernameDuplicateException("Username " + user.getUsername() + " not available");
            }
            user.setCreateUser(getAuthenticatedUser());
        } else {
            user.setUpdateUser(getAuthenticatedUser());
        }
        return userRepository.save(user);
    }

    /**
     * Deletes the user.
     *
     * @param user the user to delete
     */
    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public void deleteUser(Userx user) {
        // :TODO: write some audit log stating who and when this user was permanently deleted.
        Optional<Userx> userOpt = userRepository.findById(user.getId());
        userOpt.ifPresent(userRepository::delete);
    }

    /**
     * Returns the currently authenticated user.
     *
     * @return the authenticated user or null
     */
    public Userx getAuthenticatedUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        return userRepository.findFirstByUsername(auth.getName()).orElse(null);
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public List<Userx> getAvailableEmployees(LocalDateTime startDateTime, LocalDateTime endDateTime) {
        List<Userx> allUsers = userRepository.findAll();
        return allUsers.stream()
                .filter(user -> isUserAvailableForPeriod(user, startDateTime, endDateTime))
                .collect(Collectors.toList());
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public boolean isEmployeeAvailable(Long userId, LocalDateTime startDateTime, LocalDateTime endDateTime) throws UserDoesNotExistException {
        Optional<Userx> userOpt = userRepository.findById(userId);
        return userOpt.map(user -> isUserAvailableForPeriod(user, startDateTime, endDateTime)).orElseThrow(() -> new UserDoesNotExistException(userId));
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public boolean addOccupiedToUser(Long userId, String occupiedDate) throws UserDoesNotExistException {
        Optional<Userx> userOpt = userRepository.findById(userId);
        return userOpt.map(user -> {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            user.getOccupiedList().add(LocalDate.parse(occupiedDate, formatter));
            userRepository.save(user);
            return true;
        }).orElseThrow(() -> new UserDoesNotExistException(userId));
    }

    public boolean removeOccupiedByUserId(Long userId, String occupiedDate) throws UserDoesNotExistException {
        Optional<Userx> userOpt = userRepository.findById(userId);
        return userOpt.map(user -> {
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
            user.getOccupiedList().remove(LocalDate.parse(occupiedDate, formatter));
            userRepository.save(user);
            return true;
        }).orElseThrow(() -> new UserDoesNotExistException(userId));
    }

    private boolean isUserAvailableForPeriod(Userx user, LocalDateTime startDateTime, LocalDateTime endDateTime) {
        for (Shift shift : user.getShifts()) {
            if (shift.getStartDate().isBefore(endDateTime) && shift.getEndDate().isAfter(startDateTime)) {
                return false;
            }
        }
        return true;
    }

    private List<Userx> findAllByRoles(String stringRole) throws RoleDoesNotExistException {
        if(stringRole.equals("MANAGER") || stringRole.equals("EMPLOYEE") || stringRole.equals("ADMIN")){
            Iterator<Userx> iterator = userRepository.findAll().iterator();
            List<Userx> users = new ArrayList<>();
            UserxRole role = UserxRole.valueOf(stringRole);
            while(iterator.hasNext()){
                Userx user = iterator.next();
                if(user.getRoles().contains(role)){
                    users.add(user);
                }
            }
            return users;
        } else {
            throw new RoleDoesNotExistException(stringRole);
        }
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public List<Userx> getManagers() throws RoleDoesNotExistException {
        return findAllByRoles("MANAGER");
    }

    @PreAuthorize("hasAuthority('ADMIN') or hasAuthority('MANAGER')")
    public List<Userx> getEmployees() throws RoleDoesNotExistException {
        return findAllByRoles("EMPLOYEE");
    }
}
