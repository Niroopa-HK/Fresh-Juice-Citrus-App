import React, { useState, useEffect } from 'react';
import {
  Package,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  IndianRupee,
  Upload,
  CheckCircle,
  XCircle,
  Star,
  Flame,
  X,
  RefreshCw,
  Image as ImageIcon,
  AlertCircle
} from 'lucide-react';
import { adminApi } from '../services/api';
import { formatCurrency } from '../utils/currency';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters & Search
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [availabilityFilter, setAvailabilityFilter] = useState('ALL');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    categoryId: '',
    price: '',
    description: '',
    imageUrl: '',
    isAvailable: true,
    isCustomizable: true,
    isPopular: false,
    isBestSeller: false,
  });

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const loadData = async () => {
    try {
      setLoading(true);
      const [prodRes, catRes] = await Promise.all([
        adminApi.getAllProducts(),
        adminApi.getAllCategories(),
      ]);
      setProducts(Array.isArray(prodRes) ? prodRes : []);
      setCategories(Array.isArray(catRes) ? catRes : []);
    } catch (err) {
      console.error('Failed to load products/categories:', err);
      showToast('Error loading products: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Filtered products list
  const filteredProducts = products.filter((p) => {
    const matchesSearch =
      searchTerm.trim() === '' ||
      p.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.description?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === 'ALL' ||
      (p.category && String(p.category.id) === String(selectedCategory));

    const matchesAvailability =
      availabilityFilter === 'ALL' ||
      (availabilityFilter === 'AVAILABLE' && p.isAvailable) ||
      (availabilityFilter === 'SOLDOUT' && !p.isAvailable);

    return matchesSearch && matchesCategory && matchesAvailability;
  });

  // Modal open for Add
  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      categoryId: categories.length > 0 ? String(categories[0].id) : '',
      price: '',
      description: '',
      imageUrl: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600',
      isAvailable: true,
      isCustomizable: true,
      isPopular: false,
      isBestSeller: false,
    });
    setIsModalOpen(true);
  };

  // Modal open for Edit
  const handleOpenEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name || '',
      categoryId: product.category?.id ? String(product.category.id) : (categories[0]?.id ? String(categories[0].id) : ''),
      price: product.price || '',
      description: product.description || '',
      imageUrl: product.imageUrl || '',
      isAvailable: product.isAvailable !== false,
      isCustomizable: product.isCustomizable !== false,
      isPopular: !!product.isPopular,
      isBestSeller: !!product.isBestSeller,
    });
    setIsModalOpen(true);
  };

  // Handle Image Upload using FileUploadController
  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploadingImage(true);
      const res = await adminApi.uploadImage(file);
      if (res && res.url) {
        setFormData((prev) => ({ ...prev, imageUrl: res.url }));
        showToast('Image uploaded successfully to server!');
      }
    } catch (err) {
      alert('Failed to upload image: ' + err.message);
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Save Product (Add or Edit)
  const handleSaveProduct = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.categoryId || !formData.price) {
      alert('Please fill all required fields: Product Name, Category, and Price.');
      return;
    }

    const payload = {
      name: formData.name.trim(),
      categoryId: Number(formData.categoryId),
      price: Number(formData.price),
      description: formData.description.trim(),
      imageUrl: formData.imageUrl.trim() || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=600',
      isAvailable: formData.isAvailable,
      isCustomizable: formData.isCustomizable,
      isPopular: formData.isPopular,
      isBestSeller: formData.isBestSeller,
    };

    try {
      setIsSubmitting(true);
      if (editingProduct) {
        const updated = await adminApi.updateProduct(editingProduct.id, payload);
        setProducts((prev) => prev.map((p) => (p.id === editingProduct.id ? updated : p)));
        showToast(`Product "${updated.name}" updated successfully.`);
      } else {
        const created = await adminApi.createProduct(payload);
        setProducts((prev) => [created, ...prev]);
        showToast(`New product "${created.name}" added to menu!`);
      }
      setIsModalOpen(false);
    } catch (err) {
      alert('Failed to save product: ' + err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle Availability (In Stock / Sold Out)
  const handleToggleAvailability = async (id, currentStatus, name) => {
    try {
      const updated = await adminApi.toggleProductAvailability(id);
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
      showToast(`"${name}" is now marked as ${updated.isAvailable ? 'Available' : 'Sold Out'}.`);
    } catch (err) {
      alert('Failed to toggle availability: ' + err.message);
    }
  };

  // Inline Price Edit
  const handlePriceUpdate = async (id, currentPrice, name) => {
    const input = prompt(`Update price for "${name}" (₹):`, currentPrice);
    if (input === null || input.trim() === '') return;
    const num = parseFloat(input);
    if (isNaN(num) || num < 0) {
      alert('Please enter a valid positive price amount.');
      return;
    }

    try {
      const updated = await adminApi.updateProductPrice(id, num);
      setProducts((prev) => prev.map((p) => (p.id === id ? updated : p)));
      showToast(`Price for "${name}" updated to ${formatCurrency(num)}`);
    } catch (err) {
      alert('Failed to update price: ' + err.message);
    }
  };

  // Delete Product
  const handleDeleteProduct = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete "${name}" from the store menu? This action cannot be undone.`)) {
      return;
    }

    try {
      await adminApi.deleteProduct(id);
      setProducts((prev) => prev.filter((p) => p.id !== id));
      showToast(`Product "${name}" deleted.`);
    } catch (err) {
      alert('Failed to delete product: ' + err.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Toast Alert */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            backgroundColor: '#0f172a',
            color: '#ffffff',
            padding: '0.85rem 1.25rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.6rem',
            zIndex: 1100,
            fontSize: '0.875rem',
            border: '1px solid #334155',
          }}
        >
          <CheckCircle size={18} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Controls */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
            Products Inventory ({products.length})
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Manage juices, smoothies, shakes, pricing, and stock status.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={loadData} className="btn btn-secondary">
            <RefreshCw size={16} />
            <span>Reload</span>
          </button>
          <button onClick={handleOpenAdd} className="btn btn-primary">
            <Plus size={18} />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div
        className="admin-card"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          flexWrap: 'wrap',
        }}
      >
        {/* Search Input */}
        <div style={{ flex: '1 1 240px', position: 'relative' }}>
          <Search size={18} color="#94a3b8" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            className="form-control"
            placeholder="Search products by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ paddingLeft: '38px' }}
          />
        </div>

        {/* Category Filter */}
        <div style={{ flex: '0 1 200px' }}>
          <select
            className="form-control"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="ALL">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Stock Status Filter */}
        <div style={{ flex: '0 1 180px' }}>
          <select
            className="form-control"
            value={availabilityFilter}
            onChange={(e) => setAvailabilityFilter(e.target.value)}
          >
            <option value="ALL">All Stock Status</option>
            <option value="AVAILABLE">In Stock Only</option>
            <option value="SOLDOUT">Sold Out Only</option>
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="admin-table-container">
        {loading ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            <RefreshCw size={24} className="animate-spin" style={{ margin: '0 auto 0.5rem', display: 'block' }} />
            <span>Loading product inventory...</span>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
            No products match the selected filters.
          </div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th style={{ width: '60px' }}>Image</th>
                <th>Product Name &amp; Description</th>
                <th>Category</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Badges</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((p) => (
                <tr key={p.id}>
                  {/* Thumbnail */}
                  <td>
                    <img
                      src={p.imageUrl || 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=100'}
                      alt={p.name}
                      style={{
                        width: '48px',
                        height: '48px',
                        borderRadius: '8px',
                        objectFit: 'cover',
                        border: '1px solid var(--admin-border)',
                      }}
                    />
                  </td>

                  {/* Name & Desc */}
                  <td>
                    <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.9rem' }}>
                      {p.name}
                    </div>
                    <div
                      style={{
                        fontSize: '0.75rem',
                        color: 'var(--text-muted)',
                        maxWidth: '320px',
                        whiteSpace: 'nowrap',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                      }}
                    >
                      {p.description || 'No description provided.'}
                    </div>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="badge badge-neutral">
                      {p.category?.name || 'Uncategorized'}
                    </span>
                  </td>

                  {/* Price with quick inline edit */}
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--text-main)' }}>
                        {formatCurrency(p.price)}
                      </span>
                      <button
                        onClick={() => handlePriceUpdate(p.id, p.price, p.name)}
                        style={{
                          color: '#64748b',
                          padding: '0.2rem',
                          borderRadius: '4px',
                        }}
                        title="Click to update price quickly"
                      >
                        <IndianRupee size={15} />
                      </button>
                    </div>
                  </td>

                  {/* Availability Toggle */}
                  <td>
                    <button
                      onClick={() => handleToggleAvailability(p.id, p.isAvailable, p.name)}
                      className={`badge ${p.isAvailable ? 'badge-success' : 'badge-danger'}`}
                      style={{ cursor: 'pointer' }}
                      title="Click to toggle availability"
                    >
                      {p.isAvailable ? (
                        <>
                          <CheckCircle size={13} />
                          <span>Available</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={13} />
                          <span>Sold Out</span>
                        </>
                      )}
                    </button>
                  </td>

                  {/* Badges */}
                  <td>
                    <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                      {p.isPopular && (
                        <span className="badge badge-warning" style={{ fontSize: '0.65rem' }}>
                          <Flame size={12} /> Popular
                        </span>
                      )}
                      {p.isBestSeller && (
                        <span className="badge badge-info" style={{ fontSize: '0.65rem' }}>
                          <Star size={12} /> Best Seller
                        </span>
                      )}
                      {!p.isPopular && !p.isBestSeller && (
                        <span style={{ fontSize: '0.75rem', color: '#94a3b8' }}>—</span>
                      )}
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                      <button
                        onClick={() => handleOpenEdit(p)}
                        className="btn btn-secondary"
                        style={{ padding: '0.4rem 0.65rem', fontSize: '0.75rem' }}
                        title="Edit Product"
                      >
                        <Edit size={14} />
                        <span>Edit</span>
                      </button>
                      <button
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        className="btn btn-danger"
                        style={{ padding: '0.4rem 0.65rem', fontSize: '0.75rem' }}
                        title="Delete Product"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div
              style={{
                padding: '1.25rem 1.5rem',
                borderBottom: '1px solid var(--admin-border)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)' }}>
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                style={{ color: '#94a3b8', padding: '0.25rem' }}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Product Name */}
              <div>
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g. Cold-Pressed Dragon Fruit Juice"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              {/* Category & Price Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label className="form-label">Category *</label>
                  <select
                    className="form-control"
                    value={formData.categoryId}
                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                    required
                  >
                    <option value="" disabled>Select category</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="form-label">Price (₹) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-control"
                    placeholder="e.g. 120.00"
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="form-label">Description</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Describe ingredients, taste profile, and health benefits..."
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              {/* Image URL & File Upload */}
              <div>
                <label className="form-label">Product Image</label>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                  <input
                    type="url"
                    className="form-control"
                    placeholder="https://... image URL"
                    value={formData.imageUrl}
                    onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                  />
                  <label
                    className="btn btn-secondary"
                    style={{ whiteSpace: 'nowrap', cursor: 'pointer', flexShrink: 0 }}
                  >
                    <Upload size={16} />
                    <span>{isUploadingImage ? 'Uploading...' : 'Upload File'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      style={{ display: 'none' }}
                      disabled={isUploadingImage}
                    />
                  </label>
                </div>
                {formData.imageUrl && (
                  <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={formData.imageUrl}
                      alt="Preview"
                      style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }}
                    />
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Image preview</span>
                  </div>
                )}
              </div>

              {/* Flags / Checkboxes */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))',
                  gap: '0.75rem',
                  padding: '0.75rem',
                  backgroundColor: '#f8fafc',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--admin-border)',
                }}
              >
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.isAvailable}
                    onChange={(e) => setFormData({ ...formData, isAvailable: e.target.checked })}
                  />
                  <span>Available (In Stock)</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.isPopular}
                    onChange={(e) => setFormData({ ...formData, isPopular: e.target.checked })}
                  />
                  <span>Popular Item</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', fontWeight: 600 }}>
                  <input
                    type="checkbox"
                    checked={formData.isBestSeller}
                    onChange={(e) => setFormData({ ...formData, isBestSeller: e.target.checked })}
                  />
                  <span>Best Seller</span>
                </label>
              </div>

              {/* Modal Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1rem' }}>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isUploadingImage}
                  className="btn btn-primary"
                >
                  {isSubmitting ? 'Saving to Database...' : editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
