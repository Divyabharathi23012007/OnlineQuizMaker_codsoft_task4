import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// API configuration
axios.defaults.baseURL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Context for authentication
const AuthContext = React.createContext();

// Navbar Component
const Navbar = ({ isAuthenticated, user, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">Online Quiz Maker</Link>
        <ul className="navbar-nav">
          <li><Link to="/" className="nav-link">Home</Link></li>
          <li><Link to="/quizzes" className="nav-link">Browse Quizzes</Link></li>
          {isAuthenticated ? (
            <>
              <li><Link to="/create-quiz" className="nav-link">Create Quiz</Link></li>
              <li><Link to="/my-quizzes" className="nav-link">My Quizzes</Link></li>
              <li><span className="nav-link">Welcome, {user?.username}!</span></li>
              <li><button onClick={onLogout} className="btn btn-secondary">Logout</button></li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="nav-link">Login</Link></li>
              <li><Link to="/register" className="nav-link">Register</Link></li>
            </>
          )}
        </ul>
      </div>
    </nav>
  );
};

// Home Page Component
const HomePage = () => {
  return (
    <div className="container">
      <div className="card">
        <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#333' }}>
          Welcome to Online Quiz Maker
        </h1>
        <p style={{ textAlign: 'center', fontSize: '18px', color: '#666', marginBottom: '40px' }}>
          Create engaging quizzes and test your knowledge with our interactive platform.
        </p>
        <div style={{ textAlign: 'center' }}>
          <Link to="/quizzes" className="btn">Browse Quizzes</Link>
          <Link to="/create-quiz" className="btn btn-success">Create Quiz</Link>
        </div>
      </div>
    </div>
  );
};

// Login Component
const Login = ({ onLogin }) => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/login', formData);
      onLogin(response.data.token, response.data.user);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Login</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              className="form-control"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              className="form-control"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn">Login</button>
        </form>
      </div>
    </div>
  );
};

// Register Component
const Register = ({ onLogin }) => {
  const [formData, setFormData] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('/api/register', formData);
      onLogin(response.data.token, response.data.user);
      navigate('/');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Register</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              className="form-control"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              className="form-control"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              className="form-control"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="btn">Register</button>
        </form>
      </div>
    </div>
  );
};

