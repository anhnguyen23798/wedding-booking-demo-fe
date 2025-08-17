import React, { useState } from 'react';
import api from '../services/api';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

// Styles object for consistent styling
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem',
    fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
    backgroundColor: '#f8fafc',
    minHeight: '100vh'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
    color: '#1e293b'
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '700',
    marginBottom: '0.5rem',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
    backgroundClip: 'text'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#64748b',
    fontWeight: '400'
  },
  formContainer: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2.5rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0'
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column'
  },
  label: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  input: {
    padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    transition: 'all 0.2s ease',
    backgroundColor: '#f8fafc',
    ':focus': {
      outline: 'none',
      borderColor: '#667eea',
      backgroundColor: 'white',
      boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.1)'
    }
  },
  select: {
    padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    backgroundColor: '#f8fafc',
    cursor: 'pointer',
    transition: 'all 0.2s ease'
  },
  textarea: {
    padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    resize: 'vertical',
    minHeight: '100px',
    fontFamily: 'inherit',
    backgroundColor: '#f8fafc',
    transition: 'all 0.2s ease'
  },
  summaryCard: {
    backgroundColor: '#f1f5f9',
    borderRadius: '16px',
    padding: '1.5rem',
    marginBottom: '2rem',
    border: '1px solid #e2e8f0'
  },
  summaryTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '1rem',
    textAlign: 'center'
  },
  summaryGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem'
  },
  summaryItem: {
    textAlign: 'center',
    padding: '1rem',
    backgroundColor: 'white',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  },
  summaryLabel: {
    fontSize: '0.875rem',
    color: '#64748b',
    marginBottom: '0.25rem'
  },
  summaryValue: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#1e293b'
  },
  priceHighlight: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#059669',
    textAlign: 'center',
    marginTop: '0.5rem'
  },
  paymentSection: {
    backgroundColor: '#f8fafc',
    borderRadius: '16px',
    padding: '2rem',
    border: '1px solid #e2e8f0',
    marginTop: '2rem'
  },
  paymentTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '1.5rem',
    textAlign: 'center'
  },
  cardElement: {
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    padding: '1rem',
    backgroundColor: 'white',
    marginBottom: '1rem'
  },
  submitButton: {
    width: '100%',
    padding: '1rem 2rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1.125rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    ':hover': {
      backgroundColor: '#5a67d8',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 25px -5px rgba(102, 126, 234, 0.4)'
    },
    ':disabled': {
      backgroundColor: '#94a3b8',
      cursor: 'not-allowed',
      transform: 'none'
    }
  },
  successMessage: {
    backgroundColor: '#d1fae5',
    border: '1px solid #10b981',
    borderRadius: '12px',
    padding: '1rem',
    color: '#065f46',
    textAlign: 'center',
    fontSize: '1.125rem',
    fontWeight: '600',
    marginTop: '1rem'
  },
  errorMessage: {
    backgroundColor: '#fee2e2',
    border: '1px solid #ef4444',
    borderRadius: '12px',
    padding: '1rem',
    color: '#991b1b',
    textAlign: 'center',
    marginBottom: '1rem'
  },
  depositInfo: {
    backgroundColor: '#dbeafe',
    border: '1px solid #3b82f6',
    borderRadius: '12px',
    padding: '1rem',
    color: '#1e40af',
    textAlign: 'center',
    marginBottom: '1rem',
    fontWeight: '600'
  }
};

function DepositForm({ bookingData, onSucceeded }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deposit, setDeposit] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/api/bookings', bookingData);
      const { clientSecret, depositAmount } = data;
      setDeposit(depositAmount);
      const result = await stripe.confirmCardPayment(clientSecret, {
        payment_method: { card: elements.getElement(CardElement) }
      });

      if (result.error) {
        setError(result.error.message || 'Payment failed');
      } else if (result.paymentIntent && result.paymentIntent.status === 'succeeded') {
        onSucceeded();
      }
    } catch (err) {
      setError(err?.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  const depositAmount = (bookingData.totalPrice * bookingData.depositPercent) / 100;

  return (
    <div style={styles.paymentSection}>
      <h3 style={styles.paymentTitle}>💳 Payment Information</h3>
      
      {deposit !== null && (
        <div style={styles.depositInfo}>
          ✅ Deposit charged: ${deposit}
        </div>
      )}
      
      {error && <div style={styles.errorMessage}>❌ {error}</div>}
      
      <form onSubmit={handleSubmit}>
        <div style={styles.cardElement}>
          <CardElement 
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#9e2146',
                },
              },
            }}
          />
        </div>
        
        <button 
          type="submit" 
          disabled={!stripe || loading}
          style={{
            ...styles.submitButton,
            backgroundColor: loading ? '#94a3b8' : '#667eea'
          }}
        >
          {loading ? '🔄 Processing Payment...' : `💳 Pay Deposit $${depositAmount.toFixed(2)}`}
        </button>
      </form>
    </div>
  );
}

