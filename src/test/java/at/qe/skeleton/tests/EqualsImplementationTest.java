package at.qe.skeleton.tests;

import at.qe.skeleton.model.*;
import nl.jqno.equalsverifier.EqualsVerifier;
import nl.jqno.equalsverifier.Warning;
import org.junit.jupiter.api.Test;

import java.util.ArrayList;
import java.util.List;

/**
 * Tests to ensure that each entity's implementation of equals conforms to the
 * contract. See {@linkplain http://www.jqno.nl/equalsverifier/} for more
 * information.
 *
 * This class is part of the skeleton project provided for students of the
 * courses "Software Architecture" and "Software Engineering" offered by the
 * University of Innsbruck.
 */
public class EqualsImplementationTest {

    @Test
    public void testUserEqualsContract() {
        Userx user1 = new Userx();
        user1.setId(1L);
        Userx user2 = new Userx();
        user2.setId(2L);

        Department dep1 = new Department();
        dep1.setId(1L);
        Department dep2 = new Department();
        dep1.setId(2L);

        Shift shift = new Shift();
        shift.setId(1L);
        Shift shift2 = new Shift();
        shift.setId(2L);

        List<Shift> shiftList = new ArrayList<>();
        List<Shift> shiftList2 = new ArrayList<>();
        shiftList.add(shift);
        shiftList2.add(shift2);

        ShiftPlan plan = new ShiftPlan();
        plan.setId(1L);
        ShiftPlan plan2 = new ShiftPlan();
        plan2.setId(2L);

        EqualsVerifier.forClass(Userx.class)
                .withPrefabValues(Userx.class, user1, user2)
                .withPrefabValues(Department.class, dep1, dep2)
                .withPrefabValues(List.class, shiftList, shiftList2)
                .withPrefabValues(ShiftPlan.class, plan, plan2)
                .withPrefabValues(Shift.class, shift, shift2)
                .suppress(Warning.STRICT_INHERITANCE, Warning.ALL_FIELDS_SHOULD_BE_USED).verify();
    }

    @Test
    public void testUserRoleEqualsContract() {
        EqualsVerifier.forClass(UserxRole.class).verify();
    }

}