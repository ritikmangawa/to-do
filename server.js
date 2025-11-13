const express = require('express');
const app = express();
const database = require('./database');

// THIS LINE: Serve files from "public" folder
app.use(express.static('public'));

// Your API route
app.get('/tasks', (req, res) => {
  database.getAllTasks((err, tasks) => {
    if (err) res.send('Error loading tasks');
    else res.json(tasks);
  });
});

app.listen(3000, () => { console.log('Server is running on 3000'); });