export default function BookingPage() {
  const [form, setForm] = useState({
    customerName: 'Anh Nguyen',
    customerEmail: 'anhnguyen23798@gmail.com',
    date: new Date().toISOString().slice(0,10),
    hall: 'Hall A',
    package: 'Standard',
    guests: 100,
    notes: '',
    totalPrice: 5000,
    currency: 'usd',
    depositPercent: 30
  });
  const [done, setDone] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ 
      ...prev, 
      [name]: name === 'guests' || name === 'totalPrice' || name === 'depositPercent' ? Number(value) : value 
    }));
  };

  const depositAmount = (form.totalPrice * form.depositPercent) / 100;
  const remainingAmount = form.totalPrice - depositAmount;

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>🎉 Wedding Booking</h1>
        <p style={styles.subtitle}>Create your perfect wedding celebration with our premium services</p>
      </div>

      <div style={styles.formContainer}>
        <div style={styles.formGrid}>
          <div style={styles.formGroup}>
            <label style={styles.label}>👤 Full Name</label>
            <input 
              style={styles.input}
              name="customerName" 
              value={form.customerName} 
              onChange={onChange}
              placeholder="Enter your full name"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>📧 Email Address</label>
            <input 
              style={styles.input}
              type="email" 
              name="customerEmail" 
              value={form.customerEmail} 
              onChange={onChange}
              placeholder="Enter your email"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>📅 Event Date</label>
            <input 
              style={styles.input}
              type="date" 
              name="date" 
              value={form.date} 
              onChange={onChange}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>🏛️ Hall Selection</label>
            <select 
              style={styles.select}
              name="hall" 
              value={form.hall} 
              onChange={onChange}
            >
              <option value="Hall A">Hall A - Grand Ballroom</option>
              <option value="Hall B">Hall B - Intimate Garden</option>
              <option value="Hall C">Hall C - Modern Terrace</option>
              <option value="Hall D">Hall D - Classic Palace</option>
            </select>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>📦 Package Type</label>
            <select 
              style={styles.select}
              name="package" 
              value={form.package} 
              onChange={onChange}
            >
              <option value="Basic">Basic Package</option>
              <option value="Standard">Standard Package</option>
              <option value="Premium">Premium Package</option>
              <option value="Luxury">Luxury Package</option>
            </select>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>👥 Number of Guests</label>
            <input 
              style={styles.input}
              type="number" 
              name="guests" 
              value={form.guests} 
              onChange={onChange}
              min="1"
              max="500"
              placeholder="Enter guest count"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>💰 Total Price (USD)</label>
            <input 
              style={styles.input}
              type="number" 
              name="totalPrice" 
              value={form.totalPrice} 
              onChange={onChange}
              min="100"
              step="100"
              placeholder="Enter total price"
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>💳 Deposit Percentage</label>
            <input 
              style={styles.input}
              type="number" 
              name="depositPercent" 
              value={form.depositPercent} 
              onChange={onChange}
              min="10"
              max="50"
              step="5"
              placeholder="Enter deposit %"
            />
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>📝 Special Notes & Requirements</label>
          <textarea 
            style={styles.textarea}
            name="notes" 
            value={form.notes} 
            onChange={onChange}
            placeholder="Any special requests, dietary requirements, or additional notes for your special day..."
          />
        </div>

        <div style={styles.summaryCard}>
          <h3 style={styles.summaryTitle}>📊 Booking Summary</h3>
          <div style={styles.summaryGrid}>
            <div style={styles.summaryItem}>
              <div style={styles.summaryLabel}>Total Price</div>
              <div style={styles.summaryValue}>${form.totalPrice.toLocaleString()}</div>
            </div>
            <div style={styles.summaryItem}>
              <div style={styles.summaryLabel}>Deposit ({form.depositPercent}%)</div>
              <div style={styles.summaryValue}>${depositAmount.toFixed(2)}</div>
            </div>
            <div style={styles.summaryItem}>
              <div style={styles.summaryLabel}>Remaining Balance</div>
              <div style={styles.summaryValue}>${remainingAmount.toFixed(2)}</div>
            </div>
            <div style={styles.summaryItem}>
              <div style={styles.summaryLabel}>Event Date</div>
              <div style={styles.summaryValue}>{new Date(form.date).toLocaleDateString()}</div>
            </div>
          </div>
          <div style={styles.priceHighlight}>
            💰 Total Investment: ${form.totalPrice.toLocaleString()}
          </div>
        </div>

        <Elements stripe={stripePromise}>
          <DepositForm bookingData={form} onSucceeded={() => setDone(true)} />
        </Elements>

        {done && (
          <div style={styles.successMessage}>
            🎉 Congratulations! Your deposit has been successfully processed. 
            We'll contact you shortly to discuss the next steps for your contract and final invoice.
          </div>
        )}
      </div>
    </div>
  );
}
