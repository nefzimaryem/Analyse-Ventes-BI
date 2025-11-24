import React from 'react';
import { formatCurrency } from '../services/api';

function EmployeesTable({ data }) {
  if (!data || data.length === 0) return null;

  return (
    <div className="table-container">
      <h2>👥 Performance des Employés</h2>
      <table>
        <thead>
          <tr>
            <th>Employé</th>
            <th>Nombre de Ventes</th>
            <th>Quantité Vendue</th>
            <th>Revenu Total</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr key={index}>
              <td><strong>{item.nom_complet}</strong></td>
              <td>{item.nombre_ventes}</td>
              <td>{item.quantite_vendue}</td>
              <td><strong>{formatCurrency(item.revenue_total)}</strong></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeesTable;

