const API_BASE_URL = import.meta.env.DEV ? "/api" : "/api";

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
  }).format(amount);
};

export const fetchStats = async () => {
  const response = await fetch(`${API_BASE_URL}/stats`);
  if (!response.ok)
    throw new Error("Erreur lors du chargement des statistiques");
  return response.json();
};

export const fetchTrends = async () => {
  const response = await fetch(`${API_BASE_URL}/sales/trends`);
  if (!response.ok) throw new Error("Erreur lors du chargement des tendances");
  return response.json();
};

export const fetchProducts = async () => {
  const response = await fetch(`${API_BASE_URL}/sales/by-product`);
  if (!response.ok) throw new Error("Erreur lors du chargement des produits");
  return response.json();
};

export const fetchEmployees = async () => {
  const response = await fetch(`${API_BASE_URL}/sales/by-employee`);
  if (!response.ok) throw new Error("Erreur lors du chargement des employés");
  return response.json();
};

export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/sales/by-product`);
  if (!response.ok) throw new Error("Erreur lors du chargement des catégories");
  const data = await response.json();

  // Group by category
  const grouped = {};
  data.forEach((item) => {
    if (!grouped[item.categorie]) {
      grouped[item.categorie] = {
        categorie: item.categorie,
        revenue_total: 0,
        quantite_vendue: 0,
      };
    }
    grouped[item.categorie].revenue_total += parseFloat(item.revenue_total);
    grouped[item.categorie].quantite_vendue += parseInt(item.quantite_vendue);
  });

  return Object.values(grouped).sort(
    (a, b) => b.revenue_total - a.revenue_total
  );
};
