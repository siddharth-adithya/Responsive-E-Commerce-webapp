import React, { useState, useEffect } from 'react';
import {
  X,
  Save,
  Sparkles,
  Upload,
  Image as ImageIcon,
  Check,
  Eye,
  Plus,
  Trash2,
  Tag,
  Percent,
  Layers,
  Star,
  Sliders,
  Maximize2,
  ZoomIn,
  Move,
  Palette,
  SunMedium
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { formatCurrency } from '../../utils/formatters';

// Curated Unsplash HD photos tailored for campus mess, cafe & bags
const CURATED_IMAGES = [
  {
    name: 'Gourmet Thali',
    url: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80',
    category: 1
  },
  {
    name: 'Nitro Cold Brew',
    url: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&auto=format&fit=crop&q=80',
    category: 2
  },
  {
    name: 'Almond Croissant',
    url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop&q=80',
    category: 2
  },
  {
    name: 'Pesto Grain Bowl',
    url: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800&auto=format&fit=crop&q=80',
    category: 1
  },
  {
    name: 'Gourmet Chips',
    url: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800&auto=format&fit=crop&q=80',
    category: 3
  },
  {
    name: 'Artisan Latte',
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&auto=format&fit=crop&q=80',
    category: 2
  },
  {
    name: 'Canvas Tote Bag',
    url: 'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
    category: 4
  },
  {
    name: 'Commuter Backpack',
    url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
    category: 4
  }
];

// Quick 1-click Preset Templates
const PRESET_TEMPLATES = [
  {
    label: '🍱 Royal South Thali',
    title: "Chef's Royal South Indian Thali",
    brand: 'SIAD Central Kitchen',
    categoryId: 1,
    price: 180,
    compareAtPrice: 220,
    stockQuantity: 40,
    description: 'Fresh campus feast with 2 seasonal curries, sambar, rasam, curd, fragrant basmati rice, hot poori, appalam, and signature gulab jamun.',
    imageUrls: ['https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&auto=format&fit=crop&q=80'],
    imageFit: 'cover',
    imageAspectRatio: '4/3',
    imageZoom: 100,
    imagePosition: 'center',
    imageFilter: 'warm',
    featured: true,
    trending: true,
    newArrival: false,
    variants: [
      { name: 'Standard Meal Box', price: 180, inStock: true },
      { name: 'Double Rice + Extra Sweet', price: 220, inStock: true }
    ]
  },
  {
    label: '☕ Nitro Cold Brew',
    title: 'Single-Origin Ethiopian Cold Brew',
    brand: 'The Mess Roast Lab',
    categoryId: 2,
    price: 140,
    compareAtPrice: 175,
    stockQuantity: 30,
    description: 'Steeped for 18 hours at 4°C with velvety crema, notes of dark cocoa and Meyer lemon zest. The ultimate studio deadline fuel.',
    imageUrls: ['https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=800&auto=format&fit=crop&q=80'],
    imageFit: 'cover',
    imageAspectRatio: '4/3',
    imageZoom: 100,
    imagePosition: 'center',
    imageFilter: 'crisp',
    featured: true,
    trending: true,
    newArrival: true,
    variants: [
      { name: 'Regular (300ml)', price: 140, inStock: true },
      { name: 'Large Studio Flask (500ml)', price: 210, inStock: true }
    ]
  },
  {
    label: '🥐 Almond Croissant',
    title: 'Flaky Golden Almond Frangipane Croissant',
    brand: 'Mess Artisan Bakery',
    categoryId: 2,
    price: 110,
    compareAtPrice: 135,
    stockQuantity: 25,
    description: 'Double-baked French butter croissant filled with nutty almond paste and topped with toasted almond flakes & powdered sugar.',
    imageUrls: ['https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800&auto=format&fit=crop&q=80'],
    imageFit: 'cover',
    imageAspectRatio: '4/3',
    imageZoom: 105,
    imagePosition: 'center',
    imageFilter: 'warm',
    featured: false,
    trending: true,
    newArrival: true,
    variants: [
      { name: 'Single Piece', price: 110, inStock: true },
      { name: 'Studio Box of 3', price: 300, inStock: true }
    ]
  },
  {
    label: '🌶️ Peri Peri Crunch',
    title: 'Gourmet Hand-Cooked Peri-Peri Kettle Crisps',
    brand: 'Munchies Lab',
    categoryId: 3,
    price: 65,
    compareAtPrice: 80,
    stockQuantity: 60,
    description: 'Slow-cooked thick potato crisps dusted with smoked African bird’s eye chili, Himalayan pink salt, and roasted garlic powder.',
    imageUrls: ['https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=800&auto=format&fit=crop&q=80'],
    imageFit: 'cover',
    imageAspectRatio: '4/3',
    imageZoom: 100,
    imagePosition: 'center',
    imageFilter: 'vibrant',
    featured: false,
    trending: false,
    newArrival: true,
    variants: [
      { name: 'Single 100g Pouch', price: 65, inStock: true },
      { name: 'Dorm Duo Pack (2x 100g)', price: 120, inStock: true }
    ]
  },
  {
    label: '🎒 Architect Canvas Tote Bag',
    title: 'Heavyweight Canvas Architect Tote Bag',
    brand: 'SIAD Bags',
    categoryId: 4,
    price: 450,
    compareAtPrice: 599,
    stockQuantity: 25,
    description: 'Reinforced 16oz natural unbleached cotton canvas bag with dedicated internal sleeve for 16-inch laptops, sketchbook loop, and brass rivets.',
    imageUrls: [
      'https://images.unsplash.com/photo-1544816155-12df9643f363?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80'
    ],
    imageFit: 'cover',
    imageAspectRatio: '4/3',
    imageZoom: 100,
    imagePosition: 'top',
    imageFilter: 'warm',
    featured: true,
    trending: true,
    newArrival: false,
    variants: [
      { name: 'Natural Oatmeal', price: 450, inStock: true },
      { name: 'Slate Navy', price: 450, inStock: true }
    ]
  }
];

export const ProductFormModal = ({ isOpen, onClose, onSave, initialProduct, categories = [] }) => {
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    title: '',
    brand: 'SIAD Mess',
    categoryId: 1,
    price: '',
    compareAtPrice: '',
    stockQuantity: 30,
    description: '',
    imageUrls: [CURATED_IMAGES[0].url],
    imageFit: 'cover', // 'cover' | 'contain'
    imageAspectRatio: '4/3', // '4/3' | '1/1' | '16/9'
    imageZoom: 100, // 100 to 150
    imagePosition: 'center', // 'center' | 'top' | 'bottom'
    imageFilter: 'none', // 'none' | 'warm' | 'crisp' | 'vibrant'
    featured: false,
    trending: false,
    newArrival: true,
    variants: [
      { name: 'Standard', price: '', inStock: true }
    ]
  });

  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('palette'); // 'palette' | 'custom' | 'upload'
  const [customUrlInput, setCustomUrlInput] = useState('');

  useEffect(() => {
    if (initialProduct) {
      const initialImages = initialProduct.imageUrls && initialProduct.imageUrls.length > 0
        ? initialProduct.imageUrls
        : [CURATED_IMAGES[0].url];

      setFormData({
        title: initialProduct.title || '',
        brand: initialProduct.brand || 'SIAD Mess',
        categoryId: initialProduct.categoryId || initialProduct.category?.id || 1,
        price: initialProduct.price || '',
        compareAtPrice: initialProduct.compareAtPrice || '',
        stockQuantity: initialProduct.stockQuantity ?? 30,
        description: initialProduct.description || '',
        imageUrls: initialImages,
        imageFit: initialProduct.imageFit || 'cover',
        imageAspectRatio: initialProduct.imageAspectRatio || '4/3',
        imageZoom: initialProduct.imageZoom || 100,
        imagePosition: initialProduct.imagePosition || 'center',
        imageFilter: initialProduct.imageFilter || 'none',
        featured: Boolean(initialProduct.featured),
        trending: Boolean(initialProduct.trending),
        newArrival: Boolean(initialProduct.newArrival),
        variants: initialProduct.variants && initialProduct.variants.length > 0
          ? initialProduct.variants.map(v => ({ name: v.name || v.title, price: v.price, inStock: v.inStock ?? true }))
          : [{ name: 'Standard', price: initialProduct.price || '', inStock: true }]
      });
      setSelectedImageIdx(0);
      setCustomUrlInput('');
    } else {
      // Clean state for fresh creation
      setFormData({
        title: '',
        brand: 'SIAD Mess',
        categoryId: 1,
        price: '',
        compareAtPrice: '',
        stockQuantity: 30,
        description: '',
        imageUrls: [CURATED_IMAGES[0].url],
        imageFit: 'cover',
        imageAspectRatio: '4/3',
        imageZoom: 100,
        imagePosition: 'center',
        imageFilter: 'none',
        featured: false,
        trending: false,
        newArrival: true,
        variants: [
          { name: 'Regular', price: '', inStock: true }
        ]
      });
      setSelectedImageIdx(0);
      setCustomUrlInput('');
    }
  }, [initialProduct, isOpen]);

  if (!isOpen) return null;

  // Apply a 1-click Preset Template
  const handleApplyPreset = (preset) => {
    setFormData({
      title: preset.title,
      brand: preset.brand,
      categoryId: preset.categoryId,
      price: preset.price,
      compareAtPrice: preset.compareAtPrice,
      stockQuantity: preset.stockQuantity,
      description: preset.description,
      imageUrls: [...preset.imageUrls],
      imageFit: preset.imageFit || 'cover',
      imageAspectRatio: preset.imageAspectRatio || '4/3',
      imageZoom: preset.imageZoom || 100,
      imagePosition: preset.imagePosition || 'center',
      imageFilter: preset.imageFilter || 'none',
      featured: preset.featured,
      trending: preset.trending,
      newArrival: preset.newArrival,
      variants: preset.variants.map(v => ({ ...v }))
    });
    setSelectedImageIdx(0);
    showToast(`Template "${preset.label}" applied!`, 'info');
  };

  // Add an image URL to gallery
  const handleAddImageUrl = (url) => {
    if (!url) return;
    setFormData(prev => {
      const exists = prev.imageUrls.includes(url);
      if (exists) {
        showToast('Image already in product gallery', 'info');
        return prev;
      }
      return { ...prev, imageUrls: [...prev.imageUrls, url] };
    });
    setSelectedImageIdx(formData.imageUrls.length);
    showToast('Image added to gallery!', 'success');
  };

  // Local File Upload (Multi-file enabled)
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.forEach(file => {
      if (file.size > 5 * 1024 * 1024) {
        showToast(`"${file.name}" exceeds 5MB limit`, 'error');
        return;
      }
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result;
        if (typeof result === 'string') {
          handleAddImageUrl(result);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  // Make an image the primary cover photo
  const handleSetPrimaryCover = (index) => {
    if (index === 0) return;
    setFormData(prev => {
      const updated = [...prev.imageUrls];
      const [chosen] = updated.splice(index, 1);
      updated.unshift(chosen);
      return { ...prev, imageUrls: updated };
    });
    setSelectedImageIdx(0);
    showToast('Set as Primary Cover Photo!', 'success');
  };

  // Remove an image from gallery
  const handleRemoveImage = (index, e) => {
    e.stopPropagation();
    if (formData.imageUrls.length <= 1) {
      showToast('Product must have at least one image', 'warning');
      return;
    }
    setFormData(prev => ({
      ...prev,
      imageUrls: prev.imageUrls.filter((_, i) => i !== index)
    }));
    setSelectedImageIdx(prev => (prev >= index && prev > 0 ? prev - 1 : 0));
    showToast('Image removed from gallery', 'info');
  };

  // Variant Add/Remove/Update
  const handleAddVariant = () => {
    setFormData(prev => ({
      ...prev,
      variants: [...prev.variants, { name: '', price: prev.price || '', inStock: true }]
    }));
  };

  const handleRemoveVariant = (index) => {
    setFormData(prev => ({
      ...prev,
      variants: prev.variants.filter((_, i) => i !== index)
    }));
  };

  const handleVariantChange = (index, field, value) => {
    setFormData(prev => {
      const updated = [...prev.variants];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, variants: updated };
    });
  };

  // Form Submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.price) {
      showToast('Product title and price are required', 'error');
      return;
    }

    const numericPrice = Number(formData.price);
    const numericCompare = formData.compareAtPrice ? Number(formData.compareAtPrice) : null;

    const payload = {
      ...(initialProduct ? { id: initialProduct.id } : {}),
      title: formData.title.trim(),
      brand: formData.brand.trim() || 'SIAD Mess',
      categoryId: Number(formData.categoryId),
      price: numericPrice,
      compareAtPrice: numericCompare,
      stockQuantity: Number(formData.stockQuantity) || 0,
      description: formData.description.trim(),
      imageUrls: formData.imageUrls.length > 0 ? formData.imageUrls : [CURATED_IMAGES[0].url],
      imageFit: formData.imageFit,
      imageAspectRatio: formData.imageAspectRatio,
      imageZoom: Number(formData.imageZoom) || 100,
      imagePosition: formData.imagePosition,
      imageFilter: formData.imageFilter,
      featured: formData.featured,
      trending: formData.trending,
      newArrival: formData.newArrival,
      variants: formData.variants
        .filter(v => v.name.trim())
        .map(v => ({
          name: v.name.trim(),
          price: v.price ? Number(v.price) : numericPrice,
          inStock: Boolean(v.inStock)
        }))
    };

    onSave(payload);
    onClose();
  };

  // Live Calculations for Preview
  const priceNum = Number(formData.price) || 0;
  const compareNum = Number(formData.compareAtPrice) || 0;
  const discountPercent = compareNum > priceNum && priceNum > 0
    ? Math.round(((compareNum - priceNum) / compareNum) * 100)
    : 0;

  const currentCategoryName = categories.find(c => c.id === Number(formData.categoryId))?.name || (formData.categoryId === 4 ? 'Bags' : 'Campus Kitchen');

  // Active preview image
  const activeImageUrl = formData.imageUrls[selectedImageIdx] || formData.imageUrls[0] || CURATED_IMAGES[0].url;

  // Custom filter style generator
  const getFilterStyle = (filterType) => {
    if (filterType === 'warm') return 'sepia(18%) saturate(120%)';
    if (filterType === 'crisp') return 'contrast(115%) brightness(102%)';
    if (filterType === 'vibrant') return 'contrast(108%) saturate(135%)';
    return 'none';
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto animate-fade-in flex items-center justify-center p-3 sm:p-5">
      {/* Backdrop */}
      <div onClick={onClose} className="fixed inset-0 bg-dark-900/75 backdrop-blur-sm" />

      {/* Modal Dialog */}
      <div className="relative bg-white rounded-3xl max-w-5xl w-full p-5 sm:p-7 shadow-2xl z-10 animate-slide-up max-h-[94vh] overflow-y-auto border border-slate-100">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-brand-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-black text-slate-900">
                {initialProduct ? 'Edit Campus Product' : 'Add New Product to SIAD Mess'}
              </h3>
              <p className="text-xs text-slate-500">
                Customizable product pictures, multi-photo gallery, and live storefront preview.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 rounded-xl hover:bg-slate-100 transition min-w-[40px] min-h-[40px] flex items-center justify-center"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1-Click Quick Fill Presets */}
        {!initialProduct && (
          <div className="mb-6 p-3.5 bg-orange-50/70 border border-brand-200/80 rounded-2xl">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-brand-600 animate-spin-slow" />
              <span className="text-xs font-black uppercase tracking-wider text-brand-900">
                1-Click Quick Fill Presets (Instant Demo Setup)
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {PRESET_TEMPLATES.map((tmpl, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(tmpl)}
                  className="px-3 py-1.5 bg-white hover:bg-brand-500 hover:text-white text-slate-700 text-xs font-bold rounded-xl border border-brand-200 shadow-sm transition hover:scale-105 active:scale-95"
                >
                  {tmpl.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2-Column Main Layout: Form (Left) & Live Preview (Right) */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* LEFT COLUMN: Input Fields (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Title & Brand */}
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Product Title <span className="text-brand-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20"
                  placeholder="e.g. Architect Canvas Messenger Bag"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Kitchen / Brand</label>
                  <input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-brand-500"
                    placeholder="e.g. SIAD Bags"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Store Category</label>
                  <select
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-brand-500 bg-white font-semibold"
                  >
                    {categories.length > 0 ? (
                      categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))
                    ) : (
                      <>
                        <option value={1}>🍱 Meal Plans & Bowls</option>
                        <option value={2}>☕ Artisan Café & Bakery</option>
                        <option value={3}>🍪 Campus Snacks & Munchies</option>
                        <option value={4}>🎒 Bags</option>
                      </>
                    )}
                  </select>
                </div>
              </div>
            </div>

            {/* Price, Compare Price, Stock */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Price (₹) <span className="text-brand-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                  <input
                    type="number"
                    required
                    min="1"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl pl-7 pr-3 py-2 text-sm font-bold text-slate-900 focus:outline-none focus:border-brand-500"
                    placeholder="180"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Compare Price (₹)</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-xs">₹</span>
                  <input
                    type="number"
                    min="0"
                    value={formData.compareAtPrice}
                    onChange={(e) => setFormData({ ...formData, compareAtPrice: e.target.value })}
                    className="w-full border border-slate-200 rounded-xl pl-7 pr-3 py-2 text-sm text-slate-600 focus:outline-none focus:border-brand-500"
                    placeholder="220"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Initial Stock</label>
                <input
                  type="number"
                  min="0"
                  value={formData.stockQuantity}
                  onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                  className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-500"
                  placeholder="30"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Detailed Description</label>
              <textarea
                rows="2"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2 text-sm focus:outline-none focus:border-brand-500"
                placeholder="Flavors, materials, laptop sleeve capacity, studio utility..."
              />
            </div>

            {/* ======================================================== */}
            {/* 🎨 ADVANCED PICTURES CUSTOMIZATION STUDIO (Admin Mode) */}
            {/* ======================================================== */}
            <div className="border border-brand-200/80 rounded-2xl p-4 bg-orange-50/30 space-y-4">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Palette className="w-4 h-4 text-brand-600" />
                  <span className="text-xs font-black uppercase tracking-wider text-slate-900">
                    Product Picture Customizer ({formData.imageUrls.length} Photos)
                  </span>
                </div>
                <span className="text-[10px] bg-brand-100 text-brand-800 font-bold px-2 py-0.5 rounded-full">
                  Admin Studio
                </span>
              </div>

              {/* 1. Gallery Thumbnail Strip */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-bold text-slate-600">Attached Product Gallery</span>
                  <span className="text-[10px] text-slate-400">Click to preview • Star sets cover</span>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {formData.imageUrls.map((url, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 cursor-pointer flex-shrink-0 group transition ${
                        selectedImageIdx === idx ? 'border-brand-500 ring-2 ring-brand-500/30 shadow-md' : 'border-slate-200 hover:border-slate-400'
                      }`}
                    >
                      <img src={url} alt={`Thumb ${idx}`} className="w-full h-full object-cover" />
                      
                      {/* Cover Badge on Index 0 */}
                      {idx === 0 && (
                        <div className="absolute top-0.5 left-0.5 bg-brand-500 text-white text-[8px] font-black px-1 rounded shadow">
                          COVER
                        </div>
                      )}

                      {/* Controls overlay on hover */}
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition flex items-center justify-center gap-1">
                        {idx !== 0 && (
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); handleSetPrimaryCover(idx); }}
                            className="p-1 bg-white/90 hover:bg-white text-brand-600 rounded-md text-[10px]"
                            title="Set as Primary Cover"
                          >
                            ⭐
                          </button>
                        )}
                        {formData.imageUrls.length > 1 && (
                          <button
                            type="button"
                            onClick={(e) => handleRemoveImage(idx, e)}
                            className="p-1 bg-rose-600 text-white rounded-md text-[10px]"
                            title="Remove Photo"
                          >
                            ✕
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Add New Photo Tabs */}
              <div className="pt-2 border-t border-slate-200/80">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold text-slate-700">Add More Photos to Gallery</span>
                  <div className="flex gap-1 bg-slate-200/60 p-0.5 rounded-lg text-[10px] font-bold">
                    <button
                      type="button"
                      onClick={() => setActiveTab('palette')}
                      className={`px-2 py-0.5 rounded transition ${activeTab === 'palette' ? 'bg-white shadow text-brand-600' : 'text-slate-600'}`}
                    >
                      Curated
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('upload')}
                      className={`px-2 py-0.5 rounded transition ${activeTab === 'upload' ? 'bg-white shadow text-brand-600' : 'text-slate-600'}`}
                    >
                      Upload File
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('custom')}
                      className={`px-2 py-0.5 rounded transition ${activeTab === 'custom' ? 'bg-white shadow text-brand-600' : 'text-slate-600'}`}
                    >
                      URL
                    </button>
                  </div>
                </div>

                {activeTab === 'palette' && (
                  <div className="grid grid-cols-4 gap-2">
                    {CURATED_IMAGES.map((img, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => handleAddImageUrl(img.url)}
                        className="relative aspect-square rounded-xl overflow-hidden border border-slate-200 hover:border-brand-500 group transition"
                        title="Click to add to gallery"
                      >
                        <img src={img.url} alt={img.name} className="w-full h-full object-cover group-hover:scale-105 transition" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-1">
                          <span className="text-[9px] text-white font-bold truncate leading-tight">{img.name}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {activeTab === 'upload' && (
                  <label className="border-2 border-dashed border-brand-300 hover:border-brand-500 bg-white rounded-xl p-3.5 flex flex-col items-center justify-center cursor-pointer transition">
                    <Upload className="w-5 h-5 text-brand-500 mb-1" />
                    <span className="text-xs font-bold text-slate-800">Select Local Photo(s) from Laptop</span>
                    <span className="text-[10px] text-slate-400">Drag & drop or browse • Multiple files supported</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleFileUpload}
                      className="hidden"
                    />
                  </label>
                )}

                {activeTab === 'custom' && (
                  <div className="flex gap-2">
                    <input
                      type="url"
                      value={customUrlInput}
                      onChange={(e) => setCustomUrlInput(e.target.value)}
                      placeholder="Paste image link: https://images.unsplash.com/..."
                      className="flex-1 border border-slate-200 rounded-xl px-3 py-1.5 text-xs focus:outline-none focus:border-brand-500"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        if (customUrlInput.trim()) {
                          handleAddImageUrl(customUrlInput.trim());
                          setCustomUrlInput('');
                        }
                      }}
                      className="px-3 py-1.5 bg-brand-500 text-white text-xs font-bold rounded-xl hover:bg-brand-600 transition"
                    >
                      + Add
                    </button>
                  </div>
                )}
              </div>

              {/* 3. Visual Picture Customization Controls (Fit, Ratio, Zoom, Filter) */}
              <div className="pt-3 border-t border-slate-200/80 space-y-3">
                <span className="text-[11px] font-bold text-slate-700 flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-brand-600" /> Fine-Tune Picture Presentation
                </span>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  
                  {/* Image Fit Mode */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Image Fit</label>
                    <select
                      value={formData.imageFit}
                      onChange={(e) => setFormData({ ...formData, imageFit: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-semibold focus:border-brand-500"
                    >
                      <option value="cover">Cover (Fill Frame)</option>
                      <option value="contain">Contain (Full Picture)</option>
                    </select>
                  </div>

                  {/* Focal Position */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Focal Position</label>
                    <select
                      value={formData.imagePosition}
                      onChange={(e) => setFormData({ ...formData, imagePosition: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-semibold focus:border-brand-500"
                    >
                      <option value="center">Center</option>
                      <option value="top">Top (Bags / Bowls)</option>
                      <option value="bottom">Bottom</option>
                    </select>
                  </div>

                  {/* Visual Filter Tone */}
                  <div>
                    <label className="block text-[10px] font-bold text-slate-500 mb-1">Color Tone Preset</label>
                    <select
                      value={formData.imageFilter}
                      onChange={(e) => setFormData({ ...formData, imageFilter: e.target.value })}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-xs font-semibold focus:border-brand-500"
                    >
                      <option value="none">Natural (No Filter)</option>
                      <option value="warm">Warm Kitchen</option>
                      <option value="crisp">Crisp Studio</option>
                      <option value="vibrant">Gourmet Pop</option>
                    </select>
                  </div>

                </div>

                {/* Interactive Zoom Slider */}
                <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-200">
                  <ZoomIn className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="flex justify-between text-[10px] font-bold text-slate-500 mb-1">
                      <span>Picture Zoom / Detail Crop</span>
                      <span className="text-brand-600 font-mono">{formData.imageZoom}%</span>
                    </div>
                    <input
                      type="range"
                      min="100"
                      max="140"
                      step="5"
                      value={formData.imageZoom}
                      onChange={(e) => setFormData({ ...formData, imageZoom: Number(e.target.value) })}
                      className="w-full accent-brand-500 h-1.5 bg-slate-200 rounded-lg cursor-pointer"
                    />
                  </div>
                </div>

              </div>

            </div>

            {/* Badges & Tags */}
            <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-2xl border border-slate-100">
              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={formData.featured}
                  onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  className="rounded border-slate-300 text-brand-500 focus:ring-brand-500 w-4 h-4"
                />
                Featured
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={formData.trending}
                  onChange={(e) => setFormData({ ...formData, trending: e.target.checked })}
                  className="rounded border-slate-300 text-brand-500 focus:ring-brand-500 w-4 h-4"
                />
                Trending Now
              </label>

              <label className="flex items-center gap-2 cursor-pointer text-xs font-bold text-slate-700 select-none">
                <input
                  type="checkbox"
                  checked={formData.newArrival}
                  onChange={(e) => setFormData({ ...formData, newArrival: e.target.checked })}
                  className="rounded border-slate-300 text-brand-500 focus:ring-brand-500 w-4 h-4"
                />
                New Arrival
              </label>
            </div>

            {/* Inline Variant Manager */}
            <div className="border border-slate-200 rounded-2xl p-3.5 space-y-2 bg-white">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-brand-500" /> Serving Sizes & Variants ({formData.variants.length})
                </span>
                <button
                  type="button"
                  onClick={handleAddVariant}
                  className="text-xs text-brand-600 hover:text-brand-700 font-bold flex items-center gap-1 hover:underline"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Variant
                </button>
              </div>

              <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                {formData.variants.map((v, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 bg-slate-50 rounded-xl border border-slate-200/70 text-xs">
                    <input
                      type="text"
                      value={v.name}
                      onChange={(e) => handleVariantChange(idx, 'name', e.target.value)}
                      placeholder="Variant name (e.g. Regular, Large, 500ml)"
                      className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 font-semibold focus:outline-none focus:border-brand-500"
                    />
                    <div className="relative w-24">
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-[10px]">₹</span>
                      <input
                        type="number"
                        value={v.price}
                        onChange={(e) => handleVariantChange(idx, 'price', e.target.value)}
                        placeholder={formData.price || 'Price'}
                        className="w-full bg-white border border-slate-200 rounded-lg pl-5 pr-2 py-1.5 font-bold focus:outline-none focus:border-brand-500"
                      />
                    </div>
                    {formData.variants.length > 1 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveVariant(idx)}
                        className="p-1.5 text-rose-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg transition"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Live Product Card Preview (5 cols) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="sticky top-0 space-y-4">
              <div className="flex items-center justify-between text-xs font-black uppercase tracking-wider text-slate-500">
                <span className="flex items-center gap-1.5">
                  <Eye className="w-4 h-4 text-brand-500" /> Live Storefront Card Preview
                </span>
                <span className="text-[10px] text-brand-600 bg-brand-50 px-2 py-0.5 rounded-full font-bold">
                  Photo {selectedImageIdx + 1}/{formData.imageUrls.length}
                </span>
              </div>

              {/* Real-time Card Replica */}
              <div className="bg-white rounded-3xl border-2 border-slate-200 overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 max-w-sm mx-auto w-full group">
                
                {/* Image & Badges */}
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <img
                    src={activeImageUrl}
                    alt={formData.title || 'Product Preview'}
                    style={{
                      transform: formData.imageZoom ? `scale(${formData.imageZoom / 100})` : undefined,
                      objectPosition: formData.imagePosition || 'center',
                      filter: getFilterStyle(formData.imageFilter)
                    }}
                    className={`w-full h-full transition-all duration-300 ${
                      formData.imageFit === 'contain' ? 'object-contain p-3 bg-slate-50' : 'object-cover group-hover:scale-105'
                    }`}
                    onError={(e) => {
                      e.currentTarget.src = CURATED_IMAGES[0].url;
                    }}
                  />
                  
                  {/* Badges */}
                  <div className="absolute top-2.5 left-2.5 flex flex-col gap-1 z-10">
                    {discountPercent > 0 && (
                      <span className="bg-rose-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                        {discountPercent}% OFF
                      </span>
                    )}
                    {formData.newArrival && (
                      <span className="bg-emerald-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                        NEW
                      </span>
                    )}
                    {formData.trending && (
                      <span className="bg-amber-500 text-white text-[10px] font-black px-2 py-0.5 rounded-full shadow-sm">
                        TRENDING
                      </span>
                    )}
                  </div>

                  {/* Stock Indicator */}
                  <div className="absolute bottom-2.5 right-2.5">
                    <span className="bg-dark-900/80 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
                      {formData.stockQuantity > 0 ? `${formData.stockQuantity} in stock` : 'Out of stock'}
                    </span>
                  </div>
                </div>

                {/* Multiple Images Dots Switcher on Card */}
                {formData.imageUrls.length > 1 && (
                  <div className="flex justify-center gap-1.5 py-1.5 bg-slate-50 border-b border-slate-100">
                    {formData.imageUrls.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setSelectedImageIdx(i)}
                        className={`w-2 h-2 rounded-full transition ${
                          selectedImageIdx === i ? 'bg-brand-500 w-4' : 'bg-slate-300'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Content */}
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-bold text-brand-600 uppercase tracking-wider">{currentCategoryName}</span>
                    <span className="font-medium text-slate-500">{formData.brand || 'SIAD Mess'}</span>
                  </div>

                  <h4 className="font-bold text-slate-900 text-base line-clamp-1 group-hover:text-brand-600 transition">
                    {formData.title || 'Untitled Campus Product'}
                  </h4>

                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {formData.description || 'Delicious chef-crafted recipe freshly prepared daily at the SIAD campus kitchen.'}
                  </p>

                  {/* Ratings Mock */}
                  <div className="flex items-center gap-1 text-amber-400 text-xs pt-1">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map(i => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-none" />
                      ))}
                    </div>
                    <span className="text-slate-600 font-bold ml-1 text-[11px]">5.0</span>
                    <span className="text-slate-400 text-[10px]">(12 reviews)</span>
                  </div>

                  {/* Pricing Row */}
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-black text-slate-900">
                          {formatCurrency(priceNum || 0)}
                        </span>
                        {compareNum > priceNum && (
                          <span className="text-xs text-slate-400 line-through">
                            {formatCurrency(compareNum)}
                          </span>
                        )}
                      </div>
                      {discountPercent > 0 && (
                        <span className="text-[10px] font-bold text-emerald-600">
                          Save {formatCurrency(compareNum - priceNum)}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled
                      className="px-3.5 py-2 bg-brand-500 text-white rounded-xl text-xs font-bold shadow-md shadow-brand-500/20 opacity-90 cursor-default"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons inside Sticky Column */}
              <div className="pt-4 flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 border border-slate-200 text-slate-700 font-bold rounded-2xl hover:bg-slate-50 text-xs transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-[2] py-3 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/30 text-xs flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Save className="w-4 h-4" />
                  {initialProduct ? 'Update Product' : 'Publish Product'}
                </button>
              </div>

            </div>
          </div>

        </form>

      </div>
    </div>
  );
};
