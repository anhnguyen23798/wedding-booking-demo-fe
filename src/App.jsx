import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import BookingPage from './pages/BookingPage';
import HistoryPage from './pages/HistoryPage';
import AdminPage from './pages/AdminPage';

// Styles object for consistent styling
const styles = {
  app: {
    minHeight: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif"
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem'
  },
  navbar: {
    backgroundColor: 'white',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    borderBottom: '1px solid #e2e8f0',
    position: 'sticky',
    top: 0,
    zIndex: 1000,
    backdropFilter: 'blur(8px)',
    backgroundColor: 'rgba(255, 255, 255, 0.95)'
  },
  navbarContainer: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1rem',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: '70px'
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    textDecoration: 'none',
    color: '#1e293b'
  },
  logoIcon: {
    fontSize: '2rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  navLink: {
    padding: '0.75rem 1.25rem',
    borderRadius: '12px',
    textDecoration: 'none',
    color: '#64748b',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  navLinkActive: {
    color: '#667eea',
    backgroundColor: '#f1f5f9',
    fontWeight: '600'
  },
  navLinkHover: {
    ':hover': {
      color: '#1e293b',
      backgroundColor: '#f8fafc'
    }
  },
  navIcon: {
    fontSize: '1.1rem'
  },
  mainContent: {
    padding: '2rem 0'
  },
  mobileMenuButton: {
    display: 'none',
    padding: '0.5rem',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: 'transparent',
    cursor: 'pointer',
    color: '#64748b'
  },
  mobileMenu: {
    display: 'none',
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: 'white',
    borderTop: '1px solid #e2e8f0',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    padding: '1rem'
  },
  mobileNavLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem'
  },
  mobileNavLink: {
    padding: '1rem',
    borderRadius: '8px',
    textDecoration: 'none',
    color: '#64748b',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  },
  mobileNavLinkActive: {
    color: '#667eea',
    backgroundColor: '#f1f5f9',
    fontWeight: '600'
  }
};

// Responsive styles
const responsiveStyles = {
  '@media (max-width: 768px)': {
    navbarContainer: {
      padding: '0 1rem'
    },
    navLinks: {
      display: 'none'
    },
    mobileMenuButton: {
      display: 'block'
    },
    mobileMenu: {
      display: 'block'
    }
  }
};

function Navbar() {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const isActive = (path) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  const NavLink = ({ to, children, icon, path }) => {
    const active = isActive(path || to);
    const baseStyle = { ...styles.navLink, ...(active ? styles.navLinkActive : {}) };
    
    return (
      <Link 
        to={to} 
        style={baseStyle}
        onClick={closeMobileMenu}
      >
        <span style={styles.navIcon}>{icon}</span>
        {children}
      </Link>
    );
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.navbarContainer}>
        <Link to="/" style={styles.logo}>
          <span style={styles.logoIcon}>💒</span>
          <span style={styles.logoText}>Wedding Booking</span>
        </Link>

        {/* Desktop Navigation */}
        <div style={styles.navLinks}>
          <NavLink to="/" icon="📅" path="/">
            Booking
          </NavLink>
          <NavLink to="/history" icon="📚" path="/history">
            History
          </NavLink>
          <NavLink to="/admin" icon="⚙️" path="/admin">
            Admin
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button 
          style={styles.mobileMenuButton}
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div style={styles.mobileMenu}>
          <div style={styles.mobileNavLinks}>
            <Link 
              to="/" 
              style={{
                ...styles.mobileNavLink,
                ...(isActive('/') ? styles.mobileNavLinkActive : {})
              }}
              onClick={closeMobileMenu}
            >
              <span style={styles.navIcon}>📅</span>
              Booking
            </Link>
            <Link 
              to="/history" 
              style={{
                ...styles.mobileNavLink,
                ...(isActive('/history') ? styles.mobileNavLinkActive : {})
              }}
              onClick={closeMobileMenu}
            >
              <span style={styles.navIcon}>📚</span>
              History
            </Link>
            <Link 
              to="/admin" 
              style={{
                ...styles.mobileNavLink,
                ...(isActive('/admin') ? styles.mobileNavLinkActive : {})
              }}
              onClick={closeMobileMenu}
            >
              <span style={styles.navIcon}>⚙️</span>
              Admin
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

export default function App() {
  return (
    <div style={styles.app}>
      <Navbar />
      <div style={styles.container}>
        <main style={styles.mainContent}>
          <Routes>
            <Route path="/" element={<BookingPage />} />
            <Route path="/history" element={<HistoryPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
