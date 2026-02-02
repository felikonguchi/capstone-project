function filterProducts() {
let input = document.getElementById('search').value.toLowerCase();
let products = document.querySelectorAll('#productList .card');


products.forEach(product => {
let name = product.getAttribute('data-name');
product.style.display = name.includes(input) ? 'block' : 'none';
});
}


function validateForm() {
let name = document.getElementById('name').value;
let email = document.getElementById('email').value;
let password = document.getElementById('password').value;


if (password.length < 6) {
alert('Password must be at least 6 characters');
return false;
}


document.cookie = "registeredUser=" + name + "; max-age=86400";
alert('Registration successful');
return true;
}