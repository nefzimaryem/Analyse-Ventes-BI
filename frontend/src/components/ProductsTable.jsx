import React from 'react';
import { formatCurrency } from '../services/api';

function ProductsTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="table-container">
      <h2>📋 Top Produits</h2>
      <table>
        <thead>
          <tr>
            <th>Produit</th>
            <th>Catégorie</th>
            <th>Quantité Vendue</th>
            <th>Revenu Total</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td><strong>{item.nom}</strong></td>
              <td>{item.categorie}</td>
              <td>{item.quantite_vendue}</td>
              <td><strong>{formatCurrency(item.revenue_total)}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductsTable;

