package at.qe.skeleton.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;
import org.springframework.data.domain.Persistable;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Shift implements Persistable<Long>, Serializable, Comparable<Shift> {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private int employeesNeeded = 1;

    @ManyToOne(optional = false, cascade = CascadeType.MERGE)
    private ShiftPlan shiftPlan;

    @ManyToMany(cascade = CascadeType.ALL)
    @JoinTable(name = "shift_userx", joinColumns = @JoinColumn(name = "shift_id"), inverseJoinColumns = @JoinColumn(name = "userx_id"))
    @JsonManagedReference
    @JsonIgnore
    private List<Userx> users = new ArrayList<>();


    private LocalDateTime startDate;


    private LocalDateTime endDate;

    public boolean validate() {
        if (startDate == null || endDate == null || startDate.isAfter(endDate))
            return false;
        for (Userx user : users) {
            if (user.getOccupiedList().contains(startDate.toLocalDate()) || user.getOccupiedList().contains(endDate.toLocalDate()))
                return false;
        }
        return true;
    }

    @Override
    public int compareTo(Shift o) {
        return this.id.compareTo(o.getId());
    }

    public List<Userx> getUsers() {
        return users;
    }

    public void setUsers(List<Userx> users) {
        this.users = users;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public ShiftPlan getShiftPlan() {
        return shiftPlan;
    }

    public void setShiftPlan(ShiftPlan shiftPlan) {
        this.shiftPlan = shiftPlan;
    }

    public LocalDateTime getEndDate() {
        return endDate;
    }

    public LocalDateTime getStartDate() {
        return startDate;
    }

    public void setEndDate(LocalDateTime endDate) {
        this.endDate = endDate;
    }

    public void setStartDate(LocalDateTime startDate) {
        this.startDate = startDate;
    }

    public int getEmployeesNeeded() {
        return employeesNeeded;
    }

    public void setEmployeesNeeded(int employeesNeeded) {
        this.employeesNeeded = employeesNeeded;
    }

    @Override
    public Long getId() {
        return id;
    }

    @Override
    public boolean isNew() {
        return (null == id);
    }
}
