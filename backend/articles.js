const express = require('express');
const router = express.Router();
const db = require('../database');

// Fonction de validation de la date
function isValidDate(dateStr) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  return regex.test(dateStr);
}

// Fonction de validation de l'ID
function isValidId(id) {
  return Number.isInteger(Number(id)) && Number(id) > 0;
}
/**
 * @swagger
 * /api/articles:
 *   post:
 *     summary: Créer un article
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               titre:
 *                 type: string
 *               contenu:
 *                 type: string
 *               auteur:
 *                 type: string
 *               date_article:
 *                 type: string
 *               categorie:
 *                 type: string
 *               tags:
 *                 type: string
 *     responses:
 *       201:
 *         description: Article créé
 *       400:
 *         description: Données invalides
 */

// POST /api/articles → Créer un article
router.post('/', (req, res) => {
  const { titre, contenu, auteur, date_article, categorie, tags } = req.body;

  // Validations
  if (!titre || !contenu || !auteur || !date_article) {
    return res.status(400).json({ message: 'titre, contenu, auteur et date_article sont obligatoires' });
  }
  if (titre.length < 3) {
    return res.status(400).json({ message: 'Le titre doit contenir au moins 3 caractères' });
  }
  if (contenu.length < 10) {
    return res.status(400).json({ message: 'Le contenu doit contenir au moins 10 caractères' });
  }
  if (!isValidDate(date_article)) {
    return res.status(400).json({ message: 'La date doit être au format YYYY-MM-DD' });
  }

  const sql = 'INSERT INTO articles (titre, contenu, auteur, date_article, categorie, tags) VALUES (?, ?, ?, ?, ?, ?)';
  db.query(sql, [titre, contenu, auteur, date_article, categorie, tags], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    res.status(201).json({ message: 'Article créé !', id: result.insertId });
  });
});
/**
 * @swagger
 * /api/articles:
 *   get:
 *     summary: Récupérer tous les articles
 *     responses:
 *       200:
 *         description: Liste des articles
 */

// GET /api/articles → Récupérer tous les articles
router.get('/', (req, res) => {
  db.query('SELECT * FROM articles', (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    res.status(200).json({ articles: results });
  });
});

// GET /api/articles/search?query=texte → Rechercher un article
router.get('/search', (req, res) => {
  const { query } = req.query;
  if (!query || query.trim() === '') {
    return res.status(400).json({ message: 'Le paramètre query est obligatoire' });
  }
  const sql = 'SELECT * FROM articles WHERE titre LIKE ? OR contenu LIKE ?';
  db.query(sql, [`%${query}%`, `%${query}%`], (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    res.status(200).json({ articles: results });
  });
});
/**
 * @swagger
 * /api/articles/{id}:
 *   get:
 *     summary: Récupérer un article par ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Article trouvé
 *       404:
 *         description: Article non trouvé
 */

// GET /api/articles/:id → Récupérer un article par ID
router.get('/:id', (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'ID invalide' });
  }
  db.query('SELECT * FROM articles WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    if (results.length === 0) return res.status(404).json({ message: 'Article non trouvé' });
    res.status(200).json(results[0]);
  });
});
/**
 * @swagger
 * /api/articles/{id}:
 *   put:
 *     summary: Modifier un article
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Article modifié
 *       404:
 *         description: Article non trouvé
 */


// PUT /api/articles/:id → Modifier un article
router.put('/:id', (req, res) => {
  const { id } = req.params;
  const { titre, contenu, categorie, tags } = req.body;

  if (!isValidId(id)) {
    return res.status(400).json({ message: 'ID invalide' });
  }
  if (!titre || !contenu) {
    return res.status(400).json({ message: 'titre et contenu sont obligatoires' });
  }
  if (titre.length < 3) {
    return res.status(400).json({ message: 'Le titre doit contenir au moins 3 caractères' });
  }
  if (contenu.length < 10) {
    return res.status(400).json({ message: 'Le contenu doit contenir au moins 10 caractères' });
  }

  const sql = 'UPDATE articles SET titre=?, contenu=?, categorie=?, tags=? WHERE id=?';
  db.query(sql, [titre, contenu, categorie, tags, id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Article non trouvé' });
    res.status(200).json({ message: 'Article modifié !' });
  });
});
/**
 * @swagger
 * /api/articles/{id}:
 *   delete:
 *     summary: Supprimer un article
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Article supprimé
 *       404:
 *         description: Article non trouvé
 */

// DELETE /api/articles/:id → Supprimer un article
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  if (!isValidId(id)) {
    return res.status(400).json({ message: 'ID invalide' });
  }
  db.query('DELETE FROM articles WHERE id = ?', [id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Erreur serveur', error: err });
    if (result.affectedRows === 0) return res.status(404).json({ message: 'Article non trouvé' });
    res.status(200).json({ message: 'Article supprimé !' });
  });
});

module.exports = router;