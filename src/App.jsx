
import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    bedrooms: 4,
    bathrooms: 4,
    area: '3200 sq.ft',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1000',
    description: 'A spacious modern villa with premium architecture and elegant interiors.'
  },
  {
    id: 2,
    name: 'Premium Family Apartment',
    location: 'Electronic City, Bengaluru',
    type: 'Apartment',
    price: '₹85 Lakh',
    bedrooms: 3,
    bathrooms: 2,
    area: '1650 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',
    description: 'A comfortable family apartment with modern facilities.'
  },
  {
    id: 3,
    name: 'Contemporary Independent House',
    location: 'Sarjapur, Bengaluru',
    type: 'House',
    price: '₹1.8 Crore',
    bedrooms: 4,
    bathrooms: 3,
    area: '2600 sq.ft',
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1000',
    description: 'An elegant independent home with spacious living areas.'
  },
  {
    id: 4,
    name: 'Elegant Luxury Apartment',
    location: 'Hebbal, Bengaluru',
    type: 'Apartment',
    price: '₹1.2 Crore',
    bedrooms: 3,
    bathrooms: 3,
    area: '1850 sq.ft',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',
    description: 'A stylish apartment designed for comfortable city living.'
  },
  {
    id: 5,
    name: 'Modern Garden Villa',
    location: 'Sarjapur Road, Bengaluru',
    type: 'Villa',
    price: '₹3.1 Crore',
    bedrooms: 5,
    bathrooms: 4,
    area: '3800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=1000',
    description: 'A beautiful villa with a garden and contemporary design.'
  },
  {
    id: 6,
    name: 'Urban Lifestyle Home',
    location: 'Marathahalli, Bengaluru',
    type: 'Apartment',
    price: '₹95 Lakh',
    bedrooms: 2,
    bathrooms: 2,
    area: '1400 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1000',
    description: 'A thoughtfully designed home with a modern interior.'
  },
  {
    id: 7,
    name: 'Premium Duplex House',
    location: 'Yelahanka, Bengaluru',
    type: 'House',
    price: '₹1.6 Crore',
    bedrooms: 4,
    bathrooms: 3,
    area: '2800 sq.ft',
    image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1000',
    description: 'A spacious duplex with beautiful architectural details.'
  },
  {
    id: 8,
    name: 'Signature Luxury Residence',
    location: 'Indiranagar, Bengaluru',
    type: 'Villa',
    price: '₹4.2 Crore',
    bedrooms: 5,
    bathrooms: 5,
    area: '4200 sq.ft',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000',
    description: 'An exclusive residence with refined spaces and premium finishes.'
  },
  {
    id: 9,
    name: 'Classic City Apartment',
    location: 'Rajajinagar, Bengaluru',
    type: 'Apartment',
    price: '₹78 Lakh',
    bedrooms: 2,
    bathrooms: 2,
    area: '1250 sq.ft',
    image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1000',
    description: 'A practical and elegant apartment in a convenient location.'
  }
];

function PropertyCard({ property, onSelect }) {
  return (
    <motion.article
      className="property-card"
      whileHover={{ y: -7 }}
      transition={{ duration: 0.3 }}
    >
      <div className="property-image">
        <img src={property.image} alt={property.name} />
        <span className="property-type">{property.type}</span>
      </div>

      <div className="property-info">
        <p className="property-location">{property.location}</p>
        <h3>{property.name}</h3>
        <h4>{property.price}</h4>

        <div className="property-details">
          <span>{property.bedrooms} Beds</span>
          <span>{property.bathrooms} Baths</span>
          <span>{property.area}</span>
        </div>

        <button
          className="property-view-button"
          onClick={() => onSelect(property)}
        >
          View Property
        </button>
      </div>
    </motion.article>
  );
}

