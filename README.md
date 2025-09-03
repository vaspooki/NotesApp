# 📝 Notes App

A full-stack notes application built with React frontend and Spring Boot backend, featuring CRUD operations and note sharing capabilities.

## ✨ Features

- **Create, Read, Update, Delete (CRUD)** operations for notes
- **Note Sharing** - Share notes via unique URLs
- **Modern UI** - Beautiful, responsive design with smooth animations
- **Real-time Updates** - Instant feedback for all operations
- **H2 Database** - In-memory database for development
- **RESTful API** - Clean, well-structured backend API

## 🏗️ Architecture

- **Frontend**: React 18 with React Router for navigation
- **Backend**: Spring Boot 3.2 with Spring Data JPA
- **Database**: H2 in-memory database
- **Styling**: Custom CSS with modern design principles
- **Icons**: Lucide React for beautiful icons

## 🚀 Getting Started

### Prerequisites

- Java 17 or higher
- Node.js 16 or higher
- Maven 3.6 or higher

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Run the Spring Boot application:
   ```bash
   mvn spring-boot:run
   ```

3. The backend will start on `http://localhost:8080`

4. Access H2 Console at `http://localhost:8080/h2-console`
   - JDBC URL: `jdbc:h2:mem:notesdb`
   - Username: `sa`
   - Password: `password`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. The frontend will open at `http://localhost:3000`

## 📚 API Endpoints

### Notes
- `GET /api/notes` - Get all notes
- `GET /api/notes/{id}` - Get note by ID
- `POST /api/notes` - Create new note
- `PUT /api/notes/{id}` - Update note
- `DELETE /api/notes/{id}` - Delete note
- `PATCH /api/notes/{id}/toggle-share` - Toggle share status

### Shared Notes
- `GET /api/notes/shared/{shareId}` - Get shared note by share ID

## 🔧 Usage

### Creating Notes
1. Click "New Note" button
2. Enter title and content
3. Optionally check "Make this note shareable"
4. Click "Save"

### Editing Notes
1. Click on any note card or use the "Edit" button
2. Modify title and content
3. Click "Save" to update

### Sharing Notes
1. Click the "Share" button on any note
2. The note becomes shareable and gets a unique share ID
3. Click "Copy Link" to copy the shareable URL
4. Share the URL with others

### Viewing Shared Notes
1. Navigate to a shared note URL (e.g., `/shared/{shareId}`)
2. View the note content (read-only)
3. Use "Back to Notes" to return to the main app

## 🎨 UI Components

- **Header**: Navigation with app title and new note button
- **NotesList**: Grid layout displaying all notes with action buttons
- **NoteEditor**: Form for creating and editing notes
- **SharedNote**: Read-only view for shared notes
- **Responsive Design**: Mobile-friendly layout

## 🗄️ Database Schema

```sql
CREATE TABLE notes (
    id UUID PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    created_at TIMESTAMP,
    updated_at TIMESTAMP,
    share_id VARCHAR(255) UNIQUE,
    is_shared BOOLEAN DEFAULT FALSE
);
```

## 🔒 Security Features

- Input validation on both frontend and backend
- CORS configuration for frontend-backend communication
- UUID-based note identification
- Share ID generation for public access

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 📦 Build

### Backend Build
```bash
cd backend
mvn clean package
```

### Frontend Build
```bash
cd frontend
npm run build
```

## 🌟 Future Enhancements

- User authentication and authorization
- Note categories and tags
- Rich text editor with markdown support
- File attachments
- Collaborative editing
- Note versioning
- Search functionality
- Export to PDF/Word
- Mobile app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues or have questions:
1. Check the console for error messages
2. Verify both backend and frontend are running
3. Check database connectivity
4. Review API endpoint responses

---

**Happy Note-Taking! 📝✨**