# API Integration Guide - Farmer Marketplace

## Overview
This document provides a comprehensive guide for using the backend APIs in the frontend application. All service files are located in `frontend/src/services/`.

---

## 📁 Service Files

### 1. **api.js** - Base Configuration
- **Purpose**: Centralized Axios instance with base URL configuration
- **Base URL**: `http://localhost:5000/api`
- **Features**: 
  - Automatic credential handling
  - Centralized error handling
  - Request/response interceptors

### 2. **authService.js** - Authentication
All authentication-related API calls.

#### Available Functions:

```javascript
// Register new user
registerUser(userData)
// Parameters: { name, email, password, role, location, contact, photo }
// Returns: { _id, name, email, role, token }

// Login user
loginUser(userData)
// Parameters: { email, password }
// Returns: { _id, name, email, role, token }

// Get user profile (Protected)
getProfile()
// Returns: User object (requires auth token)

// Logout user (clears localStorage)
logoutUser()

// Check if authenticated
isAuthenticated()

// Get current user from localStorage
getCurrentUser()
```

---

### 3. **productService.js** - Product Management
All product-related operations.

#### Available Functions:

```javascript
// Get all products
getProducts()
// Returns: Array of products

// Get product by ID
getProductById(id)
// Parameters: Product ID
// Returns: Single product object with farmer details

// Add new product (Farmer only - requires auth)
addProduct(formData)
// Parameters: FormData with { title, description, price, quantity, category, region, mainImage, otherImages }
// Returns: Created product

// Update product (Owner only - requires auth)
updateProduct(id, formData)
// Parameters: Product ID, FormData with updated fields
// Returns: Updated product

// Delete product (Owner only - requires auth)
deleteProduct(id)
// Parameters: Product ID
// Returns: Deletion confirmation

// Get products by farmer
getProductsByFarmer(farmerId)
// Parameters: Farmer ID
// Returns: Array of farmer's products

// Get products by category
getProductsByCategory(category)
// Parameters: Category name
// Returns: Filtered products

// Search products
searchProducts(searchTerm)
// Parameters: Search query
// Returns: Matching products
```

---

### 4. **chatService.js** - Chat & Messaging
Real-time chat and messaging functionality.

#### Available Functions:

```javascript
// Create or get existing chat
createChat(receiverId)
// Parameters: User ID to chat with
// Returns: Chat object

// Get all user's chats
getChats()
// Returns: Array of chats with member details

// Send message
sendMessage(messageData)
// Parameters: { chatId, receiverId, text }
// Returns: Created message

// Get messages for a chat
getMessages(chatId)
// Parameters: Chat ID
// Returns: Array of messages with sender details

// Edit message
editMessage(messageId, text)
// Parameters: Message ID, new text
// Returns: Updated message

// Delete message
deleteMessage(messageId)
// Parameters: Message ID
// Returns: Deletion confirmation
```

---

### 5. **aiService.js** - AI Assistant (Gemini)
AI-powered features using Google Gemini API.

#### Available Functions:

```javascript
// Ask AI assistant
askAI(prompt)
// Parameters: User question/prompt
// Returns: { response: "AI answer" }

// Get AI price suggestion
getAIPriceSuggestion(productData)
// Parameters: { title, category, region, quantity }
// Returns: Price suggestion

// Get farming tips
getFarmingTips(question)
// Parameters: Farming question
// Returns: Expert farming advice

// Get quality check tips
getQualityCheckTips(productName)
// Parameters: Product name
// Returns: Quality assessment tips

// Get market insights
getMarketInsights(category)
// Parameters: Product category
// Returns: Market analysis
```

---

### 6. **cartService.js** - Shopping Cart
Cart management operations.

#### Available Functions:

```javascript
// Add item to cart
addToCart(cartItem)
// Parameters: { userId, productId, name, price, image, quantity }
// Returns: Updated cart

// Get user's cart
getCart(userId)
// Parameters: User ID
// Returns: Cart with all items

// Remove item from cart
removeFromCart(data)
// Parameters: { userId, productId }
// Returns: Updated cart

// Clear cart
clearCart(userId)
// Parameters: User ID
// Returns: Confirmation

// Update item quantity
updateCartItemQuantity(data)
// Parameters: { userId, productId, name, price, image, quantity }
// Returns: Updated cart
```

---

## 🔐 Authentication Flow

1. **Register/Login**: Use `authService` to register or login
2. **Token Storage**: Token is automatically saved in `localStorage`
3. **Protected Routes**: Token is automatically included in headers for protected endpoints
4. **Logout**: Use `logoutUser()` to clear auth data

### Example Usage:

