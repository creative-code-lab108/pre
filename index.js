




// بيانات المنتجات
const products = [
    {
        id: 1,
        name: "لوز محمص",
        image: "https://www.health.com/thmb/xklPFBrlPpwcHND_ov5EZwLHAwc=/2000x0/filters:no_upscale():max_bytes(150000):strip_icc()/almonds-GettyImages-683814187-2000-44a06e730fac4c60a10cbb5f9642b589.jpg",
        weights: ["250 جرام", "500 جرام", "1 كيلو"],
        prices: [125, 250, 500],
        category: "ياميش"
    },
    {
        id: 2,
        name: "كاجو ني",
        image: "https://img.youm7.com/ArticleImgs/2019/1/28/161578-%D8%A7%D9%84%D9%83%D8%A7%D8%AC%D9%88.jpg",
weights: ["250 جرام", "500 جرام", "1 كيلو"],
        prices: [150, 300, 600],
        category: "المكسرات"
    },
    {
        id: 3,
        name: "تمر مجدول ",
        image: "https://cdn.salla.sa/ezEVa/Ixg0KIbkXt2Dhmu1Gy3HXEZPotYUN5hZHdDcMBfl.jpg",
        weights: ["250 جرام", "500 جرام", "1 كيلو"],
        prices: [90, 180, 360],
        category: "التمور"
    },
    {
        id: 4,
        name: " مقرمشات كونو",
        image: "https://cdnprod.mafretailproxy.com/sys-master-root/hfa/h91/14072748539934/446944_main.jpg_480Wx480H",
        weights: ["250 جرام", "500 جرام", "1 كيلو"],
        prices: [40, 75, 150],
        category: "المقرمشات"
    }
];

let cart = [];

// دالة مساعدة للحصول على صورة القسم
function getCategoryImage(category) {
    const catProduct = products.find(p => p.category === category);
    return catProduct ? catProduct.image : 'default-image.jpg';
}

// عرض الأقسام بشكل جديد
function displayCategoriesGrid() {
    const productsDiv = document.getElementById("products");
    const uniqueCategories = [...new Set(products.map(p => p.category))];
    
    productsDiv.innerHTML = `
        
            ${uniqueCategories.map(category => `
                <div class="category-box" onclick="filterProducts('${category}')">
                    <div class="category-overlay"></div>
                    <img src="${getCategoryImage(category)}" alt="${category}">
                    <h3>${category}</h3>
                    <div class="category-products-count">
                        ${products.filter(p => p.category === category).length} منتجات
                    </div>
                </div>
            `).join('')}
        
    `;
}

// عرض المنتجات
function displayProducts(productsToShow = products) {
    const productsDiv = document.getElementById("products");
    productsDiv.innerHTML = "";

    if (productsToShow.length === 0) {
        productsDiv.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>لا توجد منتجات متاحة</p>
            </div>
        `;
        return;
    }

    productsToShow.forEach(product => {
        let weightsHTML = product.weights.map((weight, index) => 
            `<option value="${index}">${weight} - ${product.prices[index]} جنيه</option>`
        ).join('');

        productsDiv.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" class="product-img" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <select id="weight-${product.id}">
                        ${weightsHTML}
                    </select>
                    <button onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> أضف للسلة
                    </button>
                </div>
            </div>
        `;
    });
}

// تصفية المنتجات حسب القسم
function filterProducts(category) {
    if (!category || category === "الكل") {
        displayCategoriesGrid();
        return;
    }
    
    if (category === "كل المنتجات") {
        displayProducts(products);
        return;
    }
    
    const filteredProducts = products.filter(product => product.category === category);
    displayProducts(filteredProducts);
    
    document.querySelectorAll('.nav-links li a').forEach(link => {
        link.classList.remove('active');
    });
    event.target.classList.add('active');
}

// إضافة للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const weightSelect = document.getElementById(`weight-${productId}`);
    const selectedIndex = weightSelect.value;
    
    cart.push({
        id: product.id,
        name: product.name,
        weight: product.weights[selectedIndex],
        price: product.prices[selectedIndex]
    });
    
    updateCart();
    
    const button = weightSelect.nextElementSibling;
    button.innerHTML = '<i class="fas fa-check"></i> تمت الإضافة';
    button.style.backgroundColor = '#4CAF50';
    
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-cart-plus"></i> أضف للسلة';
        button.style.backgroundColor = '';
    }, 1500);
}

// تحديث السلة
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");
    
    cartItems.innerHTML = "";
    let total = 0;
    
    cart.forEach((item, index) => {
        cartItems.innerHTML += `
            <li>
                <span>${item.name} (${item.weight})</span>
                <span>
                    ${item.price} جنيه 
                    <button onclick="removeItem(${index})" class="remove-btn">
                        <i class="fas fa-trash"></i>
                    </button>
                </span>
            </li>
        `;
        total += item.price;
    });
    
    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

