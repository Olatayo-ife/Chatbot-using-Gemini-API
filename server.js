//Dependencies and Env
require('dotenv').config(); 
const express = require('express'); 
const mysql = require('mysql2/promise'); 
const axios = require('axios'); 
const app = express(); 
app.use(express.json()); 
app.use(express.static('.')); // Serve static files like index.html 
// const helmet = require('helmet'); 
// app.use(helmet());


const pool = mysql.createPool({ 
host: process.env.DB_HOST, 
user: process.env.DB_USER, 
password: process.env.DB_PASSWORD, 
database: process.env.DB_NAME 
}); 

//Handle Load Route to retrieves chat history
app.get('/load', async (req, res) => { 
try { 
const [rows] = await pool.query(`
  SELECT user_message, bot_reply
  FROM messages
  ORDER BY timestamp ASC
`);
 
res.json(rows); 
  } catch (err) { 
    res.status(500).json({ error: 'DB error: ' + err.message }); 
  } 
}); 

//Handle send Route(Parse Input)
app.post('/send', async (req, res) => {
  const { message, history = [] } = req.body;
  if (!message) return res.status(400).json({ error: 'No message provided' });

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    const messages = [
      { role: 'user', parts: [{ text: 'You are a helpful assistant.' }] },
      ...history.map(msg => ({ role: msg.role, parts: [{ text: msg.content }] })),
      { role: 'user', parts: [{ text: message }] }
    ];
    const response = await axios.post( 
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent
?key=${apiKey}`, 
      { 
        contents: messages, 
        generationConfig: { maxOutputTokens: 150 } 
      }, 
      { headers: { 'Content-Type': 'application/json' } } 
    ); 
    const reply = response.data.candidates[0].content.parts[0].text;

    //Store in mysql..
    await pool.query('INSERT INTO messages (user_message, bot_reply) VALUES (?, ?)', [message, reply]); 
    res.json({ reply }); 
  } catch (err) { 
    res.status(500).json({ error: 'API or DB failed: ' + (err.response?.status || err.message) }); 
  } 
});

//Start Server
app.listen(3000, () => console.log('Server running on http://localhost:3000'));


//secure the app with helmet
// if (message.length > 1000) {
//   return res.status(400).json({ error: 'Message too long' });
// }