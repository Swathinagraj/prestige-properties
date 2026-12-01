
import { useMemo, useState } from 'react';
import House3D from './House3D';
import Interior3D from './Interior3D';
import './App.css';

const WHATSAPP_NUMBER = '919740470766';

const properties = [
  {
    id: 1,
    name: 'Luxury Modern Villa',
    location: 'Whitefield, Bengaluru',
    type: 'Villa',
    price: '₹2.5 Crore',
    priceInLakhs: 250,
    beds: 4,
    baths: 4,
    area: '3200 sq.ft',
    description: 'A beautiful modern villa with spacious rooms, premium finishes, landscaped surroundings and a private outdoor space.',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 2,
    name: 'Premium Whitefield Villa',
    location: 'Whitefield, Bengaluru',
    type: 'Villa',
    price: '₹3.2 Crore',
    priceInLakhs: 320,
    beds: 5,
    baths: 5,
    area: '3800 sq.ft',
    description: 'An elegant family villa featuring modern architecture, generous living spaces and premium interiors.',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 3,
    name: 'Contemporary Apartment',
    location: 'Electronic City, Bengaluru',
    type: 'Apartment',
    price: '₹85 Lakhs',
    priceInLakhs: 85,
    beds: 3,
    baths: 2,
    area: '1450 sq.ft',
    description: 'A comfortable apartment with a practical floor plan, bright interiors and modern amenities.',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 4,
    name: 'Elegant Family Home',
    location: 'Sarjapur Road, Bengaluru',
    type: 'House',
    price: '₹1.4 Crore',
    priceInLakhs: 140,
    beds: 3,
    baths: 3,
    area: '2100 sq.ft',
    description: 'A welcoming family home with a spacious layout, comfortable bedrooms and a peaceful setting.',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 5,
    name: 'Premium City Apartment',
    location: 'Hebbal, Bengaluru',
    type: 'Apartment',
    price: '₹95 Lakhs',
    priceInLakhs: 95,
    beds: 3,
    baths: 2,
    area: '1550 sq.ft',
    description: 'A stylish city apartment with attractive interiors and convenient access to nearby facilities.',
    gallery: [
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 6,
    name: 'Luxury Garden Villa',
    location: 'Sarjapur, Bengaluru',
    type: 'Villa',
    price: '₹2.8 Crore',
    priceInLakhs: 280,
    beds: 4,
    baths: 4,
    area: '3400 sq.ft',
    description: 'A spacious villa with a garden-inspired setting, contemporary design and comfortable living areas.',
    gallery: [
      'https://images.unsplash.com/photo-1600047509782-20d39509f26d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 7,
    name: 'Modern Independent House',
    location: 'JP Nagar, Bengaluru',
    type: 'House',
    price: '₹1.8 Crore',
    priceInLakhs: 180,
    beds: 4,
    baths: 3,
    area: '2500 sq.ft',
    description: 'An independent home with a modern exterior, spacious rooms and a practical family layout.',
    gallery: [
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 8,
    name: 'Urban Luxury Apartment',
    location: 'Marathahalli, Bengaluru',
    type: 'Apartment',
    price: '₹78 Lakhs',
    priceInLakhs: 78,
    beds: 2,
    baths: 2,
    area: '1250 sq.ft',
    description: 'A modern apartment designed for comfortable city living with bright and functional spaces.',
    gallery: [
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85'
    ]
  },
  {
    id: 9,
    name: 'Premium Duplex House',
    location: 'Yelahanka, Bengaluru',
    type: 'House',
    price: '₹1.6 Crore',
    priceInLakhs: 160,
    beds: 4,
    baths: 4,
    area: '2300 sq.ft',
    description: 'A duplex-style home with generous living areas, modern design and comfortable family spaces.',
    gallery: [
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85'
    ]
  }
];

function PropertyCard({ property, onView }) {
  return (
    <article className="property-card">
      <img
        src={property.gallery[0]}
        alt={property.name}
        loading="lazy"
      />
      <div className="property-info">
        <p className="property-location">📍 {property.location}</p>
        <h3>{property.name}</h3>
        <h4>{property.price}</h4>
        <div className="property-features">
          <span>🛏 {property.beds} Beds</span>
          <span>🛁 {property.baths} Baths</span>
          <span>📐 {property.area}</span>
        </div>
        <button className="details-button" onClick={onView}>
          View Details
        </button>
      </div>
    </article>
  );
}

function PropertyModal({ property, onClose }) {
  const [activeImage, setActiveImage] = useState(0);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerMessage, setCustomerMessage] = useState(
    'I am interested in this property. Please share more details.'
  );

  if (!property) return null;

  function sendEnquiry(event) {
    event.preventDefault();

    const message = `Hello, I am interested in this property.

Property: ${property.name}
Location: ${property.location}
Price: ${property.price}

Name: ${customerName}
Phone: ${customerPhone}
Message: ${customerMessage}`;

    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`,
      '_blank',
      'noopener,noreferrer'
    );
  }

  function changeImage(direction) {
    setActiveImage((current) => (
      current + direction + property.gallery.length
    ) % property.gallery.length);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="property-modal"
        onClick={(event) => event.stopPropagation()}
      >
        <button className="close-modal" onClick={onClose} aria-label="Close">
          ×
        </button>

        <div className="gallery-container">
          <img
            className="gallery-main-image"
            src={property.gallery[activeImage]}
            alt={property.name}
          />
          <button
            className="gallery-arrow gallery-prev"
            onClick={() => changeImage(-1)}
            aria-label="Previous image"
          >
            ‹
          </button>
          <button
            className="gallery-arrow gallery-next"
            onClick={() => changeImage(1)}
            aria-label="Next image"
          >
            ›
          </button>
          <span className="gallery-counter">
            {activeImage + 1} / {property.gallery.length}
          </span>
        </div>

        <div className="gallery-thumbnails">
          {property.gallery.map((image, index) => (
            <button
              className={`thumbnail ${activeImage === index ? 'active-thumbnail' : ''}`}
              key={image}
              onClick={() => setActiveImage(index)}
              aria-label={`Show image ${index + 1}`}
            >
              <img src={image} alt={`Property view ${index + 1}`} />
            </button>
          ))}
        </div>

        <div className="modal-content advanced-modal-content">
          <p className="property-location">📍 {property.location}</p>
          <h2>{property.name}</h2>
          <h3>{property.price}</h3>
          <div className="property-features">
            <span>🛏 {property.beds} Bedrooms</span>
            <span>🛁 {property.baths} Bathrooms</span>
            <span>📐 {property.area}</span>
            <span>🏠 {property.type}</span>
          </div>
          <p>{property.description}</p>

          <h3 className="enquiry-heading">Interested in this property?</h3>
          <form className="enquiry-form" onSubmit={sendEnquiry}>
            <label htmlFor="customer-name">Your Name</label>
            <input
              id="customer-name"
              value={customerName}
              onChange={(event) => setCustomerName(event.target.value)}
              placeholder="Enter your name"
              required
            />

            <label htmlFor="customer-phone">Phone Number</label>
            <input
              id="customer-phone"
              type="tel"
              value={customerPhone}
              onChange={(event) => setCustomerPhone(event.target.value)}
              placeholder="Enter your phone number"
              pattern="[0-9+() -]{7,20}"
              required
            />

            <label htmlFor="customer-message">Message</label>
            <textarea
              id="customer-message"
              rows="3"
              value={customerMessage}
              onChange={(event) => setCustomerMessage(event.target.value)}
            />

            <button className="whatsapp-enquiry-button" type="submit">
              Enquire on WhatsApp
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [searchText, setSearchText] = useState('');
  const [selectedType, setSelectedType] = useState('All');
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const searchMatch =
        property.name.toLowerCase().includes(searchText.toLowerCase()) ||
        property.location.toLowerCase().includes(searchText.toLowerCase());

      const typeMatch =
        selectedType === 'All' || property.type === selectedType;

      const minMatch =
        minBudget === '' || property.priceInLakhs >= Number(minBudget);

      const maxMatch =
        maxBudget === '' || property.priceInLakhs <= Number(maxBudget);

      return searchMatch && typeMatch && minMatch && maxMatch;
    });
  }, [searchText, selectedType, minBudget, maxBudget]);

  function resetFilters() {
    setSearchText('');
    setSelectedType('All');
    setMinBudget('');
    setMaxBudget('');
  }

  return (
    <div className="website">
      <header className="navbar">
        <a className="logo" href="#home">PRESTIGE <span>PROPERTIES</span></a>

        <nav className="nav-links">
          <a href="#home">Home</a>
          <a href="#properties">Properties</a>
          <a href="#exterior">3D Exterior</a>
          <a href="#interior">Interior</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-button" href="#contact">Enquire Now</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="hero-tag">FIND YOUR PERFECT HOME</p>
            <h1>Discover a Home That <span>Inspires You</span></h1>
            <p className="hero-description">
              Explore beautiful homes, premium villas and modern apartments.
              Discover your next property with Prestige Properties.
            </p>
            <div className="hero-buttons">
              <a className="primary-button" href="#properties">
                Explore Properties
              </a>
              <a className="secondary-button" href="#exterior">
                Explore 3D Homes
              </a>
            </div>
          </div>
        </section>

        <section className="properties-section" id="properties">
          <div className="section-heading">
            <p className="section-tagline">OUR COLLECTION</p>
            <h2>Featured Properties</h2>
            <p>Find the perfect property for your future.</p>
          </div>

          <div className="search-panel">
            <div className="filter-field">
              <label htmlFor="location-search">Location or Property</label>
              <input
                id="location-search"
                type="text"
                placeholder="Search Bengaluru, Villa..."
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
            </div>

            <div className="filter-field">
              <label htmlFor="property-type">Property Type</label>
              <select
                id="property-type"
                value={selectedType}
                onChange={(event) => setSelectedType(event.target.value)}
              >
                <option value="All">All Properties</option>
                <option value="Villa">Villa</option>
                <option value="Apartment">Apartment</option>
                <option value="House">House</option>
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="min-budget">Minimum Budget (Lakhs)</label>
              <input
                id="min-budget"
                type="number"
                min="0"
                placeholder="Example: 50"
                value={minBudget}
                onChange={(event) => setMinBudget(event.target.value)}
              />
            </div>

            <div className="filter-field">
              <label htmlFor="max-budget">Maximum Budget (Lakhs)</label>
              <input
                id="max-budget"
                type="number"
                min="0"
                placeholder="Example: 150"
                value={maxBudget}
                onChange={(event) => setMaxBudget(event.target.value)}
              />
            </div>

            <div className="filter-actions">
              <button className="search-button" onClick={() => { }}>
                Search Properties
              </button>
              <button className="reset-button" onClick={resetFilters}>
                Reset
              </button>
            </div>
          </div>

          <p className="results-count">
            Showing {filteredProperties.length} of {properties.length} properties
          </p>

          <div className="property-grid">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onView={() => setSelectedProperty(property)}
              />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <div className="no-results">
              <h3>No properties found</h3>
              <p>Try changing your search or budget filters.</p>
              <button className="search-button" onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          )}
        </section>

        <House3D />
        <Interior3D />

        <section className="about-section" id="about">
          <div className="about-content">
            <p className="section-tagline">WHO WE ARE</p>
            <h2>About Prestige Properties</h2>
            <p>
              Prestige Properties is a real-estate website concept designed
              to help visitors explore residential properties through
              property listings, images and interactive 3D previews.
            </p>
            <p>
              Browse property options, explore home designs and contact us
              through WhatsApp to make an enquiry.
            </p>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-heading">
            <p className="section-tagline">GET IN TOUCH</p>
            <h2>Let's Find Your Dream Home</h2>
            <p>Contact us to enquire about a property.</p>
          </div>

          <div className="contact-card">
            <h3>Contact Prestige Properties</h3>
            <p>WhatsApp: +91 9740470766</p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello, I would like to enquire about your properties.')}`}
              target="_blank"
              rel="noreferrer"
            >
              Chat on WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <h3>PRESTIGE PROPERTIES</h3>
        <p>Discover homes. Explore possibilities.</p>
        <p>© {new Date().getFullYear()} Prestige Properties. All rights reserved.</p>
      </footer>

      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </div>
  );
}
