
# Farmer Marketplace

A full-stack **MERN** (MongoDB, Express.js, React, Node.js) web application that connects **farmers** with **buyers** to buy and sell agricultural products directly. This platform provides features like product listing, detailed product pages, cart management, and secure user authentication.

## Features

### Buyer Features:
- Browse products by category and region.
- View product details with images, descriptions, and farmer info.
- Add products to cart and buy directly.
- Contact farmers via WhatsApp.
- View related products.
- Interactive product image gallery.
- Product reviews and ratings (basic implementation).

### Farmer Features:
- Add, edit, and manage product listings.
- Upload main and additional product images.
- Set product category, price, quantity, and location.
- AI suggested price (optional).

### Common Features:
- User authentication (signup/login).
- Responsive UI built with React and Tailwind CSS.
- Smooth image handling and error fallback for missing images.
- Dynamic product details tabs: Description, Details, Shipping Info, Reviews.
- Favorite products and share options.

## Tech Stack

- **Frontend:** React, Tailwind CSS, React Icons, React Router DOM  
- **Backend:** Node.js, Express.js, MongoDB  
- **Authentication:** JWT (JSON Web Tokens)  
- **File Uploads:** Multer  
- **APIs & Utils:** Custom product, cart, and auth services  

## Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/farmer-marketplace.git
   cd farmer-marketplace
   ```

2. **Backend Setup:**
   ```bash
   cd backend
   npm install
   ```
   - Create a `.env` file with:
     ```
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     ```
   - Start the backend server:
     ```bash
     npm run dev
     ```

3. **Frontend Setup:**
   ```bash
   cd frontend
   npm install
   ```
   - Create a `.env` file with:
     ```
     VITE_API_URL=http://localhost:5000
     ```
   - Start the frontend:
     ```bash
     npm run dev
     ```

4. Open your browser at `http://localhost:5173` (or the port Vite shows) to access the app.

## Folder Structure

```
farmer-marketplace/
├─ backend/          # Node.js + Express backend
│  ├─ models/        # MongoDB models (User, Product, Cart)
│  ├─ routes/        # API routes
│  ├─ controllers/   # Route controllers
│  ├─ uploads/       # Product images
│  └─ server.js
├─ frontend/         # React frontend
│  ├─ src/
│  │  ├─ components/ # Reusable React components
│  │  ├─ pages/      # Page components (ProductDetails, Home, Cart)
│  │  ├─ services/   # API calls
│  │  ├─ utils/      # Helper functions
│  │  └─ App.jsx
└─ README.md
```

## Usage

1. **As a Buyer:**
   - Browse products by category or region.
   - Click on a product to view details, images, and farmer info.
   - Add items to the cart or buy now.
   - Contact the farmer via WhatsApp for inquiries.

2. **As a Farmer:**
   - Log in to your account.
   - Add products with images, price, quantity, and location.
   - Manage product listings (edit, delete).
   - Monitor orders (future enhancement).

## Screenshots

![Home Page](./screenshots/home.png)  
![Product Details](./screenshots/product-details.png)  
![Cart](./screenshots/cart.png)

## Future Enhancements

- Implement AI-based price suggestions.
- Add product review submission by buyers.
- Real-time notifications for buyers and farmers.
- Order tracking and delivery integration.

## License

This project is open-source and free to use under the MIT License.
