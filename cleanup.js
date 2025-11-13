const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./tasks.db');

// Delete garbage tasks
db.run("DELETE FROM tasks WHERE text = 'to do'", (err) => {
  if (err) console.log("Delete error:", err);
  else console.log("Deleted duplicate tasks");
});

// Add real tasks
const realTasks = ['Buy groceries', 'Finish DSA revision', 'Deploy project'];
realTasks.forEach(task => {
  db.run("INSERT INTO tasks (text) VALUES (?)", [task], (err) => {
    if (err) console.log("Insert error:", err);
    else console.log("Added:", task);
  });
});

db.close();