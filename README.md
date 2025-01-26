SKEL: Skeleton Project


This project works with Java 21.
Execute "mvn spring-boot:run" to start the skeleton project and install 
required js libraries.
Change .env.example to .env (can be found in src/main/frontend) and check 
that the URL is set to "localhost:8080" before starting the frontend.
String for the .env "REACT_APP_BACKEND_SERVER_URL=http://localhost:8080"
also ensure that the file tailwind.config.js was correctly implemented in the frontend directonary
Before executing "npm start" make sure to do "npm install"
Execute "npm start" in the folder src/main/frontend to start the frontend, 
which you can access at http://localhost:3000/ ([see also frontend README](./src/main/frontend/))

## Login Credentials

Use the following credentials to log in based on your role:

| **Username** | **Password** | **Roles**         |
|--------------|--------------|-------------------|
| admin        | passwd       | Admin, Employee   |
| manager1     | passwd       | Manager, Employee |
| manager2     | passwd       | Manager, Employee |
| manager3     | passwd       | Manager, Employee |
| user1        | passwd       | Employee          |
| user2        | passwd       | Employee          |
| user3        | passwd       | Employee          |
| user4        | passwd       | Employee          |
| user5        | passwd       | Employee          |
| user6        | passwd       | Employee          |




# Short Overview:

# Admin
Admins have full control over the system, enabling them to:

Manage Departments: Create, update, and delete departments to organize the organizational structure effectively.
Manage Users: Add, modify, and remove users, assigning them to appropriate departments and roles.

# User
Users have a focused view of their own schedules and absences, allowing them to:

View Shifts and Absences: Access their personal shift schedules and record absences.
Mark Absences: Easily log their own absences through a user-friendly interface.

# Manager

Managers oversee the creation and validation of shift plans, with capabilities including:
Create Shift Plans: Develop new shift schedules tailored to departmental needs.
Copy from Templates: Utilize existing shift plan templates to expedite the creation of new plans.
Manager Calendar View: Access a specialized calendar interface to manage and view shift plans.
Filter Shift Plans: Select and display shift plans based on their status—Published, In Draft, or Canceled—while considering the specific week and department.

## Shift Plan Management

Add Shifts: Assign shifts by selecting the appropriate week and status through an intuitive modal window.
Validation: Ensure all criteria are met during the shift addition process, maintaining the integrity of shift plans.
Copy Shift Plans: Duplicate existing shift plans by first selecting the original plan based on department and start day of the week, then specifying a new start date and department for the copied plan.
Dashboard Integration: Add employees to shifts directly from the dashboard, focusing exclusively on shift plans with an In Draft status to maintain organized and accurate scheduling.

# Technical Notes

CRUD Operations: The application implements Create, Read, Update, and Delete (CRUD) functionalities for Users, Departments, and Absences, ensuring comprehensive management capabilities.

Role-Based Access Control: Different user roles have distinct access levels and functionalities, enhancing security and operational efficiency.

Performance Considerations: Please note that data loading times may occasionally be longer than expected. This is due 
to existing inefficiencies in the codebase that are currently being addressed to optimize performance



