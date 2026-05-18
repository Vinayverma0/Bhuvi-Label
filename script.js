// ==========================================================================
// 1. GLOBAL VARIABLES & STATE (Website Ki Memory)
// ==========================================================================
let cart = [];
let totalAmount = 0;
let currentOrderAmount = 0;

// Customer ki details store karne ke liye object
let customerDetails = {
    name: '',
    phone: '',
    address: '',
    city: '',
    pincode: ''
};

// ==========================================================================
// 2. CART LOGIC (Cart me Product Jodna aur Hatana)
// ==========================================================================

// Product ko cart mein add karne ke liye
function addToCart(name, price) {
    cart.push({ productName: name, productPrice: price });
    totalAmount += price;
    updateCartUI();
    
    // Product add hote hi cart sidebar right side se andar slide karega
    document.getElementById('cart-sidebar').classList.add('open');
}

// Product ko cart se remove karne ke liye
function removeFromCart(index) {
    totalAmount -= cart[index].productPrice;
    cart.splice(index, 1);
    updateCartUI();
}

// Cart ke layout aur count ko screen par live update karna
function updateCartUI() {
    const cartItemsElement = document.getElementById('cart-items');
    const cartCountElement = document.getElementById('cart-count');
    const cartTotalElement = document.getElementById('cart-total-price');
    
    // Purani list clear karein
    cartItemsElement.innerHTML = ''; 
    
    // Nayi list banayein
    cart.forEach((item, index) => {
        cartItemsElement.innerHTML += `
            <div class="cart-item" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; border-bottom: 1px solid #eee; padding-bottom: 5px;">
                <div>
                    <span style="font-weight: 500; display:block; color:#333; text-align: left; font-size:13px;">${item.productName}</span>
                    <span style="color: #b12704; font-size: 14px; font-weight: bold; display:block; text-align: left;">₹${item.productPrice}</span>
                </div>
                <button onclick="removeFromCart(${index})" style="background: #f5f5f5; border: 1px solid #ccc; padding: 3px 8px; border-radius: 4px; cursor: pointer; font-size: 12px; color:#555; flex-shrink: 0;">Remove</button>
            </div>
        `;
    });
    
    // Badge count aur total price text update karein
    cartCountElement.innerText = cart.length;
    cartTotalElement.innerText = totalAmount;
}

// Cart sidebar ko kholne aur band karne ke liye (Toggle)
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}


// ==========================================================================
// 3. FLOW CONTROLLER (Checkout aur Buy Now Handle Karna)
// ==========================================================================

// Jab cart sidebar se "Proceed to Checkout" par click ho
function openCheckoutModal() {
    if (cart.length === 0) { 
        alert("Aapka cart khaali hai! Kripya pehle koi product add karein."); 
        return; 
    }
    currentOrderAmount = totalAmount;
    openOrderModal();
}

// Jab product card ke "Buy Now" button par click ho
function buyNow(name, price) {
    currentOrderAmount = price;
    openOrderModal();
}

// Modal open karne ka common system
function openOrderModal() {
    // Har baar naya form reset hoga
    document.getElementById('order-form').reset();
    
    // Pehle Delivery form dikhana hai, Scanner ko shuru me chhupana hai
    document.getElementById('form-section').style.display = "block";
    document.getElementById('payment-section').style.display = "none";
    
    // Modal ko screen par pop-up show karna
    document.getElementById('order-modal').style.display = "flex";
}

// Pop-up modal ko band karne ke liye (X cross dabane par)
function closeCheckoutModal() {
    document.getElementById('order-modal').style.display = "none";
}


// ==========================================================================
// 4. ORDER FORM SUBMISSION -> SEEDHE SCANNER OPEN (WhatsApp Blocked ❌)
// ==========================================================================

function handleOrderSubmit(event) {
    event.preventDefault(); // Page reload hone se rokna
    
    // Saare textboxes se data uthakar memory mein save karna
    const inputs = document.querySelectorAll('#order-form .form-input');
    
    customerDetails.name = inputs[0].value;
    customerDetails.phone = inputs[1].value;
    customerDetails.address = inputs[2].value;
    customerDetails.city = inputs[3].value;
    customerDetails.pincode = inputs[4].value;

    // 1. Form wale inner section ko chhupao
    document.getElementById('form-section').style.display = "none";
    
    // 2. Scanner payment section ko modal ke andar hi show karo
    document.getElementById('payment-section').style.display = "block";
    
    // 3. Scanner ke upar live price amount display karwana
    document.getElementById('modal-amount').innerText = "₹" + currentOrderAmount;
}


