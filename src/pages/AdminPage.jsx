import React, { useEffect, useState } from 'react';
import api from '../services/api';

// Styles object for consistent styling
const styles = {
  container: {
    maxWidth: '1400px',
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
  dashboardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '1.5rem',
    marginBottom: '2rem'
  },
  dashboardCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0',
    textAlign: 'center'
  },
  dashboardIcon: {
    fontSize: '3rem',
    marginBottom: '1rem'
  },
  dashboardValue: {
    fontSize: '2.5rem',
    fontWeight: '800',
    color: '#1e293b',
    marginBottom: '0.5rem'
  },
  dashboardLabel: {
    fontSize: '1rem',
    color: '#64748b',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  filtersCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    marginBottom: '2rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0'
  },
  filtersTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
  },
  filtersForm: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '1rem',
    alignItems: 'end'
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
    backgroundColor: '#f8fafc'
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
  filterButton: {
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
    gap: '0.5rem'
  },
  filterButtonHover: {
    ':hover': {
      backgroundColor: '#5a67d8',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 25px -5px rgba(102, 126, 234, 0.4)'
    }
  },
  tableCard: {
    backgroundColor: 'white',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    border: '1px solid #e2e8f0',
    overflow: 'hidden'
  },
  tableTitle: {
    fontSize: '1.25rem',
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: '1.5rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem'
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
  tableRowHover: {
    ':hover': {
      backgroundColor: '#f8fafc'
    }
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
  loadingSpinner: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: '2rem',
    fontSize: '1.5rem'
  },
  exportButton: {
    padding: '0.75rem 1.5rem',
    backgroundColor: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '12px',
    fontSize: '0.875rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    marginLeft: 'auto'
  },
  exportButtonHover: {
    ':hover': {
      backgroundColor: '#059669',
      transform: 'translateY(-2px)',
      boxShadow: '0 10px 25px -5px rgba(16, 185, 129, 0.4)'
    }
  }
};

