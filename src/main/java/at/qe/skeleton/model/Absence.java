package at.qe.skeleton.model;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;
import org.springframework.data.domain.Persistable;

import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
public class Absence implements Persistable<Long>, Serializable, Comparable<Absence>  {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id")
    private Userx user;

    private LocalDateTime startDateTime;
    private LocalDateTime endDateTime;

    private boolean recurring; // true if the absence is recurring

    @Override
    public int compareTo(Absence o) {
        return this.id.compareTo(o.getId());
    }

    @Override
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public void setUser(Userx user) {
        this.user = user;
    }

    public void setStartDateTime(LocalDateTime startDateTime) {
        this.startDateTime = startDateTime;
    }

    public void setEndDateTime(LocalDateTime endDateTime) {
        this.endDateTime = endDateTime;
    }

    public void setRecurring(boolean recurring) {
        this.recurring = recurring;
    }

    public Userx getUser() {
        return user;
    }

    public LocalDateTime getStartDateTime() {
        return startDateTime;
    }

    public LocalDateTime getEndDateTime() {
        return endDateTime;
    }

    public boolean isRecurring() {
        return recurring;
    }

    @Override
    public boolean isNew() {
        return (null == id);
    }
}
