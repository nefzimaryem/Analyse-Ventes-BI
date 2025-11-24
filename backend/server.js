const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3000;
const isProduction = process.env.NODE_ENV === 'production';
const FRONT_DIST_PATH = path.join(__dirname, '..', 'frontend', 'dist');

// Middleware
app.use(cors());
app.use(express.json());

// API: Chiffre d'affaires total
app.get('/api/revenue/total', async (req, res) => {
    try {
        const [rows] = await db.execute(
            'SELECT SUM(quantite * prix_vente) as total_revenue FROM ventes'
        );
        res.json({
            total_revenue: parseFloat(rows[0].total_revenue || 0).toFixed(2)
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// API: Ventes par produit
app.get('/api/sales/by-product', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                p.id,
                p.nom,
                p.categorie,
                SUM(v.quantite) as quantite_vendue,
                SUM(v.quantite * v.prix_vente) as revenue_total
            FROM ventes v
            JOIN produits p ON v.produit_id = p.id
            GROUP BY p.id, p.nom, p.categorie
            ORDER BY revenue_total DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// API: Ventes par employé
app.get('/api/sales/by-employee', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                e.id,
                CONCAT(e.prenom, ' ', e.nom) as nom_complet,
                COUNT(v.id) as nombre_ventes,
                SUM(v.quantite) as quantite_vendue,
                SUM(v.quantite * v.prix_vente) as revenue_total
            FROM ventes v
            JOIN employes e ON v.employe_id = e.id
            GROUP BY e.id, e.prenom, e.nom
            ORDER BY revenue_total DESC
        `);
        res.json(rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// API: Tendances des ventes par mois
app.get('/api/sales/trends', async (req, res) => {
    try {
        const [rows] = await db.execute(`
            SELECT 
                DATE_FORMAT(date_vente, '%Y-%m') as mois,
                DATE_FORMAT(date_vente, '%M %Y') as mois_formatte,
                COUNT(v.id) as nombre_ventes,
                SUM(v.quantite) as quantite_vendue,
                SUM(v.quantite * v.prix_vente) as revenue_total
            FROM ventes v
            GROUP BY DATE_FORMAT(date_vente, '%Y-%m'), DATE_FORMAT(date_vente, '%M %Y')
            ORDER BY mois ASC
        `);
        res.json(rows);
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// API: Statistiques générales
app.get('/api/stats', async (req, res) => {
    try {
        const [totalRevenue] = await db.execute(
            'SELECT SUM(quantite * prix_vente) as total FROM ventes'
        );
        const [totalSales] = await db.execute(
            'SELECT COUNT(*) as total FROM ventes'
        );
        const [totalProducts] = await db.execute(
            'SELECT COUNT(DISTINCT produit_id) as total FROM ventes'
        );
        const [totalEmployees] = await db.execute(
            'SELECT COUNT(DISTINCT employe_id) as total FROM ventes'
        );

        res.json({
            total_revenue: parseFloat(totalRevenue[0].total || 0).toFixed(2),
            total_sales: totalSales[0].total,
            total_products: totalProducts[0].total,
            total_employees: totalEmployees[0].total
        });
    } catch (error) {
        console.error('Erreur:', error);
        res.status(500).json({ error: 'Erreur serveur' });
    }
});

// Servir l'application React en production
if (isProduction) {
    app.use(express.static(FRONT_DIST_PATH));

    app.get('*', (req, res) => {
        res.sendFile(path.join(FRONT_DIST_PATH, 'index.html'));
    });
}

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    if (!isProduction) {
        console.log('📱 Frontend React: http://localhost:5173');
    }
});
