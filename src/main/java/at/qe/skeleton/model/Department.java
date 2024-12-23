package at.qe.skeleton.model;

import jakarta.persistence.*;
import org.springframework.data.domain.Persistable;

import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;

@Entity
public class Department implements Persistable<Long>, Serializable, Comparable<Department> {
    @Id
    @GeneratedValue
    private Long id;

    @Column(unique = true, nullable = false, length = 100)
    private String name;

    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL)
    private List<ShiftPlan> shiftPlans = new ArrayList<>();

    @OneToMany(mappedBy = "department", cascade = CascadeType.ALL)
    private List<Userx> employees = new ArrayList<>();

    @Override
    public int compareTo(Department o) {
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

    public void setId(Long id) {
        this.id = id;
    }
}
