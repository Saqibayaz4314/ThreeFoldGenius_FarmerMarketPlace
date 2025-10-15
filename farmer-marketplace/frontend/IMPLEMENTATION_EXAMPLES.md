# Implementation Examples - How to Use API Services

This file provides practical examples of how to replace dummy data with actual API calls in your React components.

---

## 1. MarketPlace.jsx - Fetch Products

### Before (Dummy Data):
```javascript
const sellersData = [
  { id: 1, name: "Ali Farms", ... },
  // ... more dummy data
];
```

### After (API Integration):
```javascript
import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";

const MarketPlace = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch = 
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.farmerId?.name?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (loading) {
    return <div>Loading products...</div>;
  }

  if (error) {
    return <div>Error: {error}</div>;
  }

  return (
    // Map through products
    {filteredProducts.map((product) => (
      <ProductCard key={product._id} product={product} />
    ))}
  );
};
```

---

## 2. ProductDetails.jsx - Fetch Single Product

### Before (Dummy Data):
```javascript
const products = [
  { _id: "1", title: "Fresh Tomatoes", ... },
];
const product = products.find((item) => item._id === id);
```

### After (API Integration):
```javascript
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProductById } from "../services/productService";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.message);
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  if (loading) {
    return <div>Loading product details...</div>;
  }

  if (error || !product) {
    return <div>Product not found</div>;
  }

  return (
    <div>
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>Price: Rs. {product.price}</p>
      <p>Farmer: {product.farmerId?.name}</p>
      {/* Display product details */}
    </div>
  );
};
```

---

## 3. Dashboard.jsx - Fetch Farmer's Products

### Before (Dummy Data):
```javascript
const [products, setProducts] = useState([
  { id: 1, name: "Organic Wheat", ... },
]);
```

### After (API Integration):
```javascript
import { useState, useEffect } from "react";
import { getProducts } from "../services/productService";
import { getCurrentUser } from "../services/authService";

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = getCurrentUser();

  useEffect(() => {
    const fetchFarmerProducts = async () => {
      try {
        setLoading(true);
        const allProducts = await getProducts();
        
        // Filter products by current farmer
        const farmerProducts = allProducts.filter(
          p => p.farmerId?._id === currentUser._id
        );
        
        setProducts(farmerProducts);
      } catch (err) {
        console.error("Error fetching products:", err);
      } finally {
        setLoading(false);
      }
    };

    if (currentUser) {
      fetchFarmerProducts();
    }
  }, [currentUser]);

  // Calculate stats from real data
  const stats = {
    totalProducts: products.length,
    activeProducts: products.filter(p => p.quantity > 0).length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.quantity), 0)
  };

  return (
    // Display dashboard with real data
  );
};
```

---

## 4. Cart.jsx - Use Cart API

### Before (Mock Data):
```javascript
const mockCartItems = [ ... ];
useEffect(() => {
  setCartItems(mockCartItems);
}, []);
```

### After (API Integration):
```javascript
import { useState, useEffect } from "react";
import { getCart, removeFromCart, updateCartItemQuantity } from "../services/cartService";
import { getCurrentUser } from "../services/authService";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const currentUser = getCurrentUser();

  // Fetch cart on mount
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        if (currentUser) {
          const response = await getCart(currentUser._id);
          setCartItems(response.cart?.items || []);
        }
      } catch (error) {
        console.error("Error fetching cart:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, [currentUser]);

  // Remove item
  const handleRemoveItem = async (productId) => {
    try {
      await removeFromCart({ 
        userId: currentUser._id, 
        productId 
      });
      
      // Update local state
      setCartItems(cartItems.filter(item => item.productId !== productId));
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  // Update quantity
  const handleUpdateQuantity = async (item, newQuantity) => {
    try {
      await updateCartItemQuantity({
        userId: currentUser._id,
        productId: item.productId,
        name: item.name,
        price: item.price,
        image: item.image,
        quantity: newQuantity
      });
      
      // Update local state
      setCartItems(cartItems.map(i => 
        i.productId === item.productId 
          ? { ...i, quantity: newQuantity }
          : i
      ));
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  return (
    // Display cart with real data
  );
};
```

---

## 5. AddProduct.jsx - Submit Product with Images

### Before (Mock Submission):
```javascript
const handleSubmit = (e) => {
  e.preventDefault();
  console.log("Product Data:", product);
  alert("Product added (mock)");
};
```

### After (API Integration):
```javascript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addProduct } from "../services/productService";

const AddProduct = () => {
  const navigate = useNavigate();
  const [product, setProduct] = useState({
    title: "",
    description: "",
    price: "",
    quantity: "",
    category: "",
    region: "",
  });
  const [mainImage, setMainImage] = useState(null);
  const [otherImages, setOtherImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);

      // Create FormData for file upload
      const formData = new FormData();
      formData.append('title', product.title);
      formData.append('description', product.description);
      formData.append('price', product.price);
      formData.append('quantity', product.quantity);
      formData.append('category', product.category);
      formData.append('region', product.region);
      
      // Append main image
      if (mainImage) {
        formData.append('mainImage', mainImage);
      }
      
      // Append other images
      otherImages.forEach(image => {
        formData.append('otherImages', image);
      });

      // Submit to API
      const response = await addProduct(formData);
      
      alert('✅ Product added successfully!');
      navigate('/dashboard');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Error adding product');
      console.error("Error:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setMainImage(file);
    }
  };

  const handleOtherImagesChange = (e) => {
    const files = Array.from(e.target.files);
    setOtherImages(files);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      {error && <div className="error">{error}</div>}
      <button type="submit" disabled={loading}>
        {loading ? 'Adding...' : 'Add Product'}
      </button>
    </form>
  );
};
```

