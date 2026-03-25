const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'bloguser',
  password: 'Blog@2026#Secure',        // mettez votre mot de passe MySQL si vous en avez un
  database: 'blog_db'
});

db.connect((err) => {
  if (err) {
    console.error('Erreur de connexion à MySQL :', err);
    return;
  }
  console.log('Connecté à MySQL !');
});

module.exports = db;