```javascript
import { registerUser, loginUser, getProfile } from './services/authService';

// Register
const newUser = await registerUser({
  name: "John Doe",
  email: "john@example.com",
  password: "secure123",
  role: "farmer",
  location: "Punjab",
  contact: "+92 300 1234567"
});

// Login
const user = await loginUser({
  email: "john@example.com",
  password: "secure123"
});

// Get profile
const profile = await getProfile();
```

---

## 🛒 Product Management Flow

### Adding a Product (Farmers):

```javascript
import { addProduct } from './services/productService';

const formData = new FormData();
formData.append('title', 'Fresh Tomatoes');
formData.append('description', 'Organic tomatoes');
formData.append('price', 150);
formData.append('quantity', 50);
formData.append('category', 'Vegetables');
formData.append('region', 'Sindh');
formData.append('mainImage', mainImageFile);
otherImages.forEach(img => formData.append('otherImages', img));

const product = await addProduct(formData);
```

### Fetching Products:

```javascript
import { getProducts, getProductById } from './services/productService';

// Get all products
const products = await getProducts();

// Get single product
const product = await getProductById('product_id_here');
```

---

## 💬 Chat Integration

### Starting a Chat:

```javascript
import { createChat, sendMessage, getMessages } from './services/chatService';

// Create/get chat with a user
const chat = await createChat('receiver_user_id');

// Send message
const message = await sendMessage({
  chatId: chat._id,
  receiverId: 'receiver_user_id',
  text: 'Hello!'
});

// Get all messages
const messages = await getMessages(chat._id);
```

---

## 🤖 AI Assistant Usage

```javascript
import { askAI, getAIPriceSuggestion } from './services/aiService';

// General AI question
const response = await askAI('How to grow tomatoes?');

// Get price suggestion
const priceSuggestion = await getAIPriceSuggestion({
  title: 'Tomatoes',
  category: 'Vegetables',
  region: 'Punjab',
  quantity: 50
});
```

---

## 🛒 Cart Operations

```javascript
import { addToCart, getCart, removeFromCart } from './services/cartService';

const userId = 'user_id_here';

// Add to cart
await addToCart({
  userId,
  productId: 'product_id',
  name: 'Fresh Tomatoes',
  price: 150,
  image: 'image_url',
  quantity: 5
});

// Get cart
const cart = await getCart(userId);

// Remove from cart
await removeFromCart({ userId, productId: 'product_id' });
```

---

## 🔧 Error Handling

All service functions use try-catch. Implement error handling in components:

```javascript
try {
  const products = await getProducts();
  setProducts(products);
} catch (error) {
  console.error('Error fetching products:', error);
  // Show error message to user
}
```

---

## 🌐 Backend Endpoints Reference

| Service | Endpoint | Method | Auth Required |
|---------|----------|--------|---------------|
| Register | `/api/auth/register` | POST | No |
| Login | `/api/auth/login` | POST | No |
| Profile | `/api/auth/profile` | GET | Yes |
| Get Products | `/api/products` | GET | No |
| Add Product | `/api/products` | POST | Yes (Farmer) |
| Get Product | `/api/products/:id` | GET | No |
| Update Product | `/api/products/:id` | PUT | Yes (Owner) |
| Delete Product | `/api/products/:id` | DELETE | Yes (Owner) |
| Create Chat | `/api/chats` | POST | Yes |
| Get Chats | `/api/chats` | GET | Yes |
| Send Message | `/api/messages` | POST | Yes |
| Get Messages | `/api/messages/:chatId` | GET | Yes |
| Edit Message | `/api/messages/:id` | PUT | Yes |
| Delete Message | `/api/messages/:id` | DELETE | Yes |
| AI Ask | `/api/gemini/ask` | POST | No |
| Add to Cart | `/api/cart/add` | POST | No |
| Get Cart | `/api/cart/:userId` | GET | No |
| Remove from Cart | `/api/cart/remove` | DELETE | No |
| Clear Cart | `/api/cart/clear` | DELETE | No |

---

## 📝 Notes

- **Base URL**: All endpoints use `http://localhost:5000/api` as base
- **Token**: Automatically included for protected routes
- **FormData**: Use for file uploads (products with images)
- **Socket.IO**: Real-time chat uses Socket.IO (configured in SocketContext)
- **CORS**: Backend allows all origins in development

---

## 🚀 Next Steps for Integration

1. ✅ Update `MarketPlace.jsx` to use `getProducts()`
2. ✅ Update `ProductDetails.jsx` to use `getProductById()`
3. ✅ Update `Dashboard.jsx` to fetch farmer's products
4. ✅ Update `Cart.jsx` to use cart service
5. ✅ Update `Chat.jsx` to use chat/message services
6. ✅ Update `AddProduct.jsx` to use `addProduct()`

All service files are ready to use! Import them in your components and replace dummy data with real API calls.
