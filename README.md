# LinkUp – Smart Contact & Relationship Manager

LinkUp is a full-stack Contact Management and Mini CRM application designed to help users organize their professional and personal contacts, manage follow-ups, and maintain meaningful relationships.

The application provides a centralized platform to store contact information, schedule follow-up activities, and manage interactions efficiently through a user-friendly interface.

## ✨ Features

### 1. User Authentication
- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- Protected API routes.
- User-specific data access.

### 2. Contact Management
- Add new contacts with details such as name, email, company, and role.
- View all saved contacts.
- Update existing contact information.
- Delete contacts when no longer needed.
- Each contact is associated with its respective user.

### 3. Follow-Up Management
- Create follow-up reminders for specific contacts.
- Add follow-up titles, notes, and due dates.
- View scheduled follow-ups.
- Update follow-up details and status.
- Delete follow-up records.
- Track follow-up status as Pending or Completed.

### 4. Dashboard & Analytics
- Centralized interface for managing contact-related activities.
- Organized access to contact and follow-up information.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive UI |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB | Database |
| Mongoose | Database modeling and operations |
| JWT | Authentication and authorization |
| bcryptjs | Password hashing |
| dotenv | Environment variable management |

## 🏗️ Project Structure

```text
LinkUp/
│
├── data/
│
├── frontend/
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Contact.js
│   └── FollowUp.js
│
├── public/
│
├── routes/
│   ├── authRoutes.js
│   ├── contactRoutes.js
│   └── followUpRoutes.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run LinkUp locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB

### Step 1: Clone the Repository

```bash
git clone https://github.com/2410991101/LinkUp.git
```

### Step 2: Navigate to the Project Directory

```bash
cd LinkUp
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/linkup
JWT_SECRET=your_secret_key
```

Replace `your_secret_key` with a secure secret of your own.

Make sure your MongoDB server is running before starting the application.

### Step 5: Start the Backend Server

```bash
node server.js
```

The application server will run at:

```text
http://localhost:3000
```

## 🔗 API Endpoints

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a new user |
| POST | `/api/auth/login` | Authenticate an existing user |

### Contact APIs

All contact endpoints require a valid JWT.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/contacts` | Retrieve all user contacts |
| POST | `/api/contacts` | Add a new contact |
| PUT | `/api/contacts/:id` | Update contact details |
| DELETE | `/api/contacts/:id` | Delete a contact |

### Follow-Up APIs

All follow-up endpoints require authentication.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/followups` | Retrieve follow-ups |
| POST | `/api/followups` | Create a follow-up |
| PUT | `/api/followups/:id` | Update a follow-up |
| DELETE | `/api/followups/:id` | Delete a follow-up |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server and database status |

## 🔐 Security Implementation

- Passwords are hashed using bcryptjs before being stored in the database.
- JWT tokens are generated after successful login.
- Authentication middleware protects private API endpoints.
- User-specific database queries ensure users can access and modify only their own contacts and follow-ups.
- Environment variables are used to store sensitive configuration details.

## 🗄️ Database Design

LinkUp uses MongoDB with Mongoose schemas to organize application data.

**User Collection**
- Name
- Email
- Password (hashed)

**Contact Collection**
- Name
- Email
- Company
- Role
- User reference
- Created and updated timestamps

**FollowUp Collection**
- Title
- Note
- Contact reference
- User reference
- Due date
- Status
- Created and updated timestamps

## 🎯 Project Objectives

- Simplify contact information management.
- Provide a centralized system for organizing professional relationships.
- Improve relationship management through scheduled follow-ups.
- Implement secure authentication and user-specific data access.
- Gain practical experience in full-stack web development and REST API integration.

## 🚀 Future Enhancements

- Advanced contact search and filtering.
- Email and notification reminders for upcoming follow-ups.
- Advanced analytics and activity tracking.
- Contact categorization and tagging.
- Export contacts to CSV or Excel.
- Cloud deployment and online database integration.

## 👩‍💻 Contributors

Developed as a collaborative full-stack development project.

**GitHub Repository:**  
https://github.com/2410991101/LinkUp
