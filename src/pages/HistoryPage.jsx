import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { CardElement, Elements, useElements, useStripe } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);

// Styles object for consistent styling
const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '2rem'
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem'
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
  searchCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0'
  },
  searchForm: {
    display: 'flex',
    gap: '1rem',
    alignItems: 'flex-end',
    flexWrap: 'wrap'
  },
  formGroup: {
    flex: 1,
    minWidth: '200px'
  },
  label: {
    display: 'block',
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '0.5rem',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    border: '2px solid #e2e8f0',
    borderRadius: '12px',
    fontSize: '1rem',
    transition: 'all 0.2s ease',
    backgroundColor: '#f8fafc',
    boxSizing: 'border-box'
  },
  searchButton: {
    padding: '0.75rem 2rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    whiteSpace: 'nowrap'
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0',
    overflow: 'hidden'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    fontSize: '0.875rem'
  },
  tableHeader: {
    backgroundColor: '#f8fafc',
    borderBottom: '2px solid #e2e8f0'
  },
  tableHeaderCell: {
    padding: '1rem',
    textAlign: 'left',
    fontWeight: '600',
    color: '#374151',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontSize: '0.75rem'
  },
  tableRow: {
    borderBottom: '1px solid #f1f5f9',
    transition: 'all 0.2s ease'
  },
  tableCell: {
    padding: '1rem',
    color: '#374151',
    verticalAlign: 'top'
  },
  statusBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.25rem',
    padding: '0.25rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  statusPending: {
    backgroundColor: '#fef3c7',
    color: '#92400e',
    border: '1px solid #f59e0b'
  },
  statusDepositPaid: {
    backgroundColor: '#dbeafe',
    color: '#1e40af',
    border: '1px solid #3b82f6'
  },
  statusPaid: {
    backgroundColor: '#d1fae5',
    color: '#065f46',
    border: '1px solid #10b981'
  },
  statusFailed: {
    backgroundColor: '#fee2e2',
    color: '#991b1b',
    border: '1px solid #ef4444'
  },
  emptyState: {
    textAlign: 'center',
    padding: '3rem',
    color: '#64748b'
  },
  emptyIcon: {
    fontSize: '4rem',
    marginBottom: '1rem',
    opacity: 0.5
  },
  emptyTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    marginBottom: '0.5rem',
    color: '#374151'
  },
  emptyText: {
    fontSize: '1rem',
    color: '#64748b'
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    marginBottom: '2rem'
  },
  statCard: {
    backgroundColor: 'white',
    borderRadius: '16px',
    padding: '1.5rem',
    textAlign: 'center',
    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    border: '1px solid #e2e8f0'
  },
  statValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem'
  },
  statLabel: {
    fontSize: '0.875rem',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    fontWeight: '600'
  },
  loadingSpinner: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    fontSize: '1.5rem'
  },
  // Detail button styles
  detailButton: {
    padding: '0.5rem 1rem',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '0.875rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  // Modal styles
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
    padding: '1rem'
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    maxWidth: '800px',
    width: '100%',
    maxHeight: '80vh',
    overflow: 'auto',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    position: 'relative'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid #e2e8f0'
  },
  modalTitle: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#1e293b'
  },
  closeButton: {
    backgroundColor: 'transparent',
    border: 'none',
    fontSize: '1.5rem',
    cursor: 'pointer',
    color: '#64748b',
    padding: '0.5rem',
    borderRadius: '8px',
    transition: 'all 0.2s ease'
  },
  modalSection: {
    marginBottom: '2rem'
  },
  sectionTitle: {
    fontSize: '1.125rem',
    fontWeight: '600',
    color: '#374151',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  },
  infoGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1rem',
    marginBottom: '1rem'
  },
  infoItem: {
    backgroundColor: '#f8fafc',
    padding: '1rem',
    borderRadius: '12px',
    border: '1px solid #e2e8f0'
  },
  infoLabel: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: '#64748b',
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
    marginBottom: '0.5rem'
  },
  infoValue: {
    fontSize: '1rem',
    color: '#1e293b',
    fontWeight: '500'
  },
  downloadSection: {
    backgroundColor: '#f1f5f9',
    borderRadius: '16px',
    padding: '1.5rem',
    border: '1px solid #e2e8f0'
  },
  downloadButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginRight: '1rem',
    marginBottom: '0.5rem'
  },
  downloadButtonSecondary: {
    backgroundColor: '#3b82f6'
  },
  noDocuments: {
    textAlign: 'center',
    padding: '2rem',
    color: '#64748b',
    fontStyle: 'italic'
  },
  // Payment modal specific styles
  paymentAmount: {
    backgroundColor: '#f8fafc',
    padding: '2rem',
    borderRadius: '16px',
    border: '2px solid #e2e8f0',
    textAlign: 'center'
  },
  paymentAmountValue: {
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '0.5rem'
  },
  paymentAmountLabel: {
    fontSize: '1rem',
    color: '#64748b'
  },
  paymentInstructions: {
    backgroundColor: '#fef3c7',
    padding: '1rem',
    borderRadius: '12px',
    border: '1px solid #f59e0b',
    color: '#92400e'
  },
  paymentIntentId: {
    fontSize: '0.875rem',
    fontFamily: 'monospace',
    backgroundColor: '#f1f5f9',
    padding: '0.5rem',
    borderRadius: '6px'
  }
};