---

## 6. Chat.jsx - Real-time Messaging

### Before (Dummy Messages):
```javascript
const [messages, setMessages] = useState([
  { id: 1, sender: "seller", text: "Hello!", ... }
]);
```

### After (API Integration):
```javascript
import { useState, useEffect } from "react";
import { 
  createChat, 
  getMessages, 
  sendMessage 
} from "../services/chatService";
import { askAI } from "../services/aiService";
import { getCurrentUser } from "../services/authService";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [aiMessages, setAiMessages] = useState([]);
  const [currentChat, setCurrentChat] = useState(null);
  const [input, setInput] = useState("");
  const [activeChat, setActiveChat] = useState("seller"); // or "ai"
  const currentUser = getCurrentUser();

  // Initialize chat with seller
  useEffect(() => {
    const initChat = async () => {
      try {
        // Replace 'sellerId' with actual seller ID from product
        const chat = await createChat('sellerId');
        setCurrentChat(chat);
        
        // Fetch messages
        const msgs = await getMessages(chat._id);
        setMessages(msgs);
      } catch (error) {
        console.error("Error initializing chat:", error);
      }
    };

    initChat();
  }, []);

  // Send message to seller
  const handleSendToSeller = async () => {
    if (!input.trim() || !currentChat) return;

    try {
      const newMessage = await sendMessage({
        chatId: currentChat._id,
        receiverId: currentChat.members.find(m => m._id !== currentUser._id)._id,
        text: input
      });

      setMessages([...messages, newMessage]);
      setInput("");
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  // Send message to AI
  const handleSendToAI = async () => {
    if (!input.trim()) return;

    try {
      // Add user message to UI
      const userMsg = { 
        sender: "user", 
        text: input, 
        timestamp: new Date() 
      };
      setAiMessages([...aiMessages, userMsg]);

      // Get AI response
      const aiResponse = await askAI(input);
      
      const aiMsg = { 
        sender: "ai", 
        text: aiResponse.response, 
        timestamp: new Date() 
      };
      setAiMessages(prev => [...prev, aiMsg]);
      
      setInput("");
    } catch (error) {
      console.error("Error with AI:", error);
    }
  };

  const handleSend = () => {
    if (activeChat === "seller") {
      handleSendToSeller();
    } else {
      handleSendToAI();
    }
  };

  return (
    // Chat UI
  );
};
```

---

## 7. Login.jsx - User Authentication

```javascript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";

const Login = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await loginUser(credentials);
      
      // Token is automatically saved in authService
      alert(`Welcome ${response.name}!`);
      
      // Redirect based on role
      if (response.role === "farmer") {
        navigate("/dashboard");
      } else {
        navigate("/marketplace");
      }
      
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {/* Form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  );
};
```

---

## 8. Register.jsx - User Registration

```javascript
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "buyer",
    location: "",
    contact: "",
    photo: ""
  });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      setLoading(true);
      setError(null);
      
      const response = await registerUser(formData);
      
      alert(`Registration successful! Welcome ${response.name}`);
      
      // Redirect to appropriate page
      if (response.role === "farmer") {
        navigate("/dashboard");
      } else {
        navigate("/marketplace");
      }
      
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}
      {/* Form fields */}
      <button type="submit" disabled={loading}>
        {loading ? 'Registering...' : 'Register'}
      </button>
    </form>
  );
};
```

---

## Common Patterns

### 1. **Loading States**
```javascript
if (loading) {
  return <Loader />;
}
```

### 2. **Error Handling**
```javascript
catch (error) {
  console.error("Error:", error);
  setError(error.response?.data?.message || "Something went wrong");
}
```

### 3. **Protected Routes**
```javascript
import { isAuthenticated } from "../services/authService";

const ProtectedRoute = ({ children }) => {
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }
  return children;
};
```

### 4. **Image URLs**
Backend serves images at: `http://localhost:5000/uploads/...`

```javascript
<img src={`http://localhost:5000/${product.mainImage}`} alt={product.title} />
```

---

## Testing Checklist

- [ ] Test user registration
- [ ] Test user login
- [ ] Test fetching all products
- [ ] Test viewing single product
- [ ] Test adding product (as farmer)
- [ ] Test updating product
- [ ] Test deleting product
- [ ] Test cart operations
- [ ] Test chat functionality
- [ ] Test AI assistant
- [ ] Test image uploads
- [ ] Test authentication flow
- [ ] Test error handling
- [ ] Test loading states

---

## Important Notes

1. **Backend must be running** on `http://localhost:5000`
2. **MongoDB connection** must be active
3. **Token expiration**: Tokens expire in 7 days
4. **File uploads**: Max file size depends on backend configuration
5. **CORS**: Ensure backend allows frontend origin
6. **Socket.IO**: For real-time chat, Socket.IO must be initialized

---

Ready to integrate! Replace dummy data step by step and test each feature.
