-------------------------------------------------------------------------------
-- 1) Beispiel: 4 Departments erstellen
-------------------------------------------------------------------------------
-- Falls du schon Departments hast, passe die Inserts hier an oder überspringe sie
-- Annahme: DEPARTMENT hat Spalten: ID (PK, Auto-Inkrement), MANAGER_ID, NAME
--         Wir setzen MANAGER_ID vorerst auf NULL und aktualisieren es später.
-------------------------------------------------------------------------------
INSERT INTO DEPARTMENT (MANAGER_ID, NAME)
VALUES
    (NULL, 'HR'),
    (NULL, 'IT'),
    (NULL, 'Buchhaltung'),
    (NULL, 'Marketing');


-------------------------------------------------------------------------------
-- 2) Not-Null-Constraint auf CREATE_USER_ID temporär entfernen,
--    damit wir Insert durchführen können, bevor der Admin existiert
-------------------------------------------------------------------------------
ALTER TABLE USERX
    ALTER COLUMN CREATE_USER_ID DROP NOT NULL;


-------------------------------------------------------------------------------
-- 3) Zehn User anlegen
--    1 Admin, 3 Manager, 6 normale Mitarbeiter
--    Jeder bekommt ein Beispiel-Passwort (bereits gehasht)
--
--    Spalten in USERX (Annahme):
--      ID (PK, Auto-Increment), ENABLED, FIRST_NAME, LAST_NAME, PASSWORD,
--      USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID, ...
-------------------------------------------------------------------------------
-- Passwort-Hash (Beispiel):
--   $2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK
--   Das kann natürlich bei dir anders aussehen,
--   wenn du selbst Passwörter verschlüsselst.

-- Wir nehmen an, die Reihenfolge der Auto-Inkrement-IDs ist 1..10 entsprechend
-- der Insert-Reihenfolge. Das hilft uns später für die MANAGER_ID-Zuordnung.

INSERT INTO USERX
(ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID)
VALUES
    -- User #1: Admin
    (TRUE, 'Peter', 'Admin',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'admin',
     NULL,                 -- CREATE_USER_ID wird später gesetzt
     '2024-01-01 00:00:00',
     1                     -- Department HR
    ),

    -- User #2: Manager 1
    (TRUE, 'Anna', 'Bauer',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'manager1',
     NULL,
     '2024-01-01 00:00:00',
     1                     -- Department HR
    ),

    -- User #3: Manager 2
    (TRUE, 'Dieter', 'Schmitz',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'manager2',
     NULL,
     '2024-01-01 00:00:00',
     2                     -- Department IT
    ),

    -- User #4: Manager 3
    (TRUE, 'Julia', 'Meier',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'manager3',
     NULL,
     '2024-01-01 00:00:00',
     3                     -- Department Buchhaltung
    ),

    -- User #5: normaler Mitarbeiter
    (TRUE, 'Max', 'Mustermann',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user1',
     NULL,
     '2024-01-01 00:00:00',
     3                     -- Department Buchhaltung
    ),

    -- User #6
    (TRUE, 'Lisa', 'Schneider',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user2',
     NULL,
     '2024-01-01 00:00:00',
     4                     -- Department Marketing
    ),

    -- User #7
    (TRUE, 'Thomas', 'Müller',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user3',
     NULL,
     '2024-01-01 00:00:00',
     4                     -- Department Marketing
    ),

    -- User #8
    (TRUE, 'Sarah', 'Becker',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user4',
     NULL,
     '2024-01-01 00:00:00',
     2                     -- Department IT
    ),

    -- User #9
    (TRUE, 'Daniel', 'Fischer',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user5',
     NULL,
     '2024-01-01 00:00:00',
     1                     -- Department HR
    ),

    -- User #10
    (TRUE, 'Laura', 'Hoffmann',
     '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK',
     'user6',
     NULL,
     '2024-01-01 00:00:00',
     3                     -- Department Buchhaltung
    )
