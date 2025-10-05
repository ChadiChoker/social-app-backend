const bcrypt = require('bcrypt');
const mysql = require('mysql2');

// Create a MySQL connection
const connection = mysql.createConnection({
  host: 'localhost',
  port: '3306',
  user: 'root', // Your MySQL username
  password: 'Roo123', // Your MySQL password
  database: 'login_app' // Your database name
});

// Handle registration
app.post('/register', async (req, res) => {
  const { name, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: 'Username and password are required' });
  }

  try {
    // Check if the username already exists
    const [rows] = await connection.promise().query('SELECT * FROM users WHERE username = ?', [name]);
    
    if (rows.length > 0) {
      return res.status(400).json({ message: 'Username already exists' });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert the new user into the database
    await connection.promise().query('INSERT INTO users (username, password) VALUES (?, ?)', [name, hashedPassword]);

    // Respond with success
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Internal server error' });
  }
});