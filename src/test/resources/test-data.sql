-- First, insert some departments into the DEPARTMENT table (if not already done)
-- Assuming a basic structure for the DEPARTMENT table
-- You need to insert departments before inserting users because users reference department IDs.

INSERT INTO DEPARTMENT (ID, NAME) VALUES (1, 'IT Department');
INSERT INTO DEPARTMENT (ID, NAME) VALUES (2, 'HR Department');
INSERT INTO DEPARTMENT (ID, NAME) VALUES (3, 'Finance Department');

-- Now, insert users into USERX table, linking each user to a department

-- Insert the first user (Admin)
INSERT INTO USERX (ID, ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID)
VALUES (1000, TRUE, 'Admin', 'Istrator', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'admin', 1000, '2024-01-01 00:00:00', 1);  -- Link to IT Department

-- Insert the second user (Susi)
INSERT INTO USERX (ID, ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID)
VALUES (2000, TRUE, 'Susi', 'Kaufgern', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'user1', 1000, '2024-01-01 00:00:00', 2);  -- Link to HR Department

-- Insert the third user (Max)
INSERT INTO USERX (ID, ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID)
VALUES (3000, TRUE, 'Max', 'Mustermann', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'user2', 1000, '2024-01-01 00:00:00', 3);  -- Link to Finance Department

-- Insert the fourth user (Elvis)
INSERT INTO USERX (ID, ENABLED, FIRST_NAME, LAST_NAME, PASSWORD, USERNAME, CREATE_USER_ID, CREATE_DATE, DEPARTMENT_ID)
VALUES (4000, TRUE, 'Elvis', 'The King', '$2y$10$7HykY6f173pTzFKgEhxbrOYi7mnZD7Qrze.K1nEi3SULPqoWQWtcK', 'elvis', 1000, '2024-01-01 00:00:00', 1);  -- Link to IT Department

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

INSERT INTO Absence (user_id, start_date_time, end_date_time, recurring)
VALUES
    (1, '2024-01-01 00:00:00', '2024-01-02 00:00:00', TRUE), -- Beispiel: Wiederkehrende Abwesenheit
    (1, '2024-02-01 08:00:00', '2024-02-01 17:00:00', FALSE); -- Beispiel: Einmalige Abwesenheit

INSERT INTO shiftplan (id, department_id, week_start_date) VALUES (1, 1, '2025-01-06'), (2, 2, '2025-01-13');

INSERT INTO Shift (id, shift_plan_id, start_date, end_date) VALUES
                                                                (1, 1, '2025-01-06 08:00:00', '2025-01-06 16:00:00'),
                                                                (2, 1, '2025-01-07 08:00:00', '2025-01-07 16:00:00'),
                                                                (3, 2, '2025-01-13 08:00:00', '2025-01-13 16:00:00');