// ==========================================================================
// 5. FINAL PAYMENT DONE -> GREEN TICK & SUCCESS RECEIPT ANIMATION
// ==========================================================================

// Jab customer QR code scan karke "Confirm Payment" button daba dega
function confirmOrder(method) {
    // 1. Main payment/scanner modal band karo
    closeCheckoutModal();

    const summaryBox = document.getElementById('order-summary-box');
    
    // Clean Address formatting
    let fullAddress = `${customerDetails.address}, ${customerDetails.city} - ${customerDetails.pincode}`;

    // 2. Success window ke andar customer ka real bill automatic design karna
    summaryBox.innerHTML = `
        <p style="text-align:left; margin: 5px 0;"><strong>👤 Name:</strong> ${customerDetails.name}</p>
        <p style="text-align:left; margin: 5px 0;"><strong>📞 Phone:</strong> ${customerDetails.phone}</p>
        <p style="text-align:left; margin: 5px 0;"><strong>📍 Address:</strong> ${fullAddress}</p>
        <hr style="border: 0; border-top: 1px solid #eee; margin: 10px 0;">
        <p style="text-align:left; margin: 5px 0;"><strong>💰 Total Amount Paid:</strong> <span style="color:#b12704; font-weight:bold;">₹${currentOrderAmount}</span></p>
        <p style="text-align:left; margin: 5px 0;"><strong>💳 Status:</strong> Pending Owner Approval</p>
    `;

    // 3. Green Animated Success Modal (Tick Mark) ko open karna
    document.getElementById('success-modal').style.display = "flex";
}

// Jab customer success window ka "Continue Shopping" button dabaye
function closeSuccessModal() {
    document.getElementById('success-modal').style.display = "none";
    resetCart(); // Cart bilkul fresh clear ho jayega
}

// Shopping poori hone ke baad memory saaf karna
function resetCart() {
    cart = [];
    totalAmount = 0;
    currentOrderAmount = 0;
    updateCartUI();
    document.getElementById('cart-sidebar').classList.remove('open');
}


// ==========================================================================
// 6. REAL EMAIL CONTACT US FORM HANDLER (Direct To Bhuviverma809@gmail.com)
// ==========================================================================
function handleContactSubmit(event) {
    event.preventDefault(); // Page reload block karna
    
    const form = document.getElementById('footer-contact-form');
    const submitBtn = document.getElementById('contact-submit-btn');
    const successAlert = document.getElementById('contact-success-msg');
    
    submitBtn.innerText = "Sending Message...";
    submitBtn.disabled = true;

    // Form data collect karke Web3Forms API ko mail push karna
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
    .then(async (response) => {
        if (response.status == 200) {
            successAlert.innerText = "Thank you! Your message has been sent directly to our email. 📨";
            successAlert.style.display = "block";
            form.reset();
        } else {
            successAlert.innerText = "Something went wrong. Please try again.";
            successAlert.style.display = "block";
        }
    })
    .catch(error => {
        console.log(error);
        successAlert.innerText = "Network error. Please try again.";
        successAlert.style.display = "block";
    })
    .then(() => {
        submitBtn.innerText = "Send Message";
        submitBtn.disabled = false;
        
        setTimeout(function() {
            successAlert.style.display = "none";
        }, 5000);
    });
}
// ==========================================================================
// ABOUT & CONTACT POP-UP MODAL CONTROLLERS
// ==========================================================================

// About Pop-up kholne ke liye
function openAboutModal() {
    document.getElementById('about-modal').style.display = "flex";
}

// About Pop-up band karne ke liye
function closeAboutModal() {
    document.getElementById('about-modal').style.display = "none";
}

// Contact Pop-up kholne ke liye
function openContactModal() {
    document.getElementById('contact-modal').style.display = "flex";
}

// Contact Pop-up band karne ke liye
function closeContactModal() {
    document.getElementById('contact-modal').style.display = "none";
}

// Modal ke bahar click hone par automatic band ho jaye (Optional Feature)
window.onclick = function(event) {
    const aboutM = document.getElementById('about-modal');
    const contactM = document.getElementById('contact-modal');
    const checkoutM = document.getElementById('order-modal');
    
    if (event.target == aboutM) { aboutM.style.display = "none"; }
    if (event.target == contactM) { contactM.style.display = "none"; }
    if (event.target == checkoutM) { checkoutM.style.display = "none"; }
}