# Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Prerequisites
- **Node.js** (v14 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** - Install locally or use [MongoDB Atlas](https://www.mongodb.com/atlas)

### 2. Installation
```bash
# Clone or download the project
# Navigate to the project directory
cd Quiz_maker2-2

# Run the setup script (automatically installs dependencies)
node setup.js
```

### 3. Start the Application
```bash
# Terminal 1 - Start the backend server
npm run dev

# Terminal 2 - Start the frontend (in a new terminal)
npm run client
```

### 4. Access the Application
- Open your browser and go to: **http://localhost:3000**
- The backend API will be running on: **http://localhost:5000**

## 🎯 What You Can Do

### For New Users:
1. **Register** an account
2. **Browse** available quizzes
3. **Take** quizzes and see your results

### For Quiz Creators:
1. **Login** to your account
2. **Create** new quizzes with multiple questions
3. **Manage** your created quizzes

## 🔧 Troubleshooting

### If MongoDB is not running:
- **Windows**: Start MongoDB service or install MongoDB Compass
- **Mac**: `brew services start mongodb-community`
- **Linux**: `sudo systemctl start mongod`

### If ports are in use:
- Change the port in `.env` file
- Or kill processes using ports 3000/5000

### If dependencies fail to install:
- Delete `node_modules` folders
- Run `npm install` in both root and client directories

## 📱 Features Available

✅ **Home Page** - Welcome and navigation  
✅ **User Authentication** - Register/Login  
✅ **Quiz Creation** - Create custom quizzes  
✅ **Quiz Taking** - Interactive quiz experience  
✅ **Quiz Results** - Immediate scoring and feedback  
✅ **Quiz Listing** - Browse all available quizzes  
✅ **Mobile Responsive** - Works on all devices  

## 🆘 Need Help?

- Check the full [README.md](README.md) for detailed documentation
- Ensure MongoDB is running before starting the application
- Make sure all dependencies are installed correctly 