;


-------------------------------------------------------------------------------
-- 4) Rollen zuweisen
--    Tabelle: USERX_USERX_ROLE (USERX_ID, ROLES)
--    Wir gehen davon aus, dass:
--      ID=1: admin     -> ADMIN + EMPLOYEE
--      ID=2: manager1  -> MANAGER + EMPLOYEE
--      ID=3: manager2  -> MANAGER + EMPLOYEE
--      ID=4: manager3  -> MANAGER + EMPLOYEE
--      ID=5..10: userX -> EMPLOYEE
-------------------------------------------------------------------------------
INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES) VALUES
                                                   -- Admin
                                                   (1, 'ADMIN'),
                                                   (1, 'EMPLOYEE'),

                                                   -- Manager 1
                                                   (2, 'MANAGER'),
                                                   (2, 'EMPLOYEE'),

                                                   -- Manager 2
                                                   (3, 'MANAGER'),
                                                   (3, 'EMPLOYEE'),

                                                   -- Manager 3
                                                   (4, 'MANAGER'),
                                                   (4, 'EMPLOYEE'),

                                                   -- Restliche Mitarbeiter
                                                   (5, 'EMPLOYEE'),
                                                   (6, 'EMPLOYEE'),
                                                   (7, 'EMPLOYEE'),
                                                   (8, 'EMPLOYEE'),
                                                   (9, 'EMPLOYEE'),
                                                   (10, 'EMPLOYEE')
;


-------------------------------------------------------------------------------
-- 5) CREATE_USER_ID nachträglich updaten
--    Wir setzen CREATE_USER_ID auf den admin-User (#1),
--    außer bei admin selbst (da kann man sich entscheiden).
-------------------------------------------------------------------------------
UPDATE USERX
SET CREATE_USER_ID = 1
WHERE ID = 1;  -- Admin "gehört" sich quasi selbst

UPDATE USERX
SET CREATE_USER_ID = 1
WHERE ID IN (2,3,4,5,6,7,8,9,10);


-------------------------------------------------------------------------------
-- 6) Not-Null-Constraint auf CREATE_USER_ID wieder setzen
-------------------------------------------------------------------------------
ALTER TABLE USERX
    ALTER COLUMN CREATE_USER_ID SET NOT NULL;


-------------------------------------------------------------------------------
-- 7) Die Departments haben jetzt Manager_ID = NULL.
--    Wir können sie nachträglich updaten, wenn wir wollen,
--    z.B.:
--       HR          -> Manager1 (ID = 2)
--       IT          -> Manager2 (ID = 3)
--       Buchhaltung -> Manager3 (ID = 4)
--       Marketing   -> Manager1 oder keiner -> Hier nur Beispiel
-------------------------------------------------------------------------------
UPDATE DEPARTMENT SET MANAGER_ID = 2 WHERE NAME = 'HR';
UPDATE DEPARTMENT SET MANAGER_ID = 3 WHERE NAME = 'IT';
UPDATE DEPARTMENT SET MANAGER_ID = 4 WHERE NAME = 'Buchhaltung';
UPDATE DEPARTMENT SET MANAGER_ID = 2 WHERE NAME = 'Marketing';  -- Beispiel


