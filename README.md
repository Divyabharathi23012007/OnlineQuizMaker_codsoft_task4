# Online Quiz Maker

A full-stack web application that enables users to create and take quizzes with user authentication and real-time scoring.

## Features

### ✅ Home Page
- Welcome message and navigation to create or take quizzes
- Clean, modern UI with gradient background

### ✅ Quiz Creation
- Form to create new quizzes with multiple questions
- Multiple-choice questions with 4 options each
- Set correct answers for automatic scoring
- Add unlimited questions to each quiz

### ✅ Quiz Taking
- Display quiz questions one at a time
- Interactive multiple-choice selection
- Navigation between questions (Previous/Next)
- Submit quiz when complete

### ✅ Quiz Results
- Immediate feedback with score percentage
- Visual progress bar showing performance
- Detailed results breakdown

### ✅ Quiz Listing
- Browse all available quizzes
- View quiz details (title, description, creator, question count)
- Click to start taking any quiz

### ✅ User Authentication
- User registration with username, email, and password
- Secure login system with JWT tokens
- Protected routes for authenticated users
- User-specific quiz management

### ✅ Mobile Responsiveness
- Fully responsive design that works on all devices
- Optimized for mobile, tablet, and desktop
- Touch-friendly interface

## Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **bcryptjs** - Password hashing
- **jsonwebtoken** - JWT authentication
- **express-validator** - Input validation
- **cors** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling with modern features

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/quiz-maker
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

3. **Start MongoDB:**
   Make sure MongoDB is running on your system or use MongoDB Atlas.

4. **Run the server:**
   ```bash
   npm run dev
   ```
   The backend will start on `http://localhost:5000`

### Frontend Setup

1. **Navigate to client directory:**
   ```bash
   cd client
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the React app:**
   ```bash
   npm start
   ```
   The frontend will start on `http://localhost:3000`

### Running Both Together

From the root directory:
```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
npm run client
```

## API Endpoints

### Authentication
- `POST /api/register` - User registration
- `POST /api/login` - User login

### Quizzes
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get specific quiz
- `POST /api/quizzes` - Create new quiz (authenticated)
- `POST /api/quizzes/:id/submit` - Submit quiz answers (authenticated)
- `GET /api/user/quizzes` - Get user's quizzes (authenticated)

## Usage

### Creating a Quiz
1. Register or login to your account
2. Click "Create Quiz" in the navigation
3. Fill in the quiz title and description
4. Add questions with 4 multiple-choice options
5. Select the correct answer for each question
6. Add more questions as needed
7. Submit the quiz

### Taking a Quiz
1. Browse available quizzes on the "Browse Quizzes" page
2. Click on any quiz to start
3. Answer questions one by one
4. Navigate between questions using Previous/Next buttons
5. Submit when finished to see your results

## Project Structure

```
quiz-maker/
├── server.js              # Main server file
├── package.json           # Backend dependencies
├── client/                # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── App.js         # Main React component
│   │   ├── App.css        # Component styles
│   │   ├── index.js       # React entry point
│   │   └── index.css      # Global styles
│   └── package.json       # Frontend dependencies
└── README.md
```

## Features in Detail

### Security
- Password hashing with bcrypt
- JWT token authentication
- Input validation and sanitization
- Protected API routes

### User Experience
- Intuitive navigation
- Real-time form validation
- Loading states and error handling
- Responsive design for all devices
- Smooth animations and transitions

### Quiz Management
- Create unlimited quizzes
- Multiple-choice questions with 4 options
- Automatic scoring and feedback
- Quiz history and results

## Deployment

### Backend Deployment (Heroku)
1. Create a Heroku account
2. Install Heroku CLI
3. Create a new Heroku app
4. Set environment variables in Heroku dashboard
5. Deploy using Git

### Frontend Deployment (Netlify/Vercel)
1. Build the React app: `npm run build`
2. Deploy the `build` folder to your preferred platform

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue in the repository. 