// Quiz List Component
const QuizList = () => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    try {
      const response = await axios.get('/api/quizzes');
      setQuizzes(response.data);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="container"><div className="card">Loading...</div></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', color: 'white' }}>Available Quizzes</h2>
      <div className="quiz-list">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="quiz-item" onClick={() => navigate(`/quiz/${quiz._id}`)}>
            <div className="quiz-title">{quiz.title}</div>
            <div className="quiz-description">{quiz.description}</div>
            <div className="quiz-meta">
              Created by: {quiz.creator?.username || 'Unknown'} | 
              Questions: {quiz.questions?.length || 0}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Create Quiz Component
const CreateQuiz = ({ isAuthenticated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    questions: [{ question: '', options: ['', '', '', ''], correctAnswer: 0 }]
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const addQuestion = () => {
    setFormData({
      ...formData,
      questions: [...formData.questions, { question: '', options: ['', '', '', ''], correctAnswer: 0 }]
    });
  };

  const updateQuestion = (index, field, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[index][field] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const updateOption = (questionIndex, optionIndex, value) => {
    const newQuestions = [...formData.questions];
    newQuestions[questionIndex].options[optionIndex] = value;
    setFormData({ ...formData, questions: newQuestions });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/quizzes', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setSuccess('Quiz created successfully!');
      setTimeout(() => navigate('/quizzes'), 2000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to create quiz');
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="card">
          <h2>Please login to create a quiz</h2>
          <Link to="/login" className="btn">Login</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Create New Quiz</h2>
        {error && <div className="alert alert-danger">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Quiz Title:</label>
            <input
              type="text"
              className="form-control"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
          </div>
          <div className="form-group">
            <label>Description:</label>
            <textarea
              className="form-control"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
            />
          </div>
          
          {formData.questions.map((question, qIndex) => (
            <div key={qIndex} className="card" style={{ marginTop: '20px' }}>
              <h4>Question {qIndex + 1}</h4>
              <div className="form-group">
                <label>Question:</label>
                <input
                  type="text"
                  className="form-control"
                  value={question.question}
                  onChange={(e) => updateQuestion(qIndex, 'question', e.target.value)}
                  required
                />
              </div>
              {question.options.map((option, oIndex) => (
                <div key={oIndex} className="form-group">
                  <label>Option {oIndex + 1}:</label>
                  <input
                    type="text"
                    className="form-control"
                    value={option}
                    onChange={(e) => updateOption(qIndex, oIndex, e.target.value)}
                    required
                  />
                </div>
              ))}
              <div className="form-group">
                <label>Correct Answer (1-4):</label>
                <select
                  className="form-control"
                  value={question.correctAnswer}
                  onChange={(e) => updateQuestion(qIndex, 'correctAnswer', parseInt(e.target.value))}
                >
                  <option value={0}>Option 1</option>
                  <option value={1}>Option 2</option>
                  <option value={2}>Option 3</option>
                  <option value={3}>Option 4</option>
                </select>
              </div>
            </div>
          ))}
          
          <button type="button" onClick={addQuestion} className="btn btn-secondary">
            Add Question
          </button>
          <button type="submit" className="btn btn-success">Create Quiz</button>
        </form>
      </div>
    </div>
  );
};

// Take Quiz Component
const TakeQuiz = () => {
  const [quiz, setQuiz] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams();

  useEffect(() => {
    fetchQuiz();
  }, [id]);

  const fetchQuiz = async () => {
    try {
      const response = await axios.get(`/api/quizzes/${id}`);
      setQuiz(response.data);
      setAnswers(new Array(response.data.questions.length).fill(null));
    } catch (error) {
      console.error('Error fetching quiz:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const previousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const submitQuiz = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(`/api/quizzes/${id}/submit`, { answers }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setResults(response.data);
    } catch (error) {
      console.error('Error submitting quiz:', error);
    }
  };

  if (loading) {
    return <div className="container"><div className="card">Loading...</div></div>;
  }

  if (!quiz) {
    return <div className="container"><div className="card">Quiz not found</div></div>;
  }

  if (results) {
    return (
      <div className="container">
        <div className="card">
          <div className="results-container">
            <div className="score-display">{results.percentage}%</div>
            <p>You got {results.score} out of {results.totalQuestions} questions correct!</p>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${results.percentage}%` }}
              ></div>
            </div>
            <Link to="/quizzes" className="btn">Back to Quizzes</Link>
          </div>
        </div>
      </div>
    );
  }

  const question = quiz.questions[currentQuestion];

  return (
    <div className="container">
      <div className="question-container">
        <h3>Question {currentQuestion + 1} of {quiz.questions.length}</h3>
        <div className="question-text">{question.question}</div>
        <ul className="options-list">
          {question.options.map((option, index) => (
            <li
              key={index}
              className={`option-item ${answers[currentQuestion] === index ? 'selected' : ''}`}
              onClick={() => handleAnswerSelect(index)}
            >
              {option}
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '20px' }}>
          {currentQuestion > 0 && (
            <button onClick={previousQuestion} className="btn btn-secondary">
              Previous
            </button>
          )}
          {currentQuestion < quiz.questions.length - 1 ? (
            <button onClick={nextQuestion} className="btn">
              Next
            </button>
          ) : (
            <button onClick={submitQuiz} className="btn btn-success">
              Submit Quiz
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// My Quizzes Component
const MyQuizzes = ({ isAuthenticated }) => {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isAuthenticated) {
      fetchMyQuizzes();
    }
  }, [isAuthenticated]);

  const fetchMyQuizzes = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/user/quizzes', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQuizzes(response.data);
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container">
        <div className="card">
          <h2>Please login to view your quizzes</h2>
          <Link to="/login" className="btn">Login</Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return <div className="container"><div className="card">Loading...</div></div>;
  }

  return (
    <div className="container">
      <h2 style={{ marginBottom: '20px', color: 'white' }}>My Quizzes</h2>
      <div className="quiz-list">
        {quizzes.map(quiz => (
          <div key={quiz._id} className="quiz-item">
            <div className="quiz-title">{quiz.title}</div>
            <div className="quiz-description">{quiz.description}</div>
            <div className="quiz-meta">
              Questions: {quiz.questions?.length || 0} | 
              Created: {new Date(quiz.createdAt).toLocaleDateString()}
            </div>
          </div>
        ))}
        {quizzes.length === 0 && (
          <div className="card">
            <p>You haven't created any quizzes yet.</p>
            <Link to="/create-quiz" className="btn">Create Your First Quiz</Link>
          </div>
        )}
      </div>
    </div>
  );
};

// Main App Component
function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    if (token && userData) {
      setIsAuthenticated(true);
      setUser(JSON.parse(userData));
    }
  }, []);

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user }}>
      <Router>
        <div className="App">
          <Navbar 
            isAuthenticated={isAuthenticated} 
            user={user} 
            onLogout={handleLogout} 
          />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/register" element={<Register onLogin={handleLogin} />} />
            <Route path="/quizzes" element={<QuizList />} />
            <Route path="/create-quiz" element={<CreateQuiz isAuthenticated={isAuthenticated} />} />
            <Route path="/my-quizzes" element={<MyQuizzes isAuthenticated={isAuthenticated} />} />
            <Route path="/quiz/:id" element={<TakeQuiz />} />
          </Routes>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App; 