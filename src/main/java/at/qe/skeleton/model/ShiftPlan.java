package at.qe.skeleton.model;

import jakarta.persistence.*;
import org.springframework.data.domain.Persistable;

import java.io.Serializable;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Objects;
import java.util.Set;

@Entity
public class ShiftPlan implements Persistable<Long>, Serializable, Comparable<ShiftPlan>{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    private Department department;

    @ElementCollection(targetClass = ShiftPlanStatus.class, fetch = FetchType.EAGER)
    @CollectionTable(name = "ShiftPlan_ShiftPlanStatus")
    @Enumerated(EnumType.STRING)
    private Set<ShiftPlanStatus> status;

    @OneToMany(mappedBy = "shiftPlan", cascade = CascadeType.ALL)
    private List<Shift> shifts = new ArrayList<>();

    private LocalDate weekStartDate;

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (o == null || getClass() != o.getClass()) return false;
        ShiftPlan shiftPlan = (ShiftPlan) o;
        return Objects.equals(id, shiftPlan.id) && Objects.equals(department, shiftPlan.department) && Objects.equals(status, shiftPlan.status) && Objects.equals(shifts, shiftPlan.shifts) && Objects.equals(weekStartDate, shiftPlan.weekStartDate);
    }

    @Override
    public int hashCode() {
        return Objects.hash(id, department, status, shifts, weekStartDate);
    }

    @Override
    public int compareTo(ShiftPlan o) {
        return this.id.compareTo(o.getId());
    }

    @Override
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    @Override
    public boolean isNew() {
        return (null == id);
    }
}
