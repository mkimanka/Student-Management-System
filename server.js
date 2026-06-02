const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

// Middleware to handle frontend requests and JSON data
app.use(cors()); // Enable CORS for all requests
app.use(express.json()); 

// 1. Database Connection Configuration
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'sms_db', 
    port: 3306         
});

// 2. Connect to MySQL Database
db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.message);
        return;
    }
    console.log('Successfully connected to the MySQL Database! 🎉');
});

// ==========================================
// 3. API ROUTES (Backend - Database Operations)
// ==========================================

// ROUTE 1: Add a new student (Insert Data)
app.post('/api/students', (req, res) => {
    const { name, email, course } = req.body;
    
    const sqlQuery = "INSERT INTO students (name, email, course) VALUES (?, ?, ?)";
    
    db.query(sqlQuery, [name, email, course], (err, result) => {
        if (err) {
            console.error('Error inserting data:', err);
            return res.status(500).json({ error: 'Failed to insert student data' });
        }
        res.status(201).json({ message: 'Student added successfully!', studentId: result.insertId });
    });
});

// ROUTE 2: Get all students (Fetch Data)
app.get('/api/students', (req, res) => {
    const sqlQuery = "SELECT * FROM students";
    
    db.query(sqlQuery, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            return res.status(500).json({ error: 'Failed to fetch students data' });
        }
        res.status(200).json(results);
    });
});

// ==========================================

// 4. Start the Backend Server
const PORT = 4000;
app.listen(PORT, () => {
    console.log(`Backend Server is running successfully on Port: ${PORT}`);
});