export default function AdminPage() {
  const [rows, setRows] = useState([]);
  const [filters, setFilters] = useState({ from: '', to: '', status: '', hall: '' });
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    depositPaid: 0,
    paid: 0,
    failed: 0,
    totalRevenue: 0
  });

  const load = async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/api/bookings/admin', { params: filters });
      setRows(data);
      
      // Calculate comprehensive stats
      const statsData = {
        total: data.length,
        pending: data.filter(b => b.paymentStatus === 'pending').length,
        depositPaid: data.filter(b => b.paymentStatus === 'deposit_paid').length,
        paid: data.filter(b => b.paymentStatus === 'paid').length,
        failed: data.filter(b => b.paymentStatus === 'failed').length,
        totalRevenue: data
          .filter(b => b.paymentStatus === 'paid' || b.paymentStatus === 'deposit_paid')
          .reduce((sum, b) => sum + (b.totalPrice || 0), 0)
      };
      setStats(statsData);
    } catch (error) {
      console.error('Error loading admin data:', error);
      alert('Failed to load admin data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { 
    load(); 
  }, []);

  const onChange = (e) => setFilters(prev => ({ ...prev, [e.target.name]: e.target.value }));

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

  const exportData = () => {
    const csvContent = [
      ['ID', 'Client Name', 'Email', 'Event Date', 'Hall', 'Package', 'Guests', 'Total Price', 'Payment Status'],
      ...rows.map(b => [
        b._id,
        b.customerName,
        b.customerEmail,
        formatDate(b.date),
        b.hall,
        b.package,
        b.guests,
        formatPrice(b.totalPrice, b.currency),
        b.paymentStatus,
      ])
    ].map(row => row.map(val => `"${val}"`).join(',')).join('\n');

    console.log('csvContent', csvContent);
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bookings-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>⚙️ Admin Dashboard</h1>
        <p style={styles.subtitle}>Manage and monitor all wedding bookings from a central location</p>
      </div>

      {/* Dashboard Stats */}
      <div style={styles.dashboardGrid}>
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>📊</div>
          <div style={styles.dashboardValue}>{stats.total}</div>
          <div style={styles.dashboardLabel}>Total Bookings</div>
        </div>
        
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>⏳</div>
          <div style={styles.dashboardValue}>{stats.pending}</div>
          <div style={styles.dashboardLabel}>Pending</div>
        </div>
        
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>💰</div>
          <div style={styles.dashboardValue}>{stats.depositPaid}</div>
          <div style={styles.dashboardLabel}>Deposit Paid</div>
        </div>
        
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>✅</div>
          <div style={styles.dashboardValue}>{stats.paid}</div>
          <div style={styles.dashboardLabel}>Fully Paid</div>
        </div>
        
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>❌</div>
          <div style={styles.dashboardValue}>{stats.failed}</div>
          <div style={styles.dashboardLabel}>Failed</div>
        </div>
        
        <div style={styles.dashboardCard}>
          <div style={styles.dashboardIcon}>💵</div>
          <div style={styles.dashboardValue}>{formatPrice(stats.totalRevenue)}</div>
          <div style={styles.dashboardLabel}>Total Revenue</div>
        </div>
      </div>

      {/* Filters */}
      <div style={styles.filtersCard}>
        <h3 style={styles.filtersTitle}>
          🔍 Advanced Filters
        </h3>
        <div style={styles.filtersForm}>
          <div style={styles.formGroup}>
            <label style={styles.label}>From Date</label>
            <input
              style={styles.input}
              type="date"
              name="from"
              value={filters.from}
              onChange={onChange}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>To Date</label>
            <input
              style={styles.input}
              type="date"
              name="to"
              value={filters.to}
              onChange={onChange}
            />
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Payment Status</label>
            <select
              style={styles.select}
              name="status"
              value={filters.status}
              onChange={onChange}
            >
              <option value="">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="deposit_paid">Deposit Paid</option>
              <option value="paid">Paid</option>
              <option value="failed">Failed</option>
            </select>
          </div>
          
          <div style={styles.formGroup}>
            <label style={styles.label}>Hall</label>
            <input
              style={styles.input}
              name="hall"
              value={filters.hall}
              onChange={onChange}
              placeholder="Filter by hall"
            />
          </div>
          
          <button 
            style={styles.filterButton}
            onClick={load}
            disabled={loading}
          >
            {loading ? '🔄 Loading...' : '🔍 Apply Filters'}
          </button>
        </div>
      </div>

      {/* Results Table */}
      <div style={styles.tableCard}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h3 style={styles.tableTitle}>
            📋 All Bookings
          </h3>
          <button 
            style={styles.exportButton}
            onClick={exportData}
            disabled={rows.length === 0}
          >
            📥 Export CSV
          </button>
        </div>
        
        {loading ? (
          <div style={styles.loadingSpinner}>
            🔄 Loading admin data...
          </div>
        ) : rows.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📭</div>
            <div style={styles.emptyTitle}>No Bookings Found</div>
            <div style={styles.emptyText}>
              {Object.values(filters).some(f => f) 
                ? 'No bookings match the current filters. Try adjusting your search criteria.' 
                : 'No bookings have been created yet.'}
            </div>
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table style={styles.table}>
              <thead style={styles.tableHeader}>
                <tr>
                  <th style={styles.tableHeaderCell}>Client</th>
                  <th style={styles.tableHeaderCell}>Email</th>
                  <th style={styles.tableHeaderCell}>Event Date</th>
                  <th style={styles.tableHeaderCell}>Hall</th>
                  <th style={styles.tableHeaderCell}>Package</th>
                  <th style={styles.tableHeaderCell}>Guests</th>
                  <th style={styles.tableHeaderCell}>Total Price</th>
                  <th style={styles.tableHeaderCell}>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(b => (
                  <tr key={b._id} style={styles.tableRow}>
                    <td style={styles.tableCell}>
                      <strong>{b.customerName}</strong>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{ color: '#667eea' }}>{b.customerEmail}</span>
                    </td>
                    <td style={styles.tableCell}>
                      <strong>{formatDate(b.date)}</strong>
                    </td>
                    <td style={styles.tableCell}>
                      <span style={{ 
                        backgroundColor: '#f1f5f9', 
                        padding: '0.25rem 0.5rem', 
                        borderRadius: '6px',
                        fontSize: '0.75rem',
                        fontWeight: '500'
                      }}>
                        {b.hall}
                      </span>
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
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
