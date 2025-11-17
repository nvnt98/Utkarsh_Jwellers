// App.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import "./index.css";

export default function App() {
  const [goldPrice, setGoldPrice] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  
  const [form, setForm] = useState({
    name: "",
    weight: "",
    makingCharge: "",
    imageUrl: "",
    description: "",
    category: ""
  });

  const API = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  // Fetch data when component loads
  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    setLoading(true);
    setError(null);

    try {
      // Fetch gold price
      const goldRes = await axios.get(`${API}/api/gold-price`);
      setGoldPrice(goldRes.data.pricePerGram);

      // Fetch jewellery items
      const itemsRes = await axios.get(`${API}/api/jwellery`);
      setItems(itemsRes.data);
    } catch (err) {
      console.error("Fetch error:", err);
      setError("Unable to load data. Please try again later.");
    } finally {
      setLoading(false);
    }
  }

  // Form input handler
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // Submit handler
  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);

    try {
      await axios.post(`${API}/api/jwellery`, form);
      
      // Reset form
      setForm({
        name: "",
        weight: "",
        makingCharge: "",
        imageUrl: "",
        description: "",
        category: ""
      });
      
      // Refresh items list
      fetchData();
      
      // Hide form
      setShowForm(false);
      
      alert("✅ New jewellery added successfully!");
    } catch (err) {
      console.error("Add error:", err);
      alert("❌ Failed to add jewellery. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  // Calculate final price
  function calculatePrice(item) {
    if (!goldPrice) return "—";
    const goldValue = goldPrice * item.weight;
    const total = goldValue + item.makingCharge;
    return total.toLocaleString('en-IN');
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-content">
          <h1 className="logo">💎 Utkarsh Jwellers</h1>
          <p className="tagline">Elegance Redefined</p>
        </div>
      </header>

      {/* Gold Price Banner */}
      <div className="gold-price-banner">
        <div className="container">
          {loading ? (
            <p className="loading-text">⏳ Loading gold price...</p>
          ) : goldPrice ? (
            <div className="price-display">
              <span className="price-label">Today's Gold Price (22K):</span>
              <span className="price-value">₹{goldPrice}/gram</span>
              <span className="price-badge">Live</span>
            </div>
          ) : (
            <p className="error-text">Price unavailable</p>
          )}
        </div>
      </div>

      <div className="container main-content">
        {/* Error Message */}
        {error && (
          <div className="error-banner">
            <p>⚠️ {error}</p>
          </div>
        )}

        {/* Admin Form Toggle */}
        <div className="admin-section">
          <button 
            className="toggle-form-btn"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? "❌ Close Form" : "➕ Add New Jewellery (Admin)"}
          </button>

          {/* Add Jewellery Form */}
          {showForm && (
            <form onSubmit={handleSubmit} className="jewellery-form">
              <h3 className="form-title">Add New Jewellery Item</h3>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>Item Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    placeholder="e.g., Gold Ring"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Weight (grams) *</label>
                  <input
                    type="number"
                    name="weight"
                    value={form.weight}
                    placeholder="e.g., 10.5"
                    step="0.01"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Making Charge (₹) *</label>
                  <input
                    type="number"
                    name="makingCharge"
                    value={form.makingCharge}
                    placeholder="e.g., 2500"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Category *</label>
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select Category</option>
                    <option value="Ring">Ring</option>
                    <option value="Necklace">Necklace</option>
                    <option value="Earrings">Earrings</option>
                    <option value="Bracelet">Bracelet</option>
                    <option value="Pendant">Pendant</option>
                    <option value="Chain">Chain</option>
                  </select>
                </div>

                <div className="form-group full-width">
                  <label>Image URL *</label>
                  <input
                    type="url"
                    name="imageUrl"
                    value={form.imageUrl}
                    placeholder="https://example.com/image.jpg"
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group full-width">
                  <label>Description</label>
                  <textarea
                    name="description"
                    value={form.description}
                    placeholder="Describe the jewellery..."
                    onChange={handleChange}
                    rows="3"
                  />
                </div>
              </div>

              <button 
                type="submit" 
                className="submit-btn"
                disabled={submitting}
              >
                {submitting ? "Adding..." : "✨ Add Jewellery"}
              </button>
            </form>
          )}
        </div>

        {/* Products Section */}
        <section className="products-section">
          <h2 className="section-title">Our Exquisite Collection</h2>
          
          {loading ? (
            <div className="loading-state">
              <div className="spinner"></div>
              <p>Loading collection...</p>
            </div>
          ) : items.length === 0 ? (
            <div className="empty-state">
              <p>💎 No items available yet</p>
              <p className="empty-subtitle">Check back soon for our beautiful collection!</p>
            </div>
          ) : (
            <div className="products-grid">
              {items.map((item) => (
                <div key={item._id} className="product-card">
                  <div className="card-image">
                    {item.imageUrl ? (
                      <img 
                        src={item.imageUrl} 
                        alt={item.name}
                        onError={(e) => {
                          e.target.src = "https://via.placeholder.com/300x300?text=No+Image";
                        }}
                      />
                    ) : (
                      <div className="no-image">
                        <span>📷</span>
                        <p>No Image</p>
                      </div>
                    )}
                    {item.category && (
                      <span className="category-badge">{item.category}</span>
                    )}
                  </div>

                  <div className="card-content">
                    <h3 className="product-name">{item.name}</h3>
                    
                    {item.description && (
                      <p className="product-description">{item.description}</p>
                    )}

                    <div className="product-details">
                      <div className="detail-item">
                        <span className="detail-label">Weight:</span>
                        <span className="detail-value">{item.weight}g</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Making Charge:</span>
                        <span className="detail-value">₹{item.makingCharge.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    <div className="price-section">
                      <span className="price-label">Total Price:</span>
                      <span className="price">₹{calculatePrice(item)}</span>
                    </div>

                    <button className="enquiry-btn">
                      📞 Enquire Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Utkarsh Jwellers</h3>
            <p className="footer-tagline">Crafting Elegance, Creating Memories</p>
          </div>

          <div className="footer-status">
            <div className="status-box">
              <p className="status-icon">🚀</p>
              <p className="status-text">Website Under Development</p>
              <p className="status-description">
                This website is being crafted with care to serve you with the finest jewellery.
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <p className="developer-credit">
              Designed & Developed with 💛 by <strong>Navneet Developer</strong>
            </p>
            <p className="copyright">
              © {new Date().getFullYear()} Utkarsh Jwellers. All Rights Reserved.
            </p>
            <p className="thank-you">
              ✨ Thank you for your patience! ✨
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}