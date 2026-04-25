// Sample books data
const booksData = [
    {
        id: 1,
        title: 'The Midnight Library',
        author: 'Matt Haig',
        price: 14.99,
        rating: 4.5,
        category: 'fiction',
        cover: '📖'
    },
    {
        id: 2,
        title: 'A Brief History of Time',
        author: 'Stephen Hawking',
        price: 18.99,
        rating: 4.7,
        category: 'science',
        cover: '📚'
    },
    {
        id: 3,
        title: 'The Girl with the Dragon Tattoo',
        author: 'Stieg Larsson',
        price: 16.99,
        rating: 4.6,
        category: 'mystery',
        cover: '🔍'
    },
    {
        id: 4,
        title: 'The Midnight Library',
        author: 'Matt Haig',
        price: 14.99,
        rating: 4.5,
        category: 'fiction',
        cover: '📖'
    },
    {
        id: 5,
        title: 'Sapiens',
        author: 'Yuval Noah Harari',
        price: 19.99,
        rating: 4.8,
        category: 'history',
        cover: '🌍'
    },
    {
        id: 6,
        title: 'Outlander',
        author: 'Diana Gabaldon',
        price: 17.99,
        rating: 4.4,
        category: 'romance',
        cover: '💕'
    },
    {
        id: 7,
        title: 'The Name of the Wind',
        author: 'Patrick Rothfuss',
        price: 18.99,
        rating: 4.9,
        category: 'fantasy',
        cover: '✨'
    },
    {
        id: 8,
        title: 'Educated',
        author: 'Tara Westover',
        price: 17.99,
        rating: 4.7,
        category: 'science',
        cover: '🎓'
    },
    {
        id: 9,
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        price: 15.99,
        rating: 4.6,
        category: 'mystery',
        cover: '🔐'
    },
    {
        id: 10,
        title: 'Dune',
        author: 'Frank Herbert',
        price: 19.99,
        rating: 4.8,
        category: 'fantasy',
        cover: '🏜️'
    },
    {
        id: 11,
        title: 'It Ends with Us',
        author: 'Colleen Hoover',
        price: 14.99,
        rating: 4.5,
        category: 'romance',
        cover: '🌸'
    },
    {
        id: 12,
        title: 'Cosmos',
        author: 'Carl Sagan',
        price: 20.99,
        rating: 4.9,
        category: 'science',
        cover: '🌌'
    }
];

// State management
let cart = [];
let wishlist = [];
let currentFilter = 'all';

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadBooks('all');
    setupEventListeners();
    loadFromLocalStorage();
    updateCartCount();
    updateWishlistCount();
});

// Load books into the grid
function loadBooks(category) {
    const booksGrid = document.getElementById('booksGrid');
    const newArrivalsCarousel = document.getElementById('newArrivalsCarousel');
    
    let filteredBooks = category === 'all' 
        ? booksData 
        : booksData.filter(book => book.category === category);

    // Load bestsellers
    booksGrid.innerHTML = filteredBooks.map(book => createBookCard(book)).join('');
    
    // Load new arrivals (same data for demo)
    const newArrivals = booksData.slice(0, 6);
    newArrivalsCarousel.innerHTML = newArrivals.map(book => createBookCard(book)).join('');
    
    attachBookCardListeners();
}

