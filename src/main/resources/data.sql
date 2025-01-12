-- Assuming you have a department already in the DEPARTMENT table
-- If not, insert a department for testing

-- Insert a test department into the DEPARTMENT table
INSERT INTO DEPARTMENT ( NAME) VALUES ('HR'),('IT'),('Buchhaltung'); -- Adjust according to your department setup

-- Drop the not null constraint (you can use ALTER TABLE depending on your database)
ALTER TABLE USERX ALTER COLUMN CREATE_USER_ID DROP NOT NULL;

-- Insert users into USERX table, now with a valid DEPARTMENT_ID
INSERT INTO USERX (ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID,OCCUPIED)
VALUES (TRUE, 'Admin', 'Istrator', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'admin', NULL, '2024-01-01 00:00:00', 1,true); -- DEPARTMENT_ID set to 1 (HR)

INSERT INTO USERX (ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID,OCCUPIED)
VALUES (TRUE, 'Susi', 'Kaufgern', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'user1', NULL, '2024-01-01 00:00:00', 1,false); -- DEPARTMENT_ID set to 1 (HR)

INSERT INTO USERX (ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID,OCCUPIED)
VALUES (TRUE, 'Max', 'Mustermann', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'user2', NULL, '2024-01-01 00:00:00', 1,true); -- DEPARTMENT_ID set to 1 (HR)

INSERT INTO USERX (ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID,OCCUPIED)
VALUES (TRUE, 'Elvis', 'The King', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'elvis', NULL, '2024-01-01 00:00:00', 1,false); -- DEPARTMENT_ID set to 1 (HR)

-- Insert roles into USERX_USERX_ROLE table by looking up the corresponding user ID
INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'admin'), 'ADMIN');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'admin'), 'EMPLOYEE');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'user1'), 'MANAGER');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'user1'), 'EMPLOYEE');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'user2'), 'EMPLOYEE');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'elvis'), 'ADMIN');

INSERT INTO USERX_USERX_ROLE (USERX_ID, ROLES)
VALUES ((SELECT ID FROM USERX WHERE USERNAME = 'elvis'), 'EMPLOYEE');

-- Update CREATE_USER_ID fields after the initial insert
UPDATE USERX SET CREATE_USER_ID = (SELECT ID FROM USERX WHERE USERNAME = 'admin') WHERE USERNAME = 'admin';
UPDATE USERX SET CREATE_USER_ID = (SELECT ID FROM USERX WHERE USERNAME = 'admin') WHERE USERNAME = 'user1';
UPDATE USERX SET CREATE_USER_ID = (SELECT ID FROM USERX WHERE USERNAME = 'admin') WHERE USERNAME = 'user2';
UPDATE USERX SET CREATE_USER_ID = (SELECT ID FROM USERX WHERE USERNAME = 'elvis') WHERE USERNAME = 'elvis';

-- Add the not null constraint back
ALTER TABLE USERX ALTER COLUMN CREATE_USER_ID SET NOT NULL;

INSERT INTO Absence (user_id, start_date_time, end_date_time, recurring)
VALUES
    -- Benutzer 1
    (1, '2025-01-01 08:00:00', '2025-01-01 16:00:00', FALSE),
    (1, '2025-01-03 09:00:00', '2025-01-03 15:00:00', TRUE),
    (1, '2025-01-05 10:00:00', '2025-01-05 14:00:00', FALSE),
    (1, '2025-01-07 11:00:00', '2025-01-07 17:00:00', TRUE),
    (1, '2025-01-10 08:00:00', '2025-01-10 12:00:00', FALSE),

    -- Benutzer 2
    (2, '2025-01-02 07:00:00', '2025-01-02 13:00:00', TRUE),
    (2, '2025-01-04 08:30:00', '2025-01-04 12:30:00', FALSE),
    (2, '2025-01-06 09:00:00', '2025-01-06 15:00:00', TRUE),
    (2, '2025-01-08 10:00:00', '2025-01-08 14:00:00', FALSE),
    (2, '2025-01-11 08:00:00', '2025-01-11 18:00:00', TRUE),

    -- Benutzer 3
    (3, '2025-01-03 09:00:00', '2025-01-03 17:00:00', FALSE),
    (3, '2025-01-06 10:00:00', '2025-01-06 14:00:00', TRUE),
    (3, '2025-01-09 07:30:00', '2025-01-09 15:30:00', FALSE),
    (3, '2025-01-12 08:00:00', '2025-01-12 16:00:00', TRUE),
    (3, '2025-01-15 09:30:00', '2025-01-15 12:30:00', FALSE),

    -- Benutzer 4
    (4, '2025-01-05 08:00:00', '2025-01-05 16:00:00', TRUE),
    (4, '2025-01-07 09:30:00', '2025-01-07 13:30:00', FALSE),
    (4, '2025-01-09 07:00:00', '2025-01-09 15:00:00', TRUE),
    (4, '2025-01-13 08:00:00', '2025-01-13 12:00:00', FALSE),
    (4, '2025-01-15 10:00:00', '2025-01-15 14:00:00', TRUE),


    (3, '2025-01-01 09:00:00', '2025-01-01 17:00:00', FALSE),
    (1, '2025-01-03 07:30:00', '2025-01-03 13:30:00', TRUE);