// حذف عنصر من السلة
function removeItem(index) {
    cart.splice(index, 1);
    updateCart();
}

// فتح/إغلاق السلة
function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('active');
    document.getElementById('cart-overlay').classList.toggle('active');
}

// فتح نموذج العميل
function sendOrder() {
    if (cart.length === 0) {
        alert("السلة فارغة! أضف منتجات أولاً");
        return;
    }
    
    document.getElementById('customer-modal').classList.add('active');
}

// إغلاق النموذج
function closeModal() {
    document.getElementById('customer-modal').classList.remove('active');
}

// إرسال الطلب عبر واتساب
function submitForm(event) {
    event.preventDefault();
    
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const address = document.getElementById('address').value;
    const notes = document.getElementById('notes').value;
    
    // التحقق من رقم الهاتف
    if (!/^01[0-9]{9}$/.test(phone)) {
        alert("رقم الهاتف يجب أن يكون 11 رقماً ويبدأ بـ 01");
        return;
    }
    
    let orderText = "🎉 طلبية جديدة من متجر المكسرات 🎉\n\n";
    orderText += `👤 **العميل**: ${name}\n`;
    orderText += `📱 **الهاتف**: ${phone}\n`;
    orderText += `📍 **العنوان**: ${address}\n\n`;
    orderText += "🛒 **المنتجات**:\n";
    
    cart.forEach(item => {
        orderText += `- ${item.name} (${item.weight}): ${item.price} جنيه\n`;
    });
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    orderText += `\n💰 **الإجمالي**: ${total} جنيه\n`;
    
    if (notes) {
        orderText += `\n📝 **الملاحظات**: ${notes}\n`;
    }
    
    orderText += "\nشكراً لثقتكم بنا ❤️";
    
    const phoneNumber = "201210287048"; // استبدل برقمك
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(orderText)}`;
    
    window.open(whatsappUrl, "_blank");
    
    // إغلاق النموذج وتفريغ السلة
    closeModal();
    cart = [];
    updateCart();
    
    // إظهار رسالة نجاح
    alert("تم إرسال طلبك بنجاح! سنتصل بك قريباً لتأكيد التفاصيل.");
}

// تشغيل الموقع
window.onload = function() {
    displayProducts();
    
    // إغلاق السلة عند النقر خارجها
    document.getElementById('cart-overlay').addEventListener('click', toggleCart);
};


// Get elements
const menuBtn = document.getElementById('menuBtn');
const menuIcon = document.getElementById('menuIcon');
const navLinks = document.getElementById('navLinks');

// Toggle mobile menu
function toggleMenu() {
    navLinks.classList.toggle('active');
    
    // Change icon
    if (navLinks.classList.contains('active')) {
        menuIcon.classList.remove('fa-bars');
        menuIcon.classList.add('fa-times');
    } else {
        menuIcon.classList.remove('fa-times');
        menuIcon.classList.add('fa-bars');
    }
}

// Event listeners
menuBtn.addEventListener('click', toggleMenu);

// Close menu when clicking outside on mobile
document.addEventListener('click', function(event) {
    if (window.innerWidth <= 992 && 
        !event.target.closest('.nav-container') && 
        !event.target.closest('.menu-btn') &&
        navLinks.classList.contains('active')) {
        toggleMenu();
    }
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 992) {
            toggleMenu();
        }
    });
});




// دالة البحث الفوري المحدثة
function liveSearch() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(searchTerm) || 
        product.category.toLowerCase().includes(searchTerm)
    );
    displayFilteredProducts(filteredProducts);
}

// دالة عرض المنتجات المحدثة
function displayFilteredProducts(filteredProducts) {
    const productsDiv = document.getElementById("products");
    productsDiv.innerHTML = "";

    if (filteredProducts.length === 0) {
        productsDiv.innerHTML = `
            <div class="no-results">
                <i class="fas fa-search"></i>
                <p>لا توجد نتائج مطابقة للبحث</p>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        let weightsHTML = product.weights.map((weight, index) => 
            `<option value="${index}">${weight} - ${product.prices[index]} جنيه</option>`
        ).join('');

        productsDiv.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" class="product-img" alt="${product.name}">
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <select id="weight-${product.id}">
                        ${weightsHTML}
                    </select>
                    <button onclick="addToCart(${product.id})">
                        <i class="fas fa-cart-plus"></i> أضف للسلة
                    </button>
                </div>
            </div>
        `;
    });
}

// دالة مسح البحث
function clearSearch() {
    document.getElementById('searchInput').value = '';
    displayProducts(products); // عرض جميع المنتجات
}

// عدل دالة displayProducts الأصلية
function displayProducts(productsToShow = products) {
    displayFilteredProducts(productsToShow);
}

// تشغيل الموقع
window.onload = function() {
    displayCategoriesGrid(); // عرض الأقسام عند التحميل
    
    // إغلاق السلة عند النقر خارجها
    document.getElementById('cart-overlay').addEventListener('click', toggleCart);
};














