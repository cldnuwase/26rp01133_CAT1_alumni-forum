# Scenario Analysis and Planning: College Forum

## 1. Business or Organisational Background

Colleges bring together current students, alumni, and administrators, but these groups may have limited ways to exchange advice and information. Students can benefit from alumni guidance on careers and professional development, while alumni can remain connected to the college community.

The **College Forum** is a web-based platform designed to support this community. It provides spaces for users to create discussions, comment, explore categories, and manage profiles. Administrators can oversee platform settings and community activity.

## 2. Problem Statement

Communication between students and alumni can be fragmented across informal channels such as messaging groups, email, or social media. This can make it difficult to:

- Find relevant discussions and reliable advice.
- Keep useful conversations organised by topic.
- Maintain a consistent way for students and alumni to connect.
- Manage user access and platform settings centrally.

The college needs a central, accessible platform where community members can share knowledge and participate in structured discussions.

## 3. Project Objectives

The project aims to:

1. Provide a central online forum for students and alumni.
2. Organise discussions into categories so users can find relevant topics.
3. Allow registered users to create discussions and comment.
4. Support user profiles that help members share relevant background and interests.
5. Provide authentication and role-based access for community members and administrators.
6. Give administrators tools for managing categories, settings, and platform activity.
7. Make the platform accessible through a standard web browser.

## 4. Proposed Solution

Develop and deploy the **College Forum** as a web application with a browser-based frontend and an API-backed server.

Users will be able to register or sign in, browse discussion categories, create posts, comment on discussions, and maintain their profile information. Administrators will have access to controls for managing categories and system settings. The application will store user, discussion, comment, and notification data in a relational database.

The initial release should focus on core forum capabilities, reliable authentication, and a straightforward user experience. Future improvements could include enhanced moderation workflows, search, and expanded alumni networking features.

## 5. Infrastructure Requirements

### Application infrastructure

- **Frontend hosting:** A web server or static hosting service for the React application.
- **Backend hosting:** A Node.js environment to run the Express API.
- **Database:** A PostgreSQL instance accessible to the backend.
- **File storage:** Persistent storage for uploaded profile images; use managed object storage for production deployments rather than relying on temporary local disk.
- **Domain and transport security:** A domain name and HTTPS/TLS for production access.

### Operational requirements

- Store database connection details and JWT signing secrets in protected environment variables.
- Configure database backups and a process for restoring them.
- Use application and database monitoring to detect errors and availability issues.
- Restrict database access to the backend and authorised administrators.
- Test database migrations and backups before applying changes to production.

## 6. Technology Selection and Justification

| Technology | Purpose | Justification |
|---|---|---|
| **React** | User interface | Supports a component-based interface for pages such as login, discussions, categories, and settings. |
| **Node.js and Express** | Backend API | Provides a lightweight server for authentication and forum operations, using JavaScript across the application. |
| **PostgreSQL** | Data storage | A relational database suited to connected data such as users, discussions, comments, and categories. |
| **JWT** | Authentication tokens | Allows authenticated API requests without storing session state on the server. |
| **bcryptjs** | Password hashing | Protects stored passwords by hashing them rather than saving them as plain text. |
| **Axios** | Frontend API requests | Provides a central way for the React application to communicate with backend endpoints. |
| **Tailwind CSS** | Interface styling | Supports consistent, responsive styling with utility classes. |

The project already uses these technologies, so continuing with them avoids unnecessary migration and allows development to build on the existing implementation.

## 7. Planning and Delivery

A practical delivery sequence is:

1. Confirm user roles, essential features, and moderation requirements.
2. Configure the database and apply migrations in the target environment.
3. Complete and test registration, login, discussions, comments, and category management.
4. Validate access control, input handling, and error responses.
5. Deploy the frontend and backend over HTTPS and configure protected environment variables.
6. Test the production deployment, backups, and monitoring before wider use.