-- ShiftPläne erstellen (1. und 2. Januarwoche 2025 für jedes Department)
INSERT INTO Shift_Plan (department_id, week_start_date) VALUES
                                                                   (1, '2025-01-01'),
                                                                   (1, '2025-01-08'),
                                                                   (2, '2025-01-01'),
                                                                   (2, '2025-01-08'),
                                                                   (3, '2025-01-01'),
                                                                   (3, '2025-01-08');

INSERT INTO Shift_Plan_Shift_Plan_Status (shift_plan_id, status) values (1 ,'IN_DRAFT'),
                                                                       (2 ,'PUBLISHED'),
                                                                       (3, 'PUBLISHED'),
                                                                       (4,  'IN_DRAFT'),
                                                                       (5,  'PUBLISHED'),
                                                                       (6,  'PUBLISHED');


INSERT INTO Shift (id, shift_plan_id, start_date, end_date) VALUES
-- Shifts für ShiftPlan 1 (Human Resources, 1. Januarwoche)
(1, 1, '2025-01-01 08:00:00', '2025-01-01 16:00:00'),
(2, 1, '2025-01-02 08:00:00', '2025-01-02 16:00:00'),
(3, 1, '2025-01-03 08:00:00', '2025-01-03 16:00:00'),

-- Shifts für ShiftPlan 2 (Human Resources, 2. Januarwoche)
(4, 2, '2025-01-08 08:00:00', '2025-01-08 16:00:00'),
(5, 2, '2025-01-09 08:00:00', '2025-01-09 16:00:00'),
(6, 2, '2025-01-10 08:00:00', '2025-01-10 16:00:00'),

-- Shifts für ShiftPlan 3 (Engineering, 1. Januarwoche)
(7, 3, '2025-01-01 09:00:00', '2025-01-01 17:00:00'),
(8, 3, '2025-01-02 09:00:00', '2025-01-02 17:00:00'),
(9, 3, '2025-01-03 09:00:00', '2025-01-03 17:00:00'),

-- Shifts für ShiftPlan 4 (Engineering, 2. Januarwoche)
(10, 4, '2025-01-08 09:00:00', '2025-01-08 17:00:00'),
(11, 4, '2025-01-09 09:00:00', '2025-01-09 17:00:00'),
(12, 4, '2025-01-10 09:00:00', '2025-01-10 17:00:00'),

-- Shifts für ShiftPlan 5 (Sales, 1. Januarwoche)
(13, 5, '2025-01-01 10:00:00', '2025-01-01 18:00:00'),
(14, 5, '2025-01-02 10:00:00', '2025-01-02 18:00:00'),
(15, 5, '2025-01-03 10:00:00', '2025-01-03 18:00:00'),

-- Shifts für ShiftPlan 6 (Sales, 2. Januarwoche)
(16, 6, '2025-01-08 10:00:00', '2025-01-08 18:00:00'),
(17, 6, '2025-01-09 10:00:00', '2025-01-09 18:00:00'),
(18, 6, '2025-01-10 10:00:00', '2025-01-10 18:00:00');