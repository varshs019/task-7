Todo List Web Application

A full-stack task management application built using Node.js, Express.js, EJS, Bootstrap 5, and RESTful APIs. The application supports CRUD operations, priority-based task management, responsive design, and dynamic server-side rendering.

A dynamic and responsive Todo List web application built with **EJS (Embedded JavaScript)**, **Express.js**, and **Bootstrap 5**.

## 🚀 Live Demo

**Deployed Application:** [View Live Demo](https://your-app-name.onrender.com)

**GitHub Repository:** [View Source Code](https://github.com/username/todo-list-ejs-app)

## Features

### ✨ Core Functionality
- **Add Todos**: Create new tasks with priority levels (High, Medium, Low)
- **Edit Todos**: Click the edit button to modify existing tasks inline
- **Delete Todos**: Remove tasks with confirmation dialog
- **Complete Todos**: Mark tasks as completed with checkbox
- **Filter by Priority**: Filter todos by High, Medium, Low, or view All

### 🎨 User Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient backgrounds and card-based layout
- **Bootstrap 5**: Professional styling with Font Awesome icons
- **Animations**: Smooth transitions and hover effects
- **Accessibility**: Keyboard navigation and screen reader support

### 🔧 Technical Features
- **EJS Templates**: Dynamic server-side rendering
- **RESTful API**: Proper HTTP methods (GET, POST, PUT, DELETE)
- **In-Memory Storage**: Array-based data storage for demo purposes
- **Form Validation**: Client and server-side validation
- **Error Handling**: User-friendly error messages and alerts
- **Real-time Updates**: Dynamic UI updates without page refresh

## Project Structure

```
todo-list-app/
├── index.js              # Main Express server
├── package.json          # Dependencies and scripts
├── README.md             # Project documentation
├── views/
│   └── index.ejs         # Main template file
└── public/
    ├── css/
    │   └── style.css     # Custom styles
    └── js/
        └── script.js     # Client-side JavaScript
```

## Installation & Setup

### Local Development

1. **Clone the Repository**
   ```bash
   git clone <repository-url>
   cd todo-list-ejs-app
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Start the Application**
   ```bash
   npm start
   ```
   
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

4. **Open in Browser**
   Navigate to `http://localhost:3000`

### Deployment on Render

1. **Push to GitHub**
   - Create a new repository on GitHub
   - Push your code to the repository

2. **Deploy on Render**
   - Go to [Render.com](https://render.com) and sign up/login
   - Click "New" → "Web Service"
   - Connect your GitHub repository
   - Configure the service:
     - **Name**: `todo-list-ejs-app`
     - **Environment**: `Node`
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Node Version**: Latest (automatically detected from package.json)
   - Click "Create Web Service"
   - Wait for deployment to complete

3. **Access Your Deployed App**
   - Your app will be available at: `https://your-app-name.onrender.com`
   - Update the README.md with your actual deployment URL

## Usage

### Adding Todos
1. Enter your task in the input field
2. Select priority level (Low, Medium, High)
3. Click "Add Todo" or press Enter
4. Empty input shows an alert message

### Managing Todos
- **Complete**: Check the checkbox to mark as done
- **Edit**: Click the edit button to modify text inline
- **Delete**: Click delete button (shows confirmation dialog)
- **Filter**: Use priority filter buttons to view specific todos

### Keyboard Shortcuts
- **Enter**: Add new todo (when input is focused)
- **Ctrl/Cmd + Enter**: Quick add todo
- **Escape**: Cancel edit mode or clear input
- **Enter**: Save edit (in edit mode)
- **Escape**: Cancel edit (in edit mode)

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Display todos with optional filter |
| POST | `/add` | Add new todo |
| PUT | `/update/:id` | Update existing todo |
| DELETE | `/delete/:id` | Delete todo |

## Technologies Used

- **Backend**: Node.js, Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Bootstrap 5, Font Awesome
- **HTTP Client**: Fetch API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Future Enhancements

- [ ] User authentication
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Due dates and reminders
- [ ] Categories and tags
- [ ] Search functionality
- [ ] Drag and drop reordering
- [ ] Export/Import todos
- [ ] Dark mode toggle
- [ ] Service Worker for offline support

## License

MIT License - feel free to use this project for learning and development purposes.

---

**Made with ❤️ using EJS & Express.js**