-------------------------------------------------------------------------------
-- 8) Absences für alle 10 Nutzer, 3x pro Nutzer
--    Zeitraum: Zwischen 30.12.2024 und 10.01.2025
--    z.B.:
--      1) 30.12.2024 08:00 - 30.12.2024 12:00
--      2) 02.01.2025 08:00 - 02.01.2025 12:00
--      3) 05.01.2025 08:00 - 05.01.2025 12:00
--
--    Tabelle: Absence (ID PK?, user_id, start_date_time, end_date_time, recurring?)
-------------------------------------------------------------------------------
INSERT INTO Absence (user_id, start_date_time, end_date_time, recurring)
VALUES
    -- Für User 1..10 je 3 Abwesenheiten:
    (1, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (1, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (1, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (2, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (2, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (2, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (3, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (3, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (3, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (4, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (4, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (4, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (5, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (5, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (5, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (6, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (6, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (6, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (7, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (7, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (7, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (8, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (8, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (8, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (9, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (9, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (9, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE),

    (10, '2024-12-30 08:00:00', '2024-12-30 12:00:00', FALSE),
    (10, '2025-01-02 08:00:00', '2025-01-02 12:00:00', FALSE),
    (10, '2025-01-05 08:00:00', '2025-01-05 12:00:00', FALSE)
;


-------------------------------------------------------------------------------
-- 9) Shift-Pläne erzeugen
--    Für jede der 4 Abteilungen jeweils 2 Shift-Pläne in KW 30.12.2024 - 05.01.2025:
--       a) IN_DRAFT (keine Shifts)
--       b) PUBLISHED (7 Tage, pro Tag 3 Schichten zu unterschiedlichen Zeiten)
--
--    Angenommen:
--      - SHIFT_PLAN hat: ID, DEPARTMENT_ID, WEEK_START_DATE (o.ä.)
--      - SHIFT_PLAN_STATUS in extra Tabelle (z.B. SHIFT_PLAN_SHIFT_PLAN_STATUS)?
--        oder Du hast evtl. ein Feld SHIFT_PLAN.STATUS direkt.
--
--    Wir zeigen hier ein mögliches Vorgehen:
-------------------------------------------------------------------------------
-- a) SHIFT_PLAN anlegen
INSERT INTO SHIFT_PLAN (DEPARTMENT_ID, WEEK_START_DATE) VALUES
                                                            -- HR
                                                            (1, '2024-12-30'),  -- ID -> z.B. 1
                                                            (1, '2024-12-30'),  -- ID -> z.B. 2

                                                            -- IT
                                                            (2, '2024-12-30'),  -- ID -> z.B. 3
                                                            (2, '2024-12-30'),  -- ID -> z.B. 4

                                                            -- Buchhaltung
                                                            (3, '2024-12-30'),  -- ID -> z.B. 5
                                                            (3, '2024-12-30'),  -- ID -> z.B. 6

                                                            -- Marketing
                                                            (4, '2024-12-30'),  -- ID -> z.B. 7
                                                            (4, '2024-12-30');  -- ID -> z.B. 8


-- b) SHIFT_PLAN_STATUS setzen (IN_DRAFT und PUBLISHED)
--    Hier gehen wir davon aus, dass die IDs der SHIFT_PLANs
--    in genau der Reihenfolge 1..8 vergeben wurden.
INSERT INTO SHIFT_PLAN_SHIFT_PLAN_STATUS (SHIFT_PLAN_ID, STATUS) VALUES
                                                                     (1, 'IN_DRAFT'),
                                                                     (2, 'PUBLISHED'),
                                                                     (3, 'IN_DRAFT'),
                                                                     (4, 'PUBLISHED'),
                                                                     (5, 'IN_DRAFT'),
                                                                     (6, 'PUBLISHED'),
                                                                     (7, 'IN_DRAFT'),
                                                                     (8, 'PUBLISHED');


-------------------------------------------------------------------------------
-- 10) Schichten für die 4 PUBLISHED-Shiftpläne:
--     Wir definieren 7 Tage (Mo 30.12.2024 bis So 05.01.2025),
--     pro Tag 3 Schichten:
--       1) 06:00 - 14:00
--       2) 14:00 - 22:00
--       3) 22:00 - 06:00 (am Folgetag)
-------------------------------------------------------------------------------
-- Hilfstabelle mit Datum + Schichtzeiten anlegen (oder direkt ausprogrammieren):
-- Hier schreiben wir es direkt "von Hand" für Verständnis.
--
-- SHIFT (ID PK?, SHIFT_PLAN_ID, START_DATE, END_DATE, EMPLOYEES_NEEDED? ...)
-------------------------------------------------------------------------------
INSERT INTO SHIFT (SHIFT_PLAN_ID, START_DATE, END_DATE, EMPLOYEES_NEEDED)
VALUES
    ----------------------------------------------------------------
    -- SHIFT_PLAN_ID = 2 (HR, PUBLISHED)
    ----------------------------------------------------------------
    -- Tag 1: 30.12.2024
    (2, '2024-12-30 06:00:00', '2024-12-30 14:00:00', 3),
    (2, '2024-12-30 14:00:00', '2024-12-30 22:00:00', 3),

    -- Tag 2: 31.12.2024
    (2, '2024-12-31 06:00:00', '2024-12-31 14:00:00', 3),
    (2, '2024-12-31 14:00:00', '2024-12-31 22:00:00', 3),

    -- Tag 3: 01.01.2025
    (2, '2025-01-01 06:00:00', '2025-01-01 14:00:00', 3),
    (2, '2025-01-01 14:00:00', '2025-01-01 22:00:00', 3),

    -- Tag 4: 02.01.2025
    (2, '2025-01-02 06:00:00', '2025-01-02 14:00:00', 3),
    (2, '2025-01-02 14:00:00', '2025-01-02 22:00:00', 3),

    -- Tag 5: 03.01.2025
    (2, '2025-01-03 06:00:00', '2025-01-03 14:00:00', 3),
    (2, '2025-01-03 14:00:00', '2025-01-03 22:00:00', 3),

    -- Tag 6: 04.01.2025
    (2, '2025-01-04 06:00:00', '2025-01-04 14:00:00', 3),
    (2, '2025-01-04 14:00:00', '2025-01-04 22:00:00', 3),

    -- Tag 7: 05.01.2025
    (2, '2025-01-05 06:00:00', '2025-01-05 14:00:00', 3),
    (2, '2025-01-05 14:00:00', '2025-01-05 22:00:00', 3),


    ----------------------------------------------------------------
    -- SHIFT_PLAN_ID = 4 (IT, PUBLISHED)
    ----------------------------------------------------------------
    -- Gleiche Schichten, nur SHIFT_PLAN_ID = 4
    (4, '2024-12-30 06:00:00', '2024-12-30 14:00:00', 3),
    (4, '2024-12-30 14:00:00', '2024-12-30 22:00:00', 3),
    (4, '2024-12-30 22:00:00', '2024-12-31 06:00:00', 3),
    (4, '2024-12-31 06:00:00', '2024-12-31 14:00:00', 3),
    (4, '2024-12-31 14:00:00', '2024-12-31 22:00:00', 3),
    (4, '2024-12-31 22:00:00', '2025-01-01 06:00:00', 3),
    (4, '2025-01-01 06:00:00', '2025-01-01 14:00:00', 3),
    (4, '2025-01-01 14:00:00', '2025-01-01 22:00:00', 3),
    (4, '2025-01-01 22:00:00', '2025-01-02 06:00:00', 3),
    (4, '2025-01-02 06:00:00', '2025-01-02 14:00:00', 3),
    (4, '2025-01-02 14:00:00', '2025-01-02 22:00:00', 3),
    (4, '2025-01-02 22:00:00', '2025-01-03 06:00:00', 3),
    (4, '2025-01-03 06:00:00', '2025-01-03 14:00:00', 3),
    (4, '2025-01-03 14:00:00', '2025-01-03 22:00:00', 3),
    (4, '2025-01-03 22:00:00', '2025-01-04 06:00:00', 3),
    (4, '2025-01-04 06:00:00', '2025-01-04 14:00:00', 3),
    (4, '2025-01-04 14:00:00', '2025-01-04 22:00:00', 3),
    (4, '2025-01-04 22:00:00', '2025-01-05 06:00:00', 3),
    (4, '2025-01-05 06:00:00', '2025-01-05 14:00:00', 3),
    (4, '2025-01-05 14:00:00', '2025-01-05 22:00:00', 3),
    (4, '2025-01-05 22:00:00', '2025-01-06 06:00:00', 3),

    ----------------------------------------------------------------
    -- SHIFT_PLAN_ID = 6 (Buchhaltung, PUBLISHED)
    ----------------------------------------------------------------
    (6, '2024-12-30 06:00:00', '2024-12-30 14:00:00', 3),
    (6, '2024-12-30 14:00:00', '2024-12-30 22:00:00', 3),
    (6, '2024-12-30 22:00:00', '2024-12-31 06:00:00', 3),
    (6, '2024-12-31 06:00:00', '2024-12-31 14:00:00', 3),
    (6, '2024-12-31 14:00:00', '2024-12-31 22:00:00', 3),
    (6, '2024-12-31 22:00:00', '2025-01-01 06:00:00', 3),
    (6, '2025-01-01 06:00:00', '2025-01-01 14:00:00', 3),
    (6, '2025-01-01 14:00:00', '2025-01-01 22:00:00', 3),
    (6, '2025-01-01 22:00:00', '2025-01-02 06:00:00', 3),
    (6, '2025-01-02 06:00:00', '2025-01-02 14:00:00', 3),
    (6, '2025-01-02 14:00:00', '2025-01-02 22:00:00', 3),
    (6, '2025-01-02 22:00:00', '2025-01-03 06:00:00', 3),
    (6, '2025-01-03 06:00:00', '2025-01-03 14:00:00', 3),
    (6, '2025-01-03 14:00:00', '2025-01-03 22:00:00', 3),
    (6, '2025-01-03 22:00:00', '2025-01-04 06:00:00', 3),
    (6, '2025-01-04 06:00:00', '2025-01-04 14:00:00', 3),
    (6, '2025-01-04 14:00:00', '2025-01-04 22:00:00', 3),
    (6, '2025-01-04 22:00:00', '2025-01-05 06:00:00', 3),
    (6, '2025-01-05 06:00:00', '2025-01-05 14:00:00', 3),
    (6, '2025-01-05 14:00:00', '2025-01-05 22:00:00', 3),
    (6, '2025-01-05 22:00:00', '2025-01-06 06:00:00', 3),

    ----------------------------------------------------------------
    -- SHIFT_PLAN_ID = 8 (Marketing, PUBLISHED)
    ----------------------------------------------------------------
    (8, '2024-12-30 06:00:00', '2024-12-30 14:00:00', 3),
    (8, '2024-12-30 14:00:00', '2024-12-30 22:00:00', 3),
    (8, '2024-12-30 22:00:00', '2024-12-31 06:00:00', 3),
    (8, '2024-12-31 06:00:00', '2024-12-31 14:00:00', 3),
    (8, '2024-12-31 14:00:00', '2024-12-31 22:00:00', 3),
    (8, '2024-12-31 22:00:00', '2025-01-01 06:00:00', 3),
    (8, '2025-01-01 06:00:00', '2025-01-01 14:00:00', 3),
    (8, '2025-01-01 14:00:00', '2025-01-01 22:00:00', 3),
    (8, '2025-01-01 22:00:00', '2025-01-02 06:00:00', 3),
    (8, '2025-01-02 06:00:00', '2025-01-02 14:00:00', 3),
    (8, '2025-01-02 14:00:00', '2025-01-02 22:00:00', 3),
    (8, '2025-01-02 22:00:00', '2025-01-03 06:00:00', 3),
    (8, '2025-01-03 06:00:00', '2025-01-03 14:00:00', 3),
    (8, '2025-01-03 14:00:00', '2025-01-03 22:00:00', 3),
    (8, '2025-01-03 22:00:00', '2025-01-04 06:00:00', 3),
    (8, '2025-01-04 06:00:00', '2025-01-04 14:00:00', 3),
    (8, '2025-01-04 14:00:00', '2025-01-04 22:00:00', 3),
    (8, '2025-01-04 22:00:00', '2025-01-05 06:00:00', 3),
    (8, '2025-01-05 06:00:00', '2025-01-05 14:00:00', 3),
    (8, '2025-01-05 14:00:00', '2025-01-05 22:00:00', 3),
    (8, '2025-01-05 22:00:00', '2025-01-06 06:00:00', 3)
;
-------------------------------------------------------------------------------
-- 11) Assign employees to shifts
-------------------------------------------------------------------------------
INSERT INTO SHIFT_USERX (SHIFT_ID, USERX_ID)
VALUES
    (1,1),
    (1,2),
    (1,3),
    (2,4),
    (2,5),
    (2,6),
    (3,1),
    (3,2),
    (3,3),
    (4,4),
    (4,5),
    (4,6),
    (5,1),
    (5,2),
    (5,3),
    (6,4),
    (6,5),
    (6,6),
    (7,1),
    (7,2),
    (7,3),
    (8,4),
    (8,5),
    (8,6),
    (9,1),
    (9,2),
    (9,3),
    (10,4),
    (10,5),
    (10,6),
    (11,1),
    (11,2),
    (11,3),
    (12,4),
    (12,5),
    (12,6),
    (13,1),
    (13,2),
    (13,3),
    (14,4),
    (14,5),
    (14,6);
-------------------------------------------------------------------------------
-- 12) Mark employees as occupied
-------------------------------------------------------------------------------
INSERT INTO USERX_OCCUPIED_LIST ( OCCUPIED_LIST,USERX_ID) VALUES
                                                             -- SHIFT 1: start=2024-12-30
    ('2024-12-30',1), ('2024-12-30',2), ('2024-12-30',3),
    ('2024-12-30',4), ('2024-12-30',5), ('2024-12-30',6),
                                                             -- SHIFT 2: start=2024-12-31
   ('2024-12-31', 1), ('2024-12-31', 2), ('2024-12-31', 3),
    ('2024-12-31', 4), ('2024-12-31', 5), ('2024-12-31', 6),
    -- SHIFT 3: start=2025-01-01
    ('2025-01-01', 1), ('2025-01-01', 2), ('2025-01-01', 3),
    -- SHIFT 4: start=2025-01-01
    ('2025-01-01', 4), ('2025-01-01', 5), ('2025-01-01', 6),
    -- SHIFT 5: start=2025-01-02
    ('2025-01-02', 1), ('2025-01-02', 2), ('2025-01-02', 3),
    ('2025-01-02', 4), ('2025-01-02', 5), ('2025-01-02', 6),
    -- SHIFT 6: start=2025-01-03
    ('2025-01-03', 1), ('2025-01-03', 2), ('2025-01-03', 3),
    ('2025-01-03', 4), ('2025-01-03', 5), ('2025-01-03', 6),
    -- SHIFT 7: start=2025-01-04
    ('2025-01-04', 1), ('2025-01-04', 2), ('2025-01-04', 3),
    ('2025-01-04', 4), ('2025-01-04', 5), ('2025-01-04', 6),
    -- SHIFT 8: start=2025-01-05
    ('2025-01-05', 1), ('2025-01-05', 2), ('2025-01-05', 3),
    ('2025-01-05', 4), ('2025-01-05', 5), ('2025-01-05', 6);
-- Fertig!
-------------------------------------------------------------------------------

-- An dieser Stelle hast du:
-- - 10 User (1 Admin, 3 Manager, 6 normale Mitarbeiter)
-- - 4 Departments
-- - Für jede Abteilung 2 Shift-Pläne in der Woche ab 30.12.2024
--   (1x IN_DRAFT ohne Shifts, 1x PUBLISHED mit 7x3=21 Shifts)
-- - Jeder User hat 3 Abwesenheiten vom 30.12.2024 bis 10.01.2025
