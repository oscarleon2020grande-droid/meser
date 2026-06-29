import {
  db,
  collection,
  getDocs,
  addDoc
} from "./firebase.js";

// ================= DATOS =================
let cart = [];

const productsDiv = document.getElementById("products");
const cartDiv = document.getElementById("cart");
const ordersDiv = document.getElementById("orders");

// ================= PRODUCTOS =================
async function loadProducts() {
  const snap = await getDocs(collection(db, "productos"));

  let html = "";

  snap.forEach(doc => {
    const p = doc.data();

    html += `
      <button onclick="addToCart('${p.name}', ${p.price})">
        ${p.name} - $${p.price}
      </button>
    `;
  });

  productsDiv.innerHTML = html;
}

// ================= CARRITO =================
window.addToCart = function(name, price) {
  cart.push({ name, price, cantidad: 1 });
  renderCart();
};

function renderCart() {
  cartDiv.innerHTML = cart.length
    ? cart.map(p => `${p.name} - $${p.price}`).join("<br>")
    : "Carrito vacío";
}

// ================= ENVIAR PEDIDO =================
window.send = async function() {

  if (cart.length === 0) {
    alert("Carrito vacío");
    return;
  }

  const mesa = document.getElementById("mesa").value;

  let total = cart.reduce((a, b) => a + b.price, 0);

  await addDoc(collection(db, "pedidos"), {
    mesa,
    mesero: "mesero",
    items: cart,
    total,
    status: "pendiente"
  });

  cart = [];
  renderCart();

  alert("Pedido enviado a cocina");
};

// ================= INICIO =================
loadProducts();
renderCart();