// Create a book card HTML
function createBookCard(book) {
    const isInWishlist = wishlist.some(item => item.id === book.id);
    const isInCart = cart.some(item => item.id === book.id);
    
    return `
        <div class="book-card" data-book-id="${book.id}">
            <div class="book-cover">${book.cover}</div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-rating">
                    ${createStars(book.rating)}
                    <span>(${book.rating})</span>
                </div>
                <div class="book-price">$${book.price.toFixed(2)}</div>
                <div class="book-actions">
                    <button class="book-btn add-to-cart" data-book-id="${book.id}">
                        ${isInCart ? '✓ In Cart' : 'Add to Cart'}
                    </button>
                    <button class="book-btn wishlist-btn" data-book-id="${book.id}">
                        ${isInWishlist ? '❤️' : '♡'}
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Create star rating
function createStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">★</span>';
    }
    
    if (hasHalfStar) {
        stars += '<span class="star">⯨</span>';
    }
    
    return stars;
}

// Setup event listeners
function setupEventListeners() {
    // Search functionality
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') performSearch();
    });

    // Category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            currentFilter = category;
            loadBooks(category);
        });
    });

    // Navigation buttons
    const exploreBtn = document.getElementById('exploreBtn');
    exploreBtn.addEventListener('click', () => {
        document.querySelector('.categories').scrollIntoView({ behavior: 'smooth' });
    });

    // Cart and Wishlist buttons
    const cartBtn = document.getElementById('cartBtn');
    const wishlistBtn = document.getElementById('wishlistBtn');
    
    cartBtn.addEventListener('click', showCartSummary);
    wishlistBtn.addEventListener('click', showWishlistSummary);

    // Newsletter form
    const newsletterForm = document.getElementById('newsletterForm');
    newsletterForm.addEventListener('submit', handleNewsletterSubmit);
}

// Attach listeners to dynamically created book cards
function attachBookCardListeners() {
    // Add to cart buttons
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const bookId = parseInt(btn.getAttribute('data-book-id'));
            addToCart(bookId);
        });
    });

    // Wishlist buttons
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const bookId = parseInt(btn.getAttribute('data-book-id'));
            toggleWishlist(bookId);
        });
    });
}

// Add book to cart
function addToCart(bookId) {
    const book = booksData.find(b => b.id === bookId);
    const existingItem = cart.find(item => item.id === bookId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...book, quantity: 1 });
    }
    
    saveToLocalStorage();
    updateCartCount();
    loadBooks(currentFilter);
    
    showNotification(`"${book.title}" added to cart!`);
}

// Toggle wishlist
function toggleWishlist(bookId) {
    const book = booksData.find(b => b.id === bookId);
    const index = wishlist.findIndex(item => item.id === bookId);
    
    if (index > -1) {
        wishlist.splice(index, 1);
        showNotification(`"${book.title}" removed from wishlist`);
    } else {
        wishlist.push(book);
        showNotification(`"${book.title}" added to wishlist!`);
    }
    
    saveToLocalStorage();
    updateWishlistCount();
    loadBooks(currentFilter);
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = total;
}

// Update wishlist count
function updateWishlistCount() {
    const wishlistCount = document.getElementById('wishlistCount');
    wishlistCount.textContent = wishlist.length;
}

// Show cart summary
function showCartSummary() {
    if (cart.length === 0) {
        showNotification('Your cart is empty');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    let summary = 'Cart Summary:\n\n';
    
    cart.forEach(item => {
        summary += `${item.title} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}\n`;
    });
    
    summary += `\nTotal: $${total.toFixed(2)}`;
    alert(summary);
}

// Show wishlist summary
function showWishlistSummary() {
    if (wishlist.length === 0) {
        showNotification('Your wishlist is empty');
        return;
    }
    
    let summary = 'Wishlist:\n\n';
    
    wishlist.forEach(item => {
        summary += `${item.title} by ${item.author} - $${item.price.toFixed(2)}\n`;
    });
    
    alert(summary);
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchTerm = searchInput.value.toLowerCase();
    
    if (!searchTerm) {
        loadBooks(currentFilter);
        return;
    }
    
    const booksGrid = document.getElementById('booksGrid');
    const filteredBooks = booksData.filter(book => 
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );
    
    if (filteredBooks.length === 0) {
        booksGrid.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">No books found matching your search.</p>';
        return;
    }
    
    booksGrid.innerHTML = filteredBooks.map(book => createBookCard(book)).join('');
    attachBookCardListeners();
}

// Handle newsletter submission
function handleNewsletterSubmit(e) {
    e.preventDefault();
    const emailInput = e.target.querySelector('input[type="email"]');
    const email = emailInput.value;
    
    if (email) {
        showNotification(`Welcome! Confirmation email sent to ${email}`);
        emailInput.value = '';
    }
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background-color: #27ae60;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;
    notification.textContent = message;
    
    // Add animation styles if not already in document
    if (!document.getElementById('notificationStyles')) {
        const style = document.createElement('style');
        style.id = 'notificationStyles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Local storage functions
function saveToLocalStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('wishlist', JSON.stringify(wishlist));
}

function loadFromLocalStorage() {
    const savedCart = localStorage.getItem('cart');
    const savedWishlist = localStorage.getItem('wishlist');
    
    if (savedCart) {
        cart = JSON.parse(savedCart);
    }
    
    if (savedWishlist) {
        wishlist = JSON.parse(savedWishlist);
    }
}

// Add smooth scroll behavior for links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
