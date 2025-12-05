const sqlite3 = require('sqlite3').verbose();

// Apri il database (se non esiste, verrà creato)
const db = new sqlite3.Database('./users.db');

// Aggiungi un nuovo utente
db.run("INSERT INTO users (username, email, password) VALUES (?, ?, ?)", ['giovanni', 'giovanni@example.com', 'password789'], function(err) {
  if (err) {
    console.error("Errore nell'inserimento:", err.message);
  } else {
    console.log(`Utente aggiunto con ID ${this.lastID}`);
  }
});

// Leggi tutti gli utenti
db.all("SELECT * FROM users", [], (err, rows) => {
  if (err) {
    throw err;
  }
  rows.forEach((row) => {
    console.log(`${row.id}: ${row.username} - ${row.email}`);
  });
});

// Chiudi il database
db.close();