function PropertyModal({ property, onClose }) {
  if (!property) return null;

  const whatsappMessage = encodeURIComponent(
    `Hello, I am interested in ${property.name} at ${property.location}. Please share more details.`
  );

  return (
    <AnimatePresence>
      <motion.div
        className="property-modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="property-modal"
          initial={{ scale: 0.9, y: 30 }}
          animate={{ scale: 1, y: 0 }}
          exit={{ scale: 0.9, y: 30 }}
          onClick={(event) => event.stopPropagation()}
        >
          <button
            className="modal-close"
            onClick={onClose}
            aria-label="Close property details"
          >
            ×
          </button>

          <img src={property.image} alt={property.name} />

          <div className="modal-content">
            <p>{property.location}</p>
            <h2>{property.name}</h2>
            <h3>{property.price}</h3>
            <p>{property.description}</p>

            <div className="modal-details">
              <span>{property.bedrooms} Bedrooms</span>
              <span>{property.bathrooms} Bathrooms</span>
              <span>{property.area}</span>
            </div>

            <a
              className="whatsapp-button"
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`}
              target="_blank"
              rel="noreferrer"
            >
              Enquire on WhatsApp
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [selectedProperty, setSelectedProperty] = useState(null);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.name.toLowerCase().includes(search.toLowerCase()) ||
        property.location.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        filterType === 'All' || property.type === filterType;

      return matchesSearch && matchesType;
    });
  }, [search, filterType]);

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="#home">
          PRESTIGE<span> PROPERTIES</span>
        </a>

        <nav className="main-navigation">
          <a href="#home">Home</a>
          <a href="#properties">Properties</a>
          <a href="#exterior">Exterior 3D</a>
          <a href="#interior">Interior 3D</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-contact"
          href={`https://wa.me/${WHATSAPP_NUMBER}`}
          target="_blank"
          rel="noreferrer"
        >
          Contact Us
        </a>
      </header>

      <main>
        <section className="hero-section" id="home">
          <div className="hero-content">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              FIND YOUR PERFECT HOME
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
            >
              Discover a Home
              <br />
              Beyond Imagination.
            </motion.h1>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              Explore exceptional properties and experience
              your future home in 3D.
            </motion.span>

            <div className="hero-actions">
              <a href="#properties" className="primary-button">
                Explore Properties
              </a>
              <a href="#exterior" className="secondary-button">
                Experience 3D
              </a>
            </div>
          </div>
        </section>

        <section className="properties-section" id="properties">
          <div className="section-heading">
            <p>OUR COLLECTION</p>
            <h2>Discover Exceptional Properties</h2>
            <span>
              Find a home that reflects your lifestyle.
            </span>
          </div>

          <div className="property-filters">
            <input
              type="search"
              placeholder="Search by property or location..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={filterType}
              onChange={(event) => setFilterType(event.target.value)}
            >
              <option value="All">All Properties</option>
              <option value="Villa">Villas</option>
              <option value="Apartment">Apartments</option>
              <option value="House">Independent Houses</option>
            </select>
          </div>

          <div className="properties-grid">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onSelect={setSelectedProperty}
              />
            ))}
          </div>

          {filteredProperties.length === 0 && (
            <p className="no-properties">
              No properties found. Try another search.
            </p>
          )}
        </section>

        <section className="viewer-section" id="exterior">
          <div className="section-heading">
            <p>360° ARCHITECTURAL VIEW</p>
            <h2>Explore the Exterior</h2>
            <span>
              Rotate and zoom to discover the house from every angle.
            </span>
          </div>

          <House3D />
        </section>

        <section className="viewer-section interior-section" id="interior">
          <div className="section-heading">
            <p>STEP INSIDE</p>
            <h2>Explore the Interior</h2>
            <span>
              Discover the spaces and design of your future home.
            </span>
          </div>

          <Interior3D />
        </section>

        <section className="about-section" id="about">
          <div className="section-heading">
            <p>ABOUT PRESTIGE PROPERTIES</p>
            <h2>More Than Just a Property</h2>
          </div>

          <p className="about-description">
            We bring property discovery closer to reality.
            Explore selected homes, discover architectural details,
            and experience properties through interactive 3D views.
          </p>
        </section>

        <section className="contact-section" id="contact">
          <p>LET'S FIND YOUR DREAM HOME</p>
          <h2>Your Next Chapter Starts Here.</h2>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Contact Us on WhatsApp
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home">
          PRESTIGE<span> PROPERTIES</span>
        </a>
        <p>© {new Date().getFullYear()} Prestige Properties. All rights reserved.</p>
      </footer>

      <PropertyModal
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
      />
    </div>
  );
}
