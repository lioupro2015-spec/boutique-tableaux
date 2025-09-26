let panier = JSON.parse(localStorage.getItem("panier")) || [];

function ajouterAuPanier(nom, prix) {
  panier.push({nom, prix});
  localStorage.setItem("panier", JSON.stringify(panier));
  alert(nom + " ajouté au panier !");
}
