# 🚀 Quick Reference Card - API Integration

## 📁 File Locations

```
frontend/src/services/
├── api.js                 ✅ Base Axios config
├── authService.js         ✅ Authentication APIs
├── productService.js      ✅ Product APIs
├── chatService.js         ✅ Chat & Messaging APIs
├── aiService.js           ✅ AI Assistant APIs
└── cartService.js         ✅ Cart APIs

frontend/src/utils/
└── apiHelpers.js          ✅ 20+ Utility functions

frontend/
├── API_INTEGRATION_GUIDE.md      📖 Complete API reference
├── IMPLEMENTATION_EXAMPLES.md    📖 Code examples
└── API_INTEGRATION_SUMMARY.md    📖 Summary & checklist
```

---

## 🔑 Most Common Functions

### Authentication
```javascript
import { loginUser, getCurrentUser } from '../services/authService';

const user = await loginUser({ email, password });
const currentUser = getCurrentUser();
```

### Products
```javascript
import { getProducts, getProductById, addProduct } from '../services/productService';

const products = await getProducts();
const product = await getProductById(id);
const newProduct = await addProduct(formData);
```

### Cart
```javascript
import { getCart, addToCart } from '../services/cartService';

const cart = await getCart(userId);
await addToCart({ userId, productId, name, price, image, quantity });
```

### Chat
```javascript
import { createChat, sendMessage, getMessages } from '../services/chatService';

const chat = await createChat(receiverId);
await sendMessage({ chatId, receiverId, text });
const messages = await getMessages(chatId);
```

### AI
```javascript
import { askAI } from '../services/aiService';

const response = await askAI("How to grow tomatoes?");
```

---

## 🎯 Integration Pattern (Copy-Paste Template)

```javascript
import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";
import { handleApiError } from "../utils/apiHelpers";

const MyComponent = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const result = await getProducts();
        setData(result);
      } catch (err) {
        setError(handleApiError(err));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return <div>{/* Render data */}</div>;
};
```

---

## 🔥 Quick Commands

### Test Backend Connection
```javascript
import { getProducts } from './services/productService';

getProducts()
  .then(products => console.log('✅ Connected!', products))
  .catch(err => console.log('❌ Error:', err));
```

### Test Authentication
```javascript
import { loginUser } from './services/authService';

loginUser({ email: 'test@test.com', password: 'password' })
  .then(user => console.log('✅ Logged in!', user))
  .catch(err => console.log('❌ Login failed:', err));
```

---

## 🛠️ Common Helpers

```javascript
import { 
  getImageUrl,           // Convert backend path to full URL
  formatPrice,           // Format price in PKR
  handleApiError,        // Get user-friendly error message
  validateImageFile,     // Validate image before upload
  formatRelativeTime,    // "2 hours ago"
  isFarmer,              // Check if user is farmer
  openWhatsAppChat,      // Open WhatsApp with pre-filled message
} from '../utils/apiHelpers';

// Usage
<img src={getImageUrl(product.mainImage)} />
<p>{formatPrice(product.price)}</p>
```

---

## 📝 FormData for Product Upload

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  
  const formData = new FormData();
  formData.append('title', title);
  formData.append('description', description);
  formData.append('price', price);
  formData.append('quantity', quantity);
  formData.append('category', category);
  formData.append('region', region);
  formData.append('mainImage', mainImageFile);
  otherImages.forEach(img => formData.append('otherImages', img));
  
  const product = await addProduct(formData);
};
```

---

## 🔐 Protected Route Pattern

```javascript
import { isAuthenticated } from '../services/authService';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children, farmerOnly = false }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  
  if (farmerOnly && !isFarmer()) {
    return <Navigate to="/marketplace" />;
  }
  
  return children;
};
```

---

## ⚡ Error Handling Pattern

```javascript
try {
  setLoading(true);
  const result = await apiFunction();
  setData(result);
} catch (error) {
  const message = handleApiError(error);
  setError(message);
  // Optionally show toast notification
} finally {
  setLoading(false);
}
```

---

## 🎨 Image Display Pattern

```javascript
import { getImageUrl } from '../utils/apiHelpers';

<img 
  src={getImageUrl(product.mainImage)} 
  alt={product.title}
  onError={(e) => {
    e.target.src = '/placeholder-image.jpg';
  }}
/>
```

---

## 📊 Backend Running Checklist

Before testing frontend APIs:

- [ ] Backend server running: `npm run dev` (in backend folder)
- [ ] MongoDB connected (check console logs)
- [ ] Port 5000 is free
- [ ] `.env` file has all keys
- [ ] CORS enabled for frontend

---

## 🔄 API Endpoints (Quick Reference)

| Feature | Endpoint | Method | Auth |
|---------|----------|--------|------|
| Login | `/api/auth/login` | POST | ❌ |
| Register | `/api/auth/register` | POST | ❌ |
| Profile | `/api/auth/profile` | GET | ✅ |
| All Products | `/api/products` | GET | ❌ |
| Single Product | `/api/products/:id` | GET | ❌ |
| Add Product | `/api/products` | POST | ✅ |
| Update Product | `/api/products/:id` | PUT | ✅ |
| Delete Product | `/api/products/:id` | DELETE | ✅ |
| Get Chats | `/api/chats` | GET | ✅ |
| Create Chat | `/api/chats` | POST | ✅ |
| Get Messages | `/api/messages/:chatId` | GET | ✅ |
| Send Message | `/api/messages` | POST | ✅ |
| Ask AI | `/api/gemini/ask` | POST | ❌ |
| Get Cart | `/api/cart/:userId` | GET | ❌ |
| Add to Cart | `/api/cart/add` | POST | ❌ |

---

## 🎯 Priority Integration Order

1. **First**: Authentication (Login/Register) - Test this works
2. **Second**: Products (MarketPlace, ProductDetails) - Most visible
3. **Third**: Dashboard (Farmer's products management)
4. **Fourth**: Cart (Shopping functionality)
5. **Fifth**: Chat & AI (Advanced features)

---

## 💡 Pro Tips

1. **Always check token**: `console.log(localStorage.getItem('token'))`
2. **Test in Postman first**: Verify backend endpoints work
3. **Use React DevTools**: Check state updates
4. **Console.log responses**: See what API returns
5. **Start backend first**: Backend must run before frontend
6. **Check Network tab**: See actual API calls in browser

---

## 📱 Contact for Support

- Check browser console for errors
- Verify backend logs
- Test endpoints in Postman
- Review documentation files

---

## ✨ You're All Set!

All service files created ✅  
Documentation ready ✅  
Utilities available ✅  
Examples provided ✅  

**Now**: Just import and use in your components!

```javascript
import { getProducts } from '../services/productService';
```

Happy coding! 🚀
