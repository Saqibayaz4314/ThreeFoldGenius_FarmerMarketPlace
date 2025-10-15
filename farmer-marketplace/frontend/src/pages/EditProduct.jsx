import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { 
  FaSave, 
  FaArrowLeft, 
  FaUpload, 
  FaImages, 
  FaTrash,
  FaLeaf,
  FaBox,
  FaWeight,
  FaCalendar,
  FaMapMarkerAlt,
  FaTag,
  FaCheckCircle,
  FaEye,
  FaCopy
} from "react-icons/fa";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [imagePreviews, setImagePreviews] = useState({
    main: "",
    others: []
  });

  // Product form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    detailedDescription: "",
    price: "",
    originalPrice: "",
    quantity: "",
    unit: "kg",
    category: "",
    subcategory: "",
    region: "",
    city: "",
    harvestDate: "",
    qualityGrade: "A",
    isOrganic: false,
    minOrder: "1",
    status: "active",
    tags: [],
    mainImage: null,
    otherImages: [],
  });

  // Categories and subcategories
  const categories = {
    "Vegetables": ["Tomatoes", "Potatoes", "Onions", "Chilies", "Leafy Greens", "Others"],
    "Fruits": ["Mangoes", "Citrus", "Apples", "Bananas", "Berries", "Others"],
    "Grains": ["Wheat", "Rice", "Corn", "Barley", "Oats", "Others"],
    "Dairy": ["Milk", "Cheese", "Yogurt", "Butter", "Others"],
    "Pulses": ["Lentils", "Chickpeas", "Beans", "Peas", "Others"],
    "Spices": ["Turmeric", "Chili Powder", "Cumin", "Coriander", "Others"],
    "Seeds": ["Wheat Seeds", "Rice Seeds", "Vegetable Seeds", "Others"],
    "Livestock": ["Chicken", "Goat", "Sheep", "Cattle", "Others"],
    "Others": ["Honey", "Herbs", "Flowers", "Other Products"]
  };

  const units = [
    { value: "kg", label: "Kilogram (kg)" },
    { value: "g", label: "Gram (g)" },
    { value: "liter", label: "Liter" },
    { value: "piece", label: "Piece" },
    { value: "dozen", label: "Dozen" },
    { value: "bag", label: "Bag" },
    { value: "box", label: "Box" },
    { value: "ton", label: "Ton" }
  ];

  const qualityGrades = [
    { value: "A", label: "Grade A - Premium Quality" },
    { value: "B", label: "Grade B - Good Quality" },
    { value: "C", label: "Grade C - Standard Quality" }
  ];

  const statusOptions = [
    { value: "active", label: "Active", color: "text-green-600 bg-green-100" },
    { value: "inactive", label: "Inactive", color: "text-gray-600 bg-gray-100" },
    { value: "out-of-stock", label: "Out of Stock", color: "text-red-600 bg-red-100" },
    { value: "draft", label: "Draft", color: "text-yellow-600 bg-yellow-100" }
  ];

  // Mock product data - replace with API call
  const mockProductData = {
    _id: id,
    title: "Fresh Organic Tomatoes",
    description: "Premium organic tomatoes from our farm",
    detailedDescription: "Our organic tomatoes are grown using sustainable farming practices without any chemical pesticides. Each tomato is hand-picked at peak ripeness to ensure maximum flavor and nutritional value.",
    price: 120,
    originalPrice: 150,
    quantity: 50,
    unit: "kg",
    category: "Vegetables",
    subcategory: "Tomatoes",
    region: "Sindh",
    city: "Khairpur",
    harvestDate: "2024-01-15",
    qualityGrade: "A",
    isOrganic: true,
    minOrder: 2,
    status: "active",
    tags: ["Organic", "Fresh", "Chemical Free", "Locally Grown"],
    mainImage: "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=600&q=60",
    otherImages: [
      "https://images.unsplash.com/photo-1546470427-e212b7d31075?auto=format&fit=crop&w=300&q=60",
      "https://images.unsplash.com/photo-1582284546700-f8f0b2d2e5a1?auto=format&fit=crop&w=300&q=60"
    ],
    createdAt: "2024-01-10T10:00:00Z",
    updatedAt: "2024-01-12T15:30:00Z",
    views: 1245,
    orders: 67,
    rating: 4.5
  };

  // Fetch product data
  useEffect(() => {
    const fetchProduct = async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setFormData(mockProductData);
      setImagePreviews({
        main: mockProductData.mainImage,
        others: mockProductData.otherImages
      });
    };

    fetchProduct();
  }, [id]);

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Product title is required";
    if (!formData.description.trim()) newErrors.description = "Description is required";
    if (!formData.price || formData.price <= 0) newErrors.price = "Valid price is required";
    if (!formData.quantity || formData.quantity <= 0) newErrors.quantity = "Valid quantity is required";
    if (!formData.category) newErrors.category = "Category is required";
    if (!formData.region) newErrors.region = "Region is required";
    if (!formData.harvestDate) newErrors.harvestDate = "Harvest date is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: "" }));
    }
  };

  // Handle tag input
  const handleTagInput = (e) => {
    if (e.key === 'Enter' && e.target.value.trim()) {
      e.preventDefault();
      const newTag = e.target.value.trim();
      if (!formData.tags.includes(newTag)) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, newTag]
        }));
      }
      e.target.value = '';
    }
  };

  // Remove tag
  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // Handle main image upload
  const handleMainImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        setErrors(prev => ({ ...prev, mainImage: "Please select a valid image file" }));
        return;
      }
      if (file.size > 5 * 1024 * 1024) {
        setErrors(prev => ({ ...prev, mainImage: "Image size should be less than 5MB" }));
        return;
      }

      const preview = URL.createObjectURL(file);
      setImagePreviews(prev => ({ ...prev, main: preview }));
      setFormData(prev => ({ ...prev, mainImage: file }));
      setErrors(prev => ({ ...prev, mainImage: "" }));
    }
  };

  // Handle other images upload
  const handleOtherImagesChange = (e) => {
    const files = Array.from(e.target.files);
    
    const validFiles = files.filter(file => {
      if (!file.type.startsWith('image/')) {
        alert(`File ${file.name} is not a valid image. Skipping.`);
        return false;
      }
      if (file.size > 5 * 1024 * 1024) {
        alert(`File ${file.name} is too large. Max 5MB. Skipping.`);
        return false;
      }
      return true;
    });

    if (validFiles.length > 0) {
      const newPreviews = validFiles.map(file => URL.createObjectURL(file));
      setImagePreviews(prev => ({ 
        ...prev, 
        others: [...prev.others, ...newPreviews] 
      }));
      setFormData(prev => ({ 
        ...prev, 
        otherImages: [...prev.otherImages, ...validFiles] 
      }));
    }
  };

  // Remove main image
  const removeMainImage = () => {
    setImagePreviews(prev => ({ ...prev, main: "" }));
    setFormData(prev => ({ ...prev, mainImage: null }));
  };

  // Remove other image
  const removeOtherImage = (index) => {
    setImagePreviews(prev => ({
      ...prev,
      others: prev.others.filter((_, i) => i !== index)
    }));
    setFormData(prev => ({
      ...prev,
      otherImages: prev.otherImages.filter((_, i) => i !== index)
    }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      alert("Please fix the errors before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      console.log("Updated product:", formData);
      setSaveSuccess(true);
      
      // Redirect after success
      setTimeout(() => {
        navigate("/dashboard");
      }, 2000);
    } catch (error) {
      alert("❌ Error updating product. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Progress steps
  const steps = [
    { number: 1, title: "Basic Info", icon: FaTag },
    { number: 2, title: "Pricing & Details", icon: FaWeight },
    { number: 3, title: "Images", icon: FaImages }
  ];

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  // Calculate discount percentage
  const calculateDiscount = () => {
    if (formData.originalPrice && formData.price) {
      return Math.round(((formData.originalPrice - formData.price) / formData.originalPrice) * 100);
    }
    return 0;
  };

  if (saveSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-50 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md text-center">
          <FaCheckCircle className="text-green-500 text-6xl mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-green-800 mb-2">Product Updated Successfully!</h2>
          <p className="text-gray-600 mb-6">Your product has been updated and is now live on the marketplace.</p>
          <div className="animate-pulse text-green-600 font-medium">
            Redirecting to dashboard...
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-6xl mx-auto mb-8">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <button
              onClick={() => navigate(-1)}
              className="flex items-center gap-2 text-green-700 hover:text-green-900 transition mb-2"
            >
              <FaArrowLeft /> Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-green-800">Edit Product</h1>
            <p className="text-gray-600 mt-2">Update your product information</p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="bg-white rounded-lg shadow-sm px-4 py-3 border border-green-200">
              <div className="flex items-center gap-2">
                <FaEye className="text-green-600" />
                <span className="font-semibold text-green-800">{mockProductData.views} views</span>
              </div>
            </div>
            <div className="bg-white rounded-lg shadow-sm px-4 py-3 border border-green-200">
              <div className="flex items-center gap-2">
                <FaCopy className="text-green-600" />
                <span className="font-semibold text-green-800">{mockProductData.orders} orders</span>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-green-100 mb-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                  currentStep >= step.number 
                    ? 'bg-green-600 border-green-600 text-white' 
                    : 'border-gray-300 text-gray-500'
                }`}>
                  <step.icon className="text-sm" />
                </div>
                <span className={`ml-3 font-medium ${
                  currentStep >= step.number ? 'text-green-800' : 'text-gray-500'
                }`}>
                  {step.title}
                </span>
                {index < steps.length - 1 && (
                  <div className={`w-12 h-0.5 mx-6 ${
                    currentStep > step.number ? 'bg-green-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="max-w-6xl mx-auto">
        <div className="bg-white shadow-xl rounded-2xl border border-green-100 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-6 sm:p-8">
            
            {/* Step 1: Basic Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-green-800 mb-6">Basic Information</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Title */}
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Product Title *
                    </label>
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleChange}
                      placeholder="e.g. Fresh Organic Tomatoes from Farm"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                        errors.title ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    />
                    {errors.title && (
                      <p className="text-red-500 text-sm mt-1">{errors.title}</p>
                    )}
                  </div>

                  {/* Description */}
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Short Description *
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Brief description of your product..."
                      rows="3"
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                        errors.description ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    ></textarea>
                    {errors.description && (
                      <p className="text-red-500 text-sm mt-1">{errors.description}</p>
                    )}
                  </div>

                  {/* Detailed Description */}
                  <div className="md:col-span-2">
                    <label className="block text-gray-700 font-semibold mb-2">
                      Detailed Description
                    </label>
                    <textarea
                      name="detailedDescription"
                      value={formData.detailedDescription}
                      onChange={handleChange}
                      placeholder="Detailed information about your product quality, farming methods, etc."
                      rows="4"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                    ></textarea>
                  </div>

                  {/* Category & Subcategory */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Category *
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                        errors.category ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    >
                      <option value="">Select Category</option>
                      {Object.keys(categories).map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                    {errors.category && (
                      <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                    )}
                  </div>

                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Subcategory
                    </label>
                    <select
                      name="subcategory"
                      value={formData.subcategory}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                      disabled={!formData.category}
                    >
                      <option value="">Select Subcategory</option>
                      {formData.category && categories[formData.category]?.map(sub => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>

                  {/* Harvest Date */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      <FaCalendar className="inline mr-2" />
                      Harvest Date *
                    </label>
                    <input
                      type="date"
                      name="harvestDate"
                      value={formData.harvestDate}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                        errors.harvestDate ? 'border-red-500' : 'border-gray-300'
                      }`}
                      required
                    />
                    {errors.harvestDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.harvestDate}</p>
                    )}
                  </div>

                  {/* Quality Grade */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Quality Grade
                    </label>
                    <select
                      name="qualityGrade"
                      value={formData.qualityGrade}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                    >
                      {qualityGrades.map(grade => (
                        <option key={grade.value} value={grade.value}>
                          {grade.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">
                    Product Tags
                  </label>
                  <div className="flex flex-wrap gap-2 mb-2 p-3 border border-gray-300 rounded-lg">
                    {formData.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1 bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="text-green-600 hover:text-green-800"
                        >
                          <FaTrash size={10} />
                        </button>
                      </span>
                    ))}
                    <input
                      type="text"
                      placeholder="Type a tag and press Enter..."
                      onKeyPress={handleTagInput}
                      className="flex-1 outline-none bg-transparent min-w-[200px]"
                    />
                  </div>
                  <p className="text-sm text-gray-500">Press Enter to add tags</p>
                </div>

                {/* Organic Checkbox */}
                <div className="flex items-center mt-4">
                  <input
                    type="checkbox"
                    name="isOrganic"
                    checked={formData.isOrganic}
                    onChange={handleChange}
                    className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    id="organic"
                  />
                  <label htmlFor="organic" className="ml-2 text-gray-700 font-medium">
                    Certified Organic Product
                  </label>
                </div>
              </div>
            )}

            {/* Step 2: Pricing & Details */}
            {currentStep === 2 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-green-800 mb-6">Pricing & Details</h2>
                
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Current Price */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Current Price (PKR) *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-500">₨</span>
                      <input
                        type="number"
                        name="price"
                        value={formData.price}
                        onChange={handleChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                          errors.price ? 'border-red-500' : 'border-gray-300'
                        }`}
                        required
                      />
                    </div>
                    {errors.price && (
                      <p className="text-red-500 text-sm mt-1">{errors.price}</p>
                    )}
                  </div>

                  {/* Original Price */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Original Price (PKR)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3 top-3 text-gray-500">₨</span>
                      <input
                        type="number"
                        name="originalPrice"
                        value={formData.originalPrice}
                        onChange={handleChange}
                        placeholder="0.00"
                        min="0"
                        step="0.01"
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                      />
                    </div>
                    {formData.originalPrice && formData.price && (
                      <p className="text-green-600 text-sm mt-1">
                        {calculateDiscount()}% discount applied
                      </p>
                    )}
                  </div>

                  {/* Quantity & Unit */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Quantity *
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleChange}
                        placeholder="100"
                        min="1"
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                          errors.quantity ? 'border-red-500' : 'border-gray-300'
                        }`}
                        required
                      />
                      {errors.quantity && (
                        <p className="text-red-500 text-sm mt-1">{errors.quantity}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        Unit
                      </label>
                      <select
                        name="unit"
                        value={formData.unit}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                      >
                        {units.map(unit => (
                          <option key={unit.value} value={unit.value}>
                            {unit.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Minimum Order */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Minimum Order Quantity
                    </label>
                    <input
                      type="number"
                      name="minOrder"
                      value={formData.minOrder}
                      onChange={handleChange}
                      placeholder="1"
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                    />
                  </div>

                  {/* Status */}
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Product Status
                    </label>
                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                    >
                      {statusOptions.map(option => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Location */}
                  <div className="grid grid-cols-2 gap-4 md:col-span-2">
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        <FaMapMarkerAlt className="inline mr-2" />
                        Region *
                      </label>
                      <select
                        name="region"
                        value={formData.region}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition ${
                          errors.region ? 'border-red-500' : 'border-gray-300'
                        }`}
                        required
                      >
                        <option value="">Select Region</option>
                        <option value="Sindh">Sindh</option>
                        <option value="Punjab">Punjab</option>
                        <option value="KPK">Khyber Pakhtunkhwa</option>
                        <option value="Balochistan">Balochistan</option>
                        <option value="Gilgit-Baltistan">Gilgit-Baltistan</option>
                        <option value="Azad Kashmir">Azad Kashmir</option>
                      </select>
                      {errors.region && (
                        <p className="text-red-500 text-sm mt-1">{errors.region}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-gray-700 font-semibold mb-2">
                        City/Town
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        placeholder="e.g. Karachi"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 outline-none transition"
                      />
                    </div>
                  </div>
                </div>

                {/* Product Performance */}
                <div className="bg-green-50 rounded-xl p-6 border border-green-200">
                  <h3 className="text-lg font-semibold text-green-800 mb-4">Product Performance</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{mockProductData.views}</div>
                      <div className="text-sm text-gray-600">Total Views</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{mockProductData.orders}</div>
                      <div className="text-sm text-gray-600">Total Orders</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">{mockProductData.rating}</div>
                      <div className="text-sm text-gray-600">Average Rating</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {Math.round((mockProductData.orders / mockProductData.views) * 100)}%
                      </div>
                      <div className="text-sm text-gray-600">Conversion Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Images */}
            {currentStep === 3 && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-green-800 mb-6">Product Images</h2>
                
                {/* Main Image */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Main Product Image
                  </label>
                  <div className="flex flex-col sm:flex-row items-start gap-6">
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-green-400 rounded-xl w-48 h-48 cursor-pointer hover:bg-green-50 transition bg-green-25">
                      <FaUpload className="text-green-600 text-3xl mb-3" />
                      <span className="text-sm text-gray-600 text-center px-4">Change main image</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleMainImageChange}
                        className="hidden"
                      />
                    </label>

                    {imagePreviews.main && (
                      <div className="relative">
                        <img
                          src={imagePreviews.main}
                          alt="Main Preview"
                          className="w-48 h-48 object-cover rounded-xl border-2 border-green-300 shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={removeMainImage}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-600 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    )}
                  </div>
                  {errors.mainImage && (
                    <p className="text-red-500 text-sm mt-2">{errors.mainImage}</p>
                  )}
                  <p className="text-gray-500 text-sm mt-2">
                    This is the primary image shown to customers. Use high-quality, well-lit photos.
                  </p>
                </div>

                {/* Other Images */}
                <div>
                  <label className="block text-gray-700 font-semibold mb-3">
                    Additional Images
                  </label>
                  <div className="flex flex-wrap gap-4">
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-green-300 rounded-xl w-32 h-32 cursor-pointer hover:bg-green-50 transition bg-green-25">
                      <FaImages className="text-green-600 text-2xl mb-2" />
                      <span className="text-xs text-gray-600 text-center px-2">Add more images</span>
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={handleOtherImagesChange}
                        className="hidden"
                      />
                    </label>

                    {imagePreviews.others.map((src, index) => (
                      <div key={index} className="relative">
                        <img
                          src={src}
                          alt={`Other ${index + 1}`}
                          className="w-32 h-32 object-cover rounded-xl border border-gray-300 shadow-sm"
                        />
                        <button
                          type="button"
                          onClick={() => removeOtherImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs hover:bg-red-600 transition"
                        >
                          <FaTrash />
                        </button>
                      </div>
                    ))}
                  </div>
                  <p className="text-gray-500 text-sm mt-2">
                    Add multiple angles or different views of your product. Maximum 5 images, 5MB each.
                  </p>
                </div>

                {/* Current Images Preview */}
                {mockProductData.otherImages.length > 0 && (
                  <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
                    <h3 className="text-lg font-semibold text-yellow-800 mb-4">Current Images</h3>
                    <div className="flex flex-wrap gap-4">
                      <div className="text-center">
                        <img
                          src={mockProductData.mainImage}
                          alt="Current Main"
                          className="w-24 h-24 object-cover rounded-lg border-2 border-yellow-400"
                        />
                        <p className="text-sm text-yellow-700 mt-1">Main Image</p>
                      </div>
                      {mockProductData.otherImages.map((img, index) => (
                        <div key={index} className="text-center">
                          <img
                            src={img}
                            alt={`Current ${index + 1}`}
                            className="w-24 h-24 object-cover rounded-lg border border-yellow-300"
                          />
                          <p className="text-sm text-yellow-700 mt-1">Image {index + 1}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-8 mt-8 border-t border-gray-200">
              <div>
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="flex items-center gap-2 text-green-700 hover:text-green-900 font-medium px-6 py-3 rounded-lg border border-green-700 hover:bg-green-50 transition"
                  >
                    <FaArrowLeft />
                    Previous
                  </button>
                )}
              </div>

              <div className="flex gap-3">
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition"
                  >
                    Next Step
                    <FaArrowLeft className="rotate-180" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex items-center gap-2 bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Updating Product...
                      </>
                    ) : (
                      <>
                        <FaSave />
                        Update Product
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Form Progress Info */}
        <div className="text-center mt-6 text-gray-600">
          Step {currentStep} of {steps.length} • {currentStep === 1 && "Basic Information"}
          {currentStep === 2 && "Pricing & Details"}
          {currentStep === 3 && "Images & Final Review"}
        </div>
      </div>
    </div>
  );
};

export default EditProduct;