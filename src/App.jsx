import { useState } from 'react'
import { 
  X, 
  ChevronDown, 
  Phone, 
  User, 
  Play, 
  Clock, 
  MessageCircle, 
  MapPin, 
  Download, 
  Eye,
  Mail,
  MessageSquare,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Globe,
  CheckCircle,
  Image,
  Code,
  Brain
} from 'lucide-react'
import './App.css'

function App() {
  const [showBanner, setShowBanner] = useState(true)
  const [selectedDate, setSelectedDate] = useState('2025-08-06')
  const [showPopup, setShowPopup] = useState(false)
  const [selectedMember, setSelectedMember] = useState(null)

  return (
    <div className="app">
      {/* Top Banner */}
      {showBanner && (
        <div className="top-banner">
          <div className="banner-content">
            <div className="banner-left">
            </div>
            <button 
              className="banner-close"
              onClick={() => setShowBanner(false)}
            >
              <X size={16} />
            </button>
          </div>
        </div>
      )}

      {/* Header Navigation */}
      <header className="header">
        <div className="header-content">
          <div className="logo">
          <div className='footer-mainlogo'>
                <img src="https://www.varbs.us/wp-content/uploads/2024/12/VARBS-LLC-Logo-Img.png" alt="VARBS Logo" />
              </div>

          </div>
          
          <nav className="nav-links">
            <a href="#solutions">Solutions <ChevronDown size={12} /></a>
            <a href="#pricing">Pricing <ChevronDown size={12} /></a>
            <a href="#product">Product <ChevronDown size={12} /></a>
            <a href="#resources">Resources <ChevronDown size={12} /></a>
            <a href="#support">Support <ChevronDown size={12} /></a>
          </nav>

          <div className="header-actions">
            <button className="btn btn-secondary">Book demo</button>
            <button className="btn btn-primary">Try for free</button>
            <div className="header-icons">
              <Phone size={20} />
              <User size={20} />
              <span>Login</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-title">
              <h1>Book a 1-on-1 demo</h1>
              <Play size={24} />
            </div>
            
            <div className="hero-avatars">
              <div className="avatar">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face" 
                  alt="Team Member 1" 
                />
              </div>
              <div className="avatar">
                <img 
                  src="image/download.jpg" 
                  alt="Team Member 2" 
                />
              </div>
              <div className="avatar">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face" 
                  alt="Team Member 3" 
                />
              </div>
              <div className="avatar">
                <img 
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face" 
                  alt="Team Member 4" 
                />
              </div>
              <div className="avatar">
                <img 
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face" 
                  alt="Team Member 5" 
                />
              </div>
            </div>

            <div className="hero-details">
              <div className="detail-item">
                <Clock size={16} />
                <span>30 min</span>
              </div>
              <div className="detail-item">
                <MessageCircle size={16} />
                <span>English / Spanish</span>
              </div>
              <div className="detail-item">
                <MapPin size={16} />
                <span>Zoom</span>
              </div>
            </div>

            <p className="hero-description">
              Choose the day and time for your demo with a YourBrand rep. where you'll:
            </p>

            <ul className="hero-benefits">
              <li><CheckCircle size={16} /> See how the system fits your business</li>
              <li><CheckCircle size={16} /> Select the right pricing plan</li>
              <li><CheckCircle size={16} /> Get all your questions answered</li>
            </ul>

            <p className="hero-contact">
              You can always reach out to us via <strong>chat</strong> or <strong>call</strong>.
            </p>
          </div>

          <div className="hero-right">
            <div className="calendar-widget">
              <h3>Select a Date & Time</h3>
              <div className="calendar">
                <div className="calendar-header">
                  <button>‹</button>
                  <span>August 2025</span>
                  <button>›</button>
                </div>
                <div className="calendar-grid">
                  {/* Calendar days would go here */}
                  <div className="calendar-day selected">6</div>
                  <div className="calendar-day">7</div>
                  <div className="calendar-day">8</div>
                  {/* More days... */}
                </div>
                <div className="timezone">
                  <Globe size={16} />
                  <span>India Standard Time (4:36pm)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="why-choose">
        <div className="section-content">
          <div className="section-left">
            <img className='small-image' src="image/Illustration-for-presentation.png" alt="image" />
      </div>
          <div className="section-right">
            <h2>Why choose YourBrand?</h2>
            <p>
              Discover how YourBrand can transform your business with our comprehensive 
              solutions. Download our presentation to learn more about our features, 
              benefits, and success stories.
            </p>
            <button className="btn btn-download">
              <Download size={16} />
              Download
        </button>
            <p className="download-note">*No contact info required - just click and download</p>
          </div>
        </div>
      </section>

      {/* Service Section */}
      <section className="service-section">
        <div className="section-content">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>Comprehensive solutions designed to meet your business needs</p>
          </div>
          <div className="services-grid">
            {/* Website Designing */}
            <div className="service-card">
              <div className="service-icon">
                <Globe size={40} />
              </div>
              <h3>Website Designing</h3>
              <p>Website design involves creating the visual and functional elements of a website, including layout, color schemes, typography, and user experience, to enhance its appeal and usability. Contact today for attractive website design.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
            {/* Graphic Designing */}
            <div className="service-card">
              <div className="service-icon">
                <Image size={40} />
              </div>
              <h3>Graphic Designing</h3>
              <p>Graphic design brings your brand to life with visually stunning content. We craft designs that captivate audiences and elevate businesses.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
            {/* Digital Marketing */}
            <div className="service-card">
              <div className="service-icon">
                <Mail size={40} />
              </div>
              <h3>Digital Marketing</h3>
              <p>Digital marketing refers to the use of digital channels to promote a brand, product, or service. It includes SEO, PPC, social media, and email marketing.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
            {/* Web Development */}
            <div className="service-card">
              <div className="service-icon">
                <Code size={40} />
              </div>
              <h3>Web Development</h3>
              <p>Web-based development services that convert ideas into responsive websites with a real human perspective, focusing on usability and growth.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
            {/* AI Based Services */}
            <div className="service-card">
              <div className="service-icon">
                <Brain size={40} />
              </div>
              <h3>AI Based Services</h3>
              <p>AI-based services use machine learning and data analytics to automate tasks, make decisions, and optimize business processes for better efficiency and results.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
            {/* Social Media Marketing */}
            <div className="service-card">
              <div className="service-icon">
                <Instagram size={40} />
              </div>
              <h3>Social Media Marketing</h3>
              <p>Social media marketing is promoting a brand, product, or service using platforms like Facebook, Twitter, and Instagram to reach a target audience and grow your business.</p>
              <button className="btn btn-knowmore">Know More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Meet YourBrand Section */}
      

      {/* Sales Section */}
      

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-top">
            <div className="footer-left">
              <div className='footer-mainlogo'>
              
              </div>
              <div className="footer-contact">
                <span><Phone size={16} style={{verticalAlign: 'middle', marginRight: '6px'}} />+1 (888) 256-8312</span>
                <span><Mail size={16} style={{verticalAlign: 'middle', marginRight: '6px'}} />info@varbs.us</span>
                <span>919 North Market Street, Suite 950<br/>Wilmington, DE, 19801</span>
              </div>
              <div className="social-icons">
                <a href="https://facebook.com/yourpage" target="_blank" rel="noopener noreferrer" className="facebook"><Facebook size={20} /></a>
                <a href="https://instagram.com/yourpage" target="_blank" rel="noopener noreferrer" className="instagram"><Instagram size={20} /></a>
                <a href="https://twitter.com/yourpage" target="_blank" rel="noopener noreferrer" className="twitter"><Twitter size={20} /></a>
                <a href="https://linkedin.com/company/yourpage" target="_blank" rel="noopener noreferrer" className="linkedin"><Linkedin size={20} /></a>
                <a href="https://youtube.com/@yourpage" target="_blank" rel="noopener noreferrer" className="youtube"><Youtube size={20} /></a>
              </div>
            </div>
            <div className="footer-center">
              <div className="footer-services-row">
                <a href="#call-center">Call Center Solutions</a>
                <a href="#customer-support">Customer Support</a>
                <a href="#cloud-infrastructure">Cloud Infrastructure</a>
                <a href="#team-management">Team Management</a>
                <a href="#data-analytics">Data Analytics</a>
                <a href="#integration">Integration Services</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
      {/* Copyright Section */}
      <div className="copyright-section">
       
         <span>Copyright @</span> 2025 VARBS. All rights reserved.
      </div>

      {/* Animated Popup */}
      {showPopup && selectedMember && (
        <div className="popup-overlay" onClick={() => setShowPopup(false)}>
          <div className="popup-content" onClick={(e) => e.stopPropagation()}>
            <button className="popup-close" onClick={() => setShowPopup(false)}>
              <X size={24} />
            </button>
            <div className="popup-image">
              <img src={selectedMember.image} alt={selectedMember.name} />
            </div>
            <div className="popup-info">
              <h3>{selectedMember.name}</h3>
              <p className="popup-role">{selectedMember.role}</p>
              <p className="popup-description">{selectedMember.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
