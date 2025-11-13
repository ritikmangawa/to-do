const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./tasks.db'); // FIXED: your real DB name

// This is a TOOL for server.js to use
function getAllTasks(callback) {
  db.all("SELECT * FROM tasks", [], (err, rows) => { // FIXED: your real table
    if (err) {
      callback(err, null); // If error, send error
    } else {
      callback(null, rows); // If success, send tasks
    }
  });
}

module.exports = { getAllTasks }; // This EXPORTS the tool