function FinalPaymentForm({ paymentInfo, onSucceeded, closePaymentModal }) {
  console.log('FinalPaymentForm paymentInfo', paymentInfo)
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const result = await stripe.confirmCardPayment(paymentInfo.clientSecret, {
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

  return (
    <div style={styles.paymentSection}>
      <h3 style={styles.paymentTitle}>💳 Payment Information</h3>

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

        <div style={styles.modalSection}>
          <div style={{
            display: 'flex',
            gap: '1rem',
            marginTop: '28px',
            justifyContent: 'center',
            flexWrap: 'wrap'
          }}>
            <button
              style={{
                ...styles.downloadButton,
                backgroundColor: '#10b981',
                fontSize: '1.1rem',
                padding: '1rem 2rem'
              }}
              onClick={handleSubmit}
            >
              {loading ? '🔄 Processing Payment...' : `💳 Process Payment`}
            </button>

            <button
              style={{
                ...styles.downloadButton,
                backgroundColor: '#64748b',
                fontSize: '1.1rem',
                padding: '1rem 2rem'
              }}
              onClick={closePaymentModal}
            >
              ❌ Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default function HistoryPage() {
  const [email, setEmail] = useState('anhnguyen23798@gmail.com');
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [finalPaymentLoading, setFinalPaymentLoading] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentInfo, setPaymentInfo] = useState(null);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    depositPaid: 0,
    paid: 0
  });

  const load = async () => {
    if (!email.trim()) {
      alert('Please enter an email address');
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.get('/api/bookings/me', { params: { email } });
      setRows(data);

      // Calculate stats
      const statsData = {
        total: data.length,
        pending: data.filter(b => b.paymentStatus === 'pending').length,
        depositPaid: data.filter(b => b.paymentStatus === 'deposit_paid').length,
        paid: data.filter(b => b.paymentStatus === 'paid').length
      };
      setStats(statsData);
    } catch (error) {
      console.error('Error loading bookings:', error);
      alert('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (email) load();
  }, []);

  const getStatusBadge = (status) => {
    const statusStyles = {
      pending: styles.statusPending,
      deposit_paid: styles.statusDepositPaid,
      paid: styles.statusPaid,
      failed: styles.statusFailed
    };

    const statusLabels = {
      pending: '⏳ Pending',
      deposit_paid: '💰 Deposit Paid',
      paid: '✅ Paid',
      failed: '❌ Failed'
    };

    return (
      <span style={{ ...styles.statusBadge, ...statusStyles[status] }}>
        {statusLabels[status] || status}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatPrice = (price, currency = 'usd') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency.toUpperCase()
    }).format(price);
  };

  const openDetailModal = (booking) => {
    setSelectedBooking(booking);
    setShowModal(true);
  };

  const closeDetailModal = () => {
    setShowModal(false);
    setSelectedBooking(null);
  };

  const downloadDocument = (url, filename) => {
    if (!url) return;

    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFinalPayment = async (booking) => {
    const remainingAmount = booking.totalPrice - booking.depositAmount;

    setFinalPaymentLoading(true);
    try {
      // Create final payment PaymentIntent
      const { data } = await api.post('/api/bookings/final-payment', {
        bookingId: booking._id
      });

      // Set payment information and show payment modal
      setPaymentInfo({
        ...data,
        booking: booking,
        remainingAmount: remainingAmount
      });
      setShowPaymentModal(true);

    } catch (error) {
      console.error('Error creating final payment:', error);
      alert(error.response?.data?.message || 'Failed to create final payment.');
    } finally {
      setFinalPaymentLoading(false);
    }
  };

  const closePaymentModal = () => {
    setShowPaymentModal(false);
    setPaymentInfo(null);
  };

  const handlePaymentSuccess = () => {
    closePaymentModal();
    closeDetailModal();
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>📚 Booking History</h1>
        <p style={styles.subtitle}>View and manage all your wedding bookings in one place</p>
      </div>

      {/* Search Section */}
      <div style={styles.searchCard}>
        <div style={styles.searchForm}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Email Address</label>
            <input
              style={styles.input}
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email address"
            />
          </div>
          <button
            style={styles.searchButton}
            onClick={load}
            disabled={loading}
          >
            {loading ? '🔄 Loading...' : '🔍 Search Bookings'}
          </button>
        </div>
      </div>

      {/* Statistics */}
      {rows.length > 0 && (
        <div style={styles.statsGrid}>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.total}</div>
            <div style={styles.statLabel}>Total Bookings</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.pending}</div>
            <div style={styles.statLabel}>Pending</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.depositPaid}</div>
            <div style={styles.statLabel}>Deposit Paid</div>
          </div>
          <div style={styles.statCard}>
            <div style={styles.statValue}>{stats.paid}</div>
            <div style={styles.statLabel}>Fully Paid</div>
          </div>
        </div>
      )}

      {/* Results Table */}
      <div style={styles.tableCard}>
        {loading ? (
          <div style={styles.loadingSpinner}>
            🔄 Loading your bookings...
          </div>
        ) : rows.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📭</div>
            <div style={styles.emptyTitle}>No Bookings Found</div>
            <div style={styles.emptyText}>
              {email ? `No bookings found for ${email}. Try a different email or create a new booking.` : 'Enter an email address to search for bookings.'}
            </div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.tableHeaderCell}>Event Date</th>
                  <th style={styles.tableHeaderCell}>Hall</th>
                  <th style={styles.tableHeaderCell}>Package</th>
                  <th style={styles.tableHeaderCell}>Guests</th>
                  <th style={styles.tableHeaderCell}>Total Price</th>
                  <th style={styles.tableHeaderCell}>Payment Status</th>
                  <th style={styles.tableHeaderCell}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(b => (
                  <tr key={b._id} style={styles.tableRow}>
                    <td style={styles.tableCell}>
                      <strong>{formatDate(b.date)}</strong>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{ fontWeight: '500' }}>{b.hall}</span>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{
                        backgroundColor: '#f1f5f9',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {b.package}
                      </span>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{ fontWeight: '500' }}>{b.guests}</span> guests
                    </td>
                    <td style={styles.tableCell}>
                      <strong>{formatPrice(b.totalPrice, b.currency)}</strong>
                    </td>
                    <td style={styles.tableCell}>
                      {getStatusBadge(b.paymentStatus)}
                    </td>
                    <td style={styles.tableCell}>
                      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                        <button
                          style={styles.detailButton}
                          onClick={() => openDetailModal(b)}
                        >
                          Detail
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      {showModal && selectedBooking && (
        <div style={styles.modalOverlay} onClick={closeDetailModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>📋 Booking Details</h2>
              <button style={styles.closeButton} onClick={closeDetailModal}>
                ✕
              </button>
            </div>

            {/* Customer Information */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>👤 Customer Information</h3>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Full Name</div>
                  <div style={styles.infoValue}>{selectedBooking.customerName}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Email</div>
                  <div style={styles.infoValue}>{selectedBooking.customerEmail}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Event Date</div>
                  <div style={styles.infoValue}>{formatDate(selectedBooking.date)}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Number of Guests</div>
                  <div style={styles.infoValue}>{selectedBooking.guests} guests</div>
                </div>
              </div>
            </div>

            {/* Event Details */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>🎉 Event Details</h3>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Hall</div>
                  <div style={styles.infoValue}>{selectedBooking.hall}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Package</div>
                  <div style={styles.infoValue}>{selectedBooking.package}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Total Price</div>
                  <div style={styles.infoValue}>{formatPrice(selectedBooking.totalPrice, selectedBooking.currency)}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Deposit Amount</div>
                  <div style={styles.infoValue}>{formatPrice(selectedBooking.depositAmount, selectedBooking.currency)}</div>
                </div>
              </div>
            </div>

            {/* Payment Information */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>💳 Payment Information</h3>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Payment Status</div>
                  <div style={styles.infoValue}>{getStatusBadge(selectedBooking.paymentStatus)}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Remaining Balance</div>
                  <div style={styles.infoValue}>
                    {formatPrice(selectedBooking.totalPrice - selectedBooking.depositAmount, selectedBooking.currency)}
                  </div>
                </div>
                {selectedBooking.depositPaidAt && (
                  <div style={styles.infoItem}>
                    <div style={styles.infoLabel}>Deposit Paid At</div>
                    <div style={styles.infoValue}>{formatDate(selectedBooking.depositPaidAt)}</div>
                  </div>
                )}
                {selectedBooking.paidAt && (
                  <div style={styles.infoItem}>
                    <div style={styles.infoLabel}>Fully Paid At</div>
                    <div style={styles.infoValue}>{formatDate(selectedBooking.paidAt)}</div>
                  </div>
                )}
              </div>

              {/* Payment Receipts Status */}
              <div style={{ marginTop: '1rem' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                  📄 Receipt Status
                </h4>
                <div style={styles.infoGrid}>
                  <div style={styles.infoItem}>
                    <div style={styles.infoLabel}>Deposit Receipt</div>
                    <div style={styles.infoValue}>
                      {selectedBooking.paymentReceipts?.deposit ? (
                        <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Available</span>
                      ) : (
                        <span style={{ color: '#64748b', fontStyle: 'italic' }}>Not available</span>
                      )}
                    </div>
                  </div>
                  <div style={styles.infoItem}>
                    <div style={styles.infoLabel}>Final Payment Receipt</div>
                    <div style={styles.infoValue}>
                      {selectedBooking.paymentReceipts?.final ? (
                        <span style={{ color: '#10b981', fontWeight: '600' }}>✅ Available</span>
                      ) : (
                        <span style={{ color: '#64748b', fontStyle: 'italic' }}>Not available</span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Pay Remaining Balance Button */}
                {selectedBooking.paymentStatus === 'deposit_paid' && (
                  <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                    <button
                      style={{
                        ...styles.downloadButton,
                        backgroundColor: '#10b981',
                        fontSize: '1.1rem',
                        padding: '1rem 2rem',
                        opacity: finalPaymentLoading ? 0.7 : 1
                      }}
                      onClick={() => handleFinalPayment(selectedBooking)}
                      disabled={finalPaymentLoading}
                    >
                      {finalPaymentLoading ? '🔄 Processing...' : `💳 Pay Remaining Balance (${formatPrice(selectedBooking.totalPrice - selectedBooking.depositAmount, selectedBooking.currency)})`}
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Documents Download */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>📄 Documents & Receipts</h3>
              <div style={styles.downloadSection}>
                {/* Contract Downloads */}
                <div style={{ marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                    📋 Contract Documents
                  </h4>
                  {selectedBooking.contract?.draftUrl ? (
                    <button
                      style={styles.downloadButton}
                      onClick={() => downloadDocument(selectedBooking.contract.draftUrl, `contract-draft-${selectedBooking._id}.pdf`)}
                    >
                      📄 Download Draft Contract
                    </button>
                  ) : (
                    <span style={styles.noDocuments}>No draft contract available</span>
                  )}

                  {selectedBooking.contract?.signedUrl ? (
                    <button
                      style={{
                        ...styles.downloadButton,
                        ...styles.downloadButtonSecondary
                      }}
                      onClick={() => downloadDocument(selectedBooking.contract.signedUrl, `contract-signed-${selectedBooking._id}.pdf`)}
                    >
                      ✍️ Download Signed Contract
                    </button>
                  ) : (
                    <span style={styles.noDocuments}>No signed contract available</span>
                  )}
                </div>

                {/* Payment Receipts */}
                <div>
                  <h4 style={{ fontSize: '1rem', fontWeight: '600', marginBottom: '0.5rem', color: '#374151' }}>
                    🧾 Payment Receipts
                  </h4>
                  {selectedBooking.paymentReceipts?.deposit ? (
                    <button
                      style={styles.downloadButton}
                      onClick={() => window.open(selectedBooking.paymentReceipts.deposit, '_blank')}
                    >
                      💰 View Deposit Receipt
                    </button>
                  ) : (
                    <span style={styles.noDocuments}>No deposit receipt available</span>
                  )}

                  {selectedBooking.paymentReceipts?.final ? (
                    <button
                      style={{
                        ...styles.downloadButton,
                        ...styles.downloadButtonSecondary
                      }}
                      onClick={() => window.open(selectedBooking.paymentReceipts.final, '_blank')}
                    >
                      💳 View Final Payment Receipt
                    </button>
                  ) : (
                    <span style={styles.noDocuments}>No final payment receipt available</span>
                  )}
                </div>
              </div>
            </div>

            {/* Notes */}
            {selectedBooking.notes && (
              <div style={styles.modalSection}>
                <h3 style={styles.sectionTitle}>📝 Special Notes</h3>
                <div style={{
                  backgroundColor: '#f8fafc',
                  padding: '1rem',
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontStyle: 'italic',
                  color: '#374151'
                }}>
                  {selectedBooking.notes}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {showPaymentModal && paymentInfo && (
        <div style={styles.modalOverlay} onClick={closePaymentModal}>
          <div style={styles.modalContent} onClick={(e) => e.stopPropagation()}>
            <div style={styles.modalHeader}>
              <h2 style={styles.modalTitle}>💳 Final Payment</h2>
              <button style={styles.closeButton} onClick={closePaymentModal}>
                ✕
              </button>
            </div>

            {/* Payment Information */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>📋 Payment Details</h3>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Booking ID</div>
                  <div style={styles.infoValue}>{paymentInfo.booking._id}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Customer</div>
                  <div style={styles.infoValue}>{paymentInfo.booking.customerName}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Event Date</div>
                  <div style={styles.infoValue}>{formatDate(paymentInfo.booking.date)}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Hall</div>
                  <div style={styles.infoValue}>{paymentInfo.booking.hall}</div>
                </div>
              </div>
            </div>

            {/* Payment Amount */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>💰 Payment Amount</h3>
              <div style={styles.paymentAmount}>
                <div style={styles.paymentAmountValue}>
                  {formatPrice(paymentInfo.amount, paymentInfo.currency)}
                </div>
                <div style={styles.paymentAmountLabel}>
                  Remaining balance after deposit
                </div>
              </div>
            </div>

            {/* Payment Intent Information */}
            <div style={styles.modalSection}>
              <h3 style={styles.sectionTitle}>🔐 Payment Intent</h3>
              <div style={styles.infoGrid}>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Payment Intent ID</div>
                  <div style={{
                    ...styles.infoValue,
                    ...styles.paymentIntentId
                  }}>
                    {paymentInfo.paymentIntentId}
                  </div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Currency</div>
                  <div style={styles.infoValue}>{paymentInfo.currency.toUpperCase()}</div>
                </div>
                <div style={styles.infoItem}>
                  <div style={styles.infoLabel}>Status</div>
                  <div style={{
                    ...styles.infoValue,
                    color: '#10b981',
                    fontWeight: '600'
                  }}>
                    Ready for Payment
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <Elements stripe={stripePromise}>
              <FinalPaymentForm paymentInfo={paymentInfo} onSucceeded={handlePaymentSuccess} closePaymentModal={closePaymentModal}/>
            </Elements>
          </div>
        </div>
      )}
    </div>
  );
}
