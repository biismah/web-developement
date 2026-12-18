
let cart = JSON.parse(sessionStorage.getItem("cart")) || [];


function saveCart() {
    sessionStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartCount() {

    let count = cart.reduce(function(total, item) {
        return total + item.quantity;
    }, 0);

    let cartCount = document.getElementById("cart-count");

    if (cartCount) {
        cartCount.innerText = count;
    }
}


function addToCart(product, quantity) {

    let existingProduct = cart.find(function(item) {
        return item.id === product.id;
    });

    if (existingProduct) {
        existingProduct.quantity += quantity;
    } else {
        product.quantity = quantity;
        cart.push(product);
    }

    saveCart();
    updateCartCount();

    alert("Product added to cart!");
}


fetch("products.json")
    .then(function(response) {
        return response.json();
    })
    .then(function(products) {

let productList = document.getElementById("product-list");

if (productList) {

products.forEach(function(product) {
productList.innerHTML += `<div class="col">
                        <div class="product-card">

 <a href="product.html"><img src="${product.image}"    alt="${product.name}"></a>
<h3>${product.name}</h3>
<p>PKR ${product.price.toLocaleString()}</p>
<button type="button" class="add-button"
data-product-id="${product.id}">ADD TO CART </button>
 </div></div>
                `; });
        }

        
 let addButtons = document.querySelectorAll( ".add-button, .product-button" );
addButtons.forEach(function(button) {

button.addEventListener("click", function() {

let productId = Number(button.dataset.productId);
let selectedProduct = products.find(function(product) {
return product.id === productId;
 });
let quantity = 1;
let quantityInput = document.getElementById("qty");
 if (quantityInput) {
quantity = Number(quantityInput.value);
if (quantity < 1 || quantity > 10 || !Number.isInteger(quantity)) {
alert("Please enter a quantity between 1 and 10.");
return;
 }
 }
addToCart({...selectedProduct}, quantity);

            });
        });

    })
    .catch(function(error) {
        console.log("Error loading products:", error);
    });



function displayCart() {
 let cartItems = document.getElementById("cart-items");
if (!cartItems) {
        return;
    }

 if (cart.length === 0) {
cartItems.innerHTML = "<p>Your cart is empty.</p>";
} else {

    
cartItems.innerHTML = cart.map(function(item) {
return `
<div class="cart-item">
<img src="${item.image}" alt="${item.name}">
<div class="cart-details">
<h3>${item.name}</h3>
<p>Price: PKR ${item.price.toLocaleString()}</p>
<label>Quantity:</label>
<input type="number" class="cart-quantity"  data-product-id="${item.id}" value="${item.quantity}" min="1" max="10">

    <button class="remove-button"
 data-remove-id="${item.id}">
    Remove
    </button>


    </div>

 <p class="item-total">
  PKR ${(item.price * item.quantity).toLocaleString()}
</p>

</div>
            `;
 }).join("");
    }


    let total = cart.reduce(function(sum, item) {
        return sum + (item.price * item.quantity);
    }, 0);

    document.getElementById("cart-total").innerText =
        total.toLocaleString();

    updateCartCount();
}


document.addEventListener("change", function(event) {

    if (event.target.classList.contains("cart-quantity")) {

        let productId = Number(event.target.dataset.productId);
        let newQuantity = Number(event.target.value);

        if (newQuantity < 1 || newQuantity > 10 || !Number.isInteger(newQuantity)) {
            alert("Quantity must be between 1 and 10.");
            displayCart();
            return;
        }

        let product = cart.find(function(item) {
            return item.id === productId;
        });

        if (product) {
            product.quantity = newQuantity;
        }

        saveCart();
        displayCart();
    }
});


document.addEventListener("click", function(event) {

    if (event.target.classList.contains("remove-button")) {

        let productId = Number(event.target.dataset.removeId);

    
        cart = cart.filter(function(item) {
            return item.id !== productId;
        });

        saveCart();
        displayCart();
    }
});


let checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {

    checkoutForm.addEventListener("submit", function(event) {

        event.preventDefault();

        let name = document.getElementById("name").value.trim();
        let email = document.getElementById("email").value.trim();
        let phone = document.getElementById("phone").value.trim();
        let address = document.getElementById("address").value.trim();

        let valid = true;


        document.querySelectorAll(".error").forEach(function(error) {
            error.innerText = "";
        });

    
        if (name === "") {
            document.getElementById("name-error").innerText =
                "Please enter your name.";
            valid = false;
        }

        
        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            document.getElementById("email-error").innerText =
                "Please enter a valid email address.";
            valid = false;
        }

        
        let phonePattern = /^(03\d{9}|\+923\d{9})$/;

        if (!phonePattern.test(phone)) {
            document.getElementById("phone-error").innerText =
                "Enter a valid number, e.g. 03001234567.";
            valid = false;
        }

    
        if (address === "") {
            document.getElementById("address-error").innerText =
                "Please enter your delivery address.";
            valid = false;
        }

    
        if (cart.length === 0) {
            alert("Your cart is empty. Please add a product first.");
            valid = false;
        }

        if (valid) {

            document.getElementById("order-message").innerText =
                "Thank you! Your order has been placed successfully.";

            cart = [];
            saveCart();
            updateCartCount();
            checkoutForm.reset();
        }

    });
}

updateCartCount();
displayCart();
