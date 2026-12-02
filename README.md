# LinkUp | Contact Manager & Mini CRM

**LinkUp** is a full-stack web application designed to simplify contact management and relationship tracking. It provides users with a centralized platform to organize contacts, manage follow-ups, monitor activities, and gain insights through an interactive analytics dashboard.

The application focuses on making personal and professional relationship management more organized, efficient, and accessible.

## Overview

Managing multiple contacts and remembering important interactions can become challenging. LinkUp addresses this problem by bringing contact organization, follow-up tracking, and activity monitoring together in one application.

With a clean and intuitive interface, users can efficiently manage their contacts and stay updated on important follow-up activities.

## Key Features

- **User Authentication:** Secure user registration and login with password hashing and JWT-based authentication.
- **Contact Management:** Create, view, update, and delete contacts with relevant information such as name, email, company, and role.
- **Follow-Up Tracking:** Schedule and manage follow-ups, maintain notes, and track their completion status.
- **Interactive Dashboard:** Get a centralized overview of contacts and follow-up activities.
- **Analytics Dashboard:** Visualize contact distribution, company-wise statistics, follow-up status, and monthly activity.
- **User-Specific Data:** Ensure that each user can access and manage their own information securely.
- **Responsive Interface:** A clean, intuitive interface designed to provide a smooth user experience.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, HTML5, CSS3, JavaScript |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JSON Web Tokens (JWT), bcrypt |
| Development Tools | VS Code, Git, GitHub, Vite |

## Application Modules

**1. Authentication Module**

Handles user registration, login, password security, and authentication-based access to protected resources.

**2. Contact Management Module**

Allows users to maintain an organized database of contacts and perform CRUD (Create, Read, Update, Delete) operations.

**3. Follow-Up Module**

Helps users organize upcoming interactions, maintain follow-up records, and monitor pending and completed activities.

**4. Dashboard Module**

Provides a centralized view of important information and quick access to the application's core functionalities.

**5. Analytics Module**

Presents meaningful insights through visual representations of contact statistics, company distribution, follow-up progress, and monthly activity.

## Security & Data Management

- Passwords are securely hashed before storage.
- JWT-based authentication is used to manage authenticated sessions and protected API requests.
- Middleware validates authentication before granting access to protected resources.
- MongoDB and Mongoose manage structured application data.
- User-specific data access helps maintain data separation and privacy.

## Getting Started

To run LinkUp locally:

1. Clone the repository.
2. Install the required dependencies.
3. Configure the environment variables for MongoDB and JWT authentication.
4. Start the backend server.
5. Start the React development server.
6. Open the application in your browser.

## Future Enhancements

- Automated email reminders for scheduled follow-ups.
- Advanced contact search, sorting, and filtering.
- Exporting contact information and analytics reports.
- Enhanced activity tracking and reporting.
- Cloud deployment and scalability improvements.

## Contributors

Developed as a collaborative full-stack web development project.

**Repository:** [LinkUp – GitHub](https://github.com/2410991101/LinkUp)

---

**LinkUp – Organize Contacts. Manage Relationships. Stay Connected.**
