const state = {
  products: [
    { id: 1, name: "product 1", price: 200 },
    { id: 2, name: "product 2", price: 300 },
    { id: 3, name: "product 3", price: 400 },
  ],
  count: 0,
};

const updateCart = () => {
  const counter = document.getElementById("cart-count");
  counter.innerText = state.count;
};

const addProducts = () => {
  const productList = document.getElementById("product-list");

  productList.innerHTML = state.products.map(
    (product) =>
      `<div class=product-card>
   <h3>${product.name}</h3>
   <p> ${product.price}</p>
   <button onclick="addToCart(${product.id})">Add to Cart</button>
   </div>`,
  );
};

const addToCart = () => {
  state.count++;
  updateCart();
};

addProducts();
updateCart();
