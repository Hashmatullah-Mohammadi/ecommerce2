# 📱 PhoneCases - E-Commerce Website

A modern, responsive e-commerce website for selling premium phone cases. Built with vanilla HTML, CSS, and JavaScript.

## ✨ Features

### 🛍️ Shopping Experience
- **Product Catalog**: 16 unique phone case products with filtering by category
- **Shopping Cart**: Full cart functionality with add/remove/update quantity
- **Wishlist**: Save favorite products for later
- **Product Filtering**: Filter by category (All, Premium, Clear, Leather, Rugged)
- **Search Functionality**: Search products by name or category
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🎨 Design Features
- **Modern UI**: Clean, professional design with smooth animations
- **Color-Coded Categories**: Each product category has distinct visual styling
- **Product Badges**: Highlight new, bestseller, and premium products
- **Rating System**: Star ratings and review counts for each product
- **Price Display**: Shows both current and original prices with discount calculation

### ⚡ Technical Features
- **Local Storage**: Cart and wishlist persist between sessions
- **Component-Based**: Modular header and footer loaded dynamically
- **No Dependencies**: Pure vanilla JavaScript, no frameworks required
- **Fast Loading**: Optimized CSS and minimal JavaScript
- **Notifications**: Toast notifications for user actions

## 📁 Project Structure

```
ecommerce2/
│
├── assets/
│   ├── css/
│   │   ├── style.css          # Main stylesheet
│   │   └── responsive.css     # Responsive design rules
│   │
│   ├── js/
│   │   └── script.js          # All JavaScript functionality
│   │
│   └── images/
│       └── README.md          # Image guidelines
│
├── components/
│   ├── header.html            # Reusable header component
│   └── footer.html            # Reusable footer component
│
├── index.html                 # Main HTML file
├── README.md                  # This file
└── LICENSE
```

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- A local web server (optional but recommended)

### Installation

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd ecommerce2
   ```

2. **Open with a local server** (Recommended)
   
   **Option A: Using Python**
   ```bash
   # Python 3
   python -m http.server 8000
   ```
   
   **Option B: Using Node.js**
   ```bash
   npx http-server
   ```
   
   **Option C: Using VS Code**
   - Install "Live Server" extension
   - Right-click on `index.html` and select "Open with Live Server"

3. **Open in browser**
   ```
   http://localhost:8000
   ```

### Direct File Access
You can also simply open `index.html` directly in your browser, but using a local server is recommended for proper component loading.

## 🎯 Usage Guide

### For Users

1. **Browse Products**
   - Scroll to the products section
   - Use category filters to narrow down options
   - Click on filter buttons (All, Premium, Clear, Leather, Rugged)

2. **Add to Cart**
   - Click the "🛒 Add to Cart" button on any product
   - Cart sidebar will open automatically
   - Adjust quantities using +/- buttons

3. **Manage Cart**
   - Click the cart icon in the header to view cart
   - Update quantities or remove items
   - View total price
   - Click "Proceed to Checkout" when ready

4. **Wishlist**
   - Click the ❤️ icon on product cards to add to wishlist
   - Click the wishlist icon in header to view saved items

5. **Search**
   - Use the search bar in the header
   - Search by product name, category, or keywords

### For Developers

#### Adding New Products

Edit `assets/js/script.js` and add to the `products` array:

```javascript
{
    id: 17,
    name: 'Your Product Name',
    category: 'premium', // premium, clear, leather, or rugged
    price: 29.99,
    oldPrice: 39.99,
    rating: 4.5,
    reviews: 100,
    badge: 'New', // Optional: 'New', 'Hot', 'Bestseller', etc.
    image: './assets/images/your-image.jpg'
}
```

#### Customizing Colors

Edit CSS variables in `assets/css/style.css`:

```css
:root {
    --primary-color: #2563eb;     /* Main brand color */
    --secondary-color: #1e40af;   /* Secondary brand color */
    --accent-color: #f59e0b;      /* Accent/CTA color */
    /* ... more variables ... */
}
```

#### Adding New Categories

1. Add filter button in `index.html`:
   ```html
   <button class="filter-btn" data-filter="new-category">New Category</button>
   ```

2. Add products with that category in `script.js`

3. Optionally add category-specific styling in `style.css`

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: Below 768px
- **Small Mobile**: Below 480px

## 🎨 Color Scheme

- **Primary Blue**: `#2563eb` - Main brand color
- **Secondary Blue**: `#1e40af` - Hover states
- **Accent Orange**: `#f59e0b` - Call-to-action buttons
- **Dark Gray**: `#1f2937` - Text and footer
- **Light Gray**: `#6b7280` - Secondary text
- **Background**: `#f9fafb` - Page background

## 🔧 Customization

### Change Site Name
1. Update `components/header.html` - Change logo text
2. Update `index.html` - Change page title
3. Update `components/footer.html` - Change footer branding

### Add Real Product Images
1. Add images to `assets/images/` folder
2. Update the `image` property in product objects
3. Follow guidelines in `assets/images/README.md`

### Modify Layout
- Edit grid columns in `assets/css/style.css`
- Search for `.products-grid` and adjust `grid-template-columns`
- Modify breakpoints in `assets/css/responsive.css`

## ⚙️ Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Android)

## 📝 To-Do / Future Enhancements

- [ ] User authentication
- [ ] Backend integration
- [ ] Payment gateway integration
- [ ] Product detail pages
- [ ] Customer reviews system
- [ ] Order tracking
- [ ] Email notifications
- [ ] Advanced search with filters
- [ ] Product comparison feature
- [ ] Multiple product images/gallery

## 🐛 Known Issues

None currently. Please report issues you encounter!

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👏 Credits

Developed as a practice project for learning web development.

## 💡 Tips

1. **Testing Cart**: Try adding multiple products and adjusting quantities
2. **Mobile View**: Use browser DevTools to test responsive design
3. **Performance**: All images use SVG placeholders for instant loading
4. **Customization**: Start by changing colors in CSS variables
5. **Learning**: Check the JavaScript file to understand cart logic

## 🤝 Contributing

Feel free to fork this project and customize it for your needs!

---

**Built with ❤️ using HTML, CSS, and JavaScript** 
