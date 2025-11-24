-- Base de données: marous
-- Création des tables pour l'analyse des ventes

CREATE DATABASE IF NOT EXISTS marous CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE marous;

-- Table des employés
CREATE TABLE IF NOT EXISTS employes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    prenom VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE,
    date_embauche DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des produits
CREATE TABLE IF NOT EXISTS produits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(200) NOT NULL,
    categorie VARCHAR(100),
    prix_unitaire DECIMAL(10, 2) NOT NULL,
    stock INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Table des ventes
CREATE TABLE IF NOT EXISTS ventes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employe_id INT NOT NULL,
    produit_id INT NOT NULL,
    quantite INT NOT NULL DEFAULT 1,
    prix_vente DECIMAL(10, 2) NOT NULL,
    date_vente DATE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employe_id) REFERENCES employes(id) ON DELETE CASCADE,
    FOREIGN KEY (produit_id) REFERENCES produits(id) ON DELETE CASCADE,
    INDEX idx_date_vente (date_vente),
    INDEX idx_employe (employe_id),
    INDEX idx_produit (produit_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Insertion de données d'exemple
INSERT INTO employes (nom, prenom, email, date_embauche) VALUES
('Dupont', 'Jean', 'jean.dupont@boutique.com', '2023-01-15'),
('Martin', 'Marie', 'marie.martin@boutique.com', '2023-02-20'),
('Bernard', 'Pierre', 'pierre.bernard@boutique.com', '2023-03-10'),
('Dubois', 'Sophie', 'sophie.dubois@boutique.com', '2023-04-05');

INSERT INTO produits (nom, categorie, prix_unitaire, stock) VALUES
('Ordinateur portable HP', 'Informatique', 899.99, 15),
('Souris Logitech', 'Périphériques', 29.99, 50),
('Clavier mécanique', 'Périphériques', 79.99, 30),
('Écran 27 pouces', 'Moniteurs', 299.99, 20),
('Imprimante Canon', 'Imprimantes', 199.99, 12),
('Webcam HD', 'Périphériques', 49.99, 40),
('Disque dur externe 1TB', 'Stockage', 89.99, 25),
('Tablette graphique', 'Périphériques', 149.99, 18),
('Casque audio', 'Audio', 69.99, 35),
('Câble HDMI', 'Accessoires', 14.99, 100);

-- Insertion de ventes d'exemple (derniers 6 mois)
INSERT INTO ventes (employe_id, produit_id, quantite, prix_vente, date_vente) VALUES

(1, 1, 1, 899.99, '2024-01-05'),
(2, 2, 3, 29.99, '2024-01-08'),
(1, 4, 1, 299.99, '2024-01-10'),
(3, 5, 2, 199.99, '2024-01-12'),
(2, 3, 1, 79.99, '2024-01-15'),
(1, 7, 2, 89.99, '2024-01-18'),
(4, 6, 1, 49.99, '2024-01-20'),
(3, 8, 1, 149.99, '2024-01-22'),
(2, 9, 2, 69.99, '2024-01-25'),
(1, 10, 5, 14.99, '2024-01-28'),


(2, 1, 2, 899.99, '2024-02-03'),
(1, 2, 4, 29.99, '2024-02-05'),
(3, 4, 1, 299.99, '2024-02-08'),
(4, 5, 1, 199.99, '2024-02-10'),
(2, 3, 2, 79.99, '2024-02-12'),
(1, 7, 1, 89.99, '2024-02-15'),
(3, 6, 3, 49.99, '2024-02-18'),
(2, 8, 1, 149.99, '2024-02-20'),
(4, 9, 1, 69.99, '2024-02-22'),
(1, 10, 8, 14.99, '2024-02-25'),


(3, 1, 1, 899.99, '2024-03-02'),
(2, 2, 5, 29.99, '2024-03-05'),
(1, 4, 2, 299.99, '2024-03-08'),
(4, 5, 2, 199.99, '2024-03-10'),
(3, 3, 1, 79.99, '2024-03-12'),
(2, 7, 3, 89.99, '2024-03-15'),
(1, 6, 2, 49.99, '2024-03-18'),
(4, 8, 1, 149.99, '2024-03-20'),
(3, 9, 3, 69.99, '2024-03-22'),
(2, 10, 10, 14.99, '2024-03-25'),


(4, 1, 2, 899.99, '2024-04-02'),
(3, 2, 6, 29.99, '2024-04-05'),
(2, 4, 1, 299.99, '2024-04-08'),
(1, 5, 1, 199.99, '2024-04-10'),
(4, 3, 2, 79.99, '2024-04-12'),
(3, 7, 2, 89.99, '2024-04-15'),
(2, 6, 4, 49.99, '2024-04-18'),
(1, 8, 2, 149.99, '2024-04-20'),
(4, 9, 2, 69.99, '2024-04-22'),
(3, 10, 12, 14.99, '2024-04-25'),


(1, 1, 3, 899.99, '2024-05-02'),
(4, 2, 7, 29.99, '2024-05-05'),
(3, 4, 2, 299.99, '2024-05-08'),
(2, 5, 3, 199.99, '2024-05-10'),
(1, 3, 3, 79.99, '2024-05-12'),
(4, 7, 4, 89.99, '2024-05-15'),
(3, 6, 5, 49.99, '2024-05-18'),
(2, 8, 2, 149.99, '2024-05-20'),
(1, 9, 4, 69.99, '2024-05-22'),
(4, 10, 15, 14.99, '2024-05-25'),


(2, 1, 2, 899.99, '2024-06-02'),
(1, 2, 8, 29.99, '2024-06-05'),
(4, 4, 3, 299.99, '2024-06-08'),
(3, 5, 2, 199.99, '2024-06-10'),
(2, 3, 4, 79.99, '2024-06-12'),
(1, 7, 5, 89.99, '2024-06-15'),
(4, 6, 6, 49.99, '2024-06-18'),
(3, 8, 3, 149.99, '2024-06-20'),
(2, 9, 5, 69.99, '2024-06-22'),
(1, 10, 18, 14.99, '2024-06-25');
