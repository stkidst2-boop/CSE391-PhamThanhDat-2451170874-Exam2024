import { products } from '../data/data.js';
const productTableBody = document.getElementById('productTableBody');
const productForm = document.getElementById('productForm');
const formatCurrency = value => new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
}).format(value);

const renderProducts = () => {
    productTableBody.innerHTML = products.map((product, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>${formatCurrency(product.price)}</td>
      <td>${product.status}</td>
    </tr>
  `).join('');
};

productForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.getElementById('productName').value.trim();
    const category = document.getElementById('productCategory').value;
    const price = Number(document.getElementById('productPrice').value);
    const status = document.getElementById('productStatus').value;

    if (!name || !category || !price) {
        return;
    }

    products.push({
        id: products.length + 1,
        name,
        category,
        price,
        status,
    });

    renderProducts();
    productForm.reset();
});

renderProducts();
