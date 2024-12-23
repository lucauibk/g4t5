package at.qe.skeleton.model;

import jakarta.persistence.*;
import org.springframework.data.domain.Persistable;

import java.io.Serializable;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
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
    public int compareTo(ShiftPlan o) {
        return this.id.compareTo(o.getId());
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
