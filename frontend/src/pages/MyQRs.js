import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { getUser, removeToken, removeUser } from '../utils/token';
import './MyQRs.css';

const MyQRs = () => {
  const [qrs, setQrs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const user = getUser();

  useEffect(() => {
    fetchQRs();
  }, []);

  const fetchQRs = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await API.get('/qr/myqrs');
      setQrs(response.data);
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to fetch QR codes.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadQR = (qr) => {
    const link = document.createElement('a');
    link.href = qr.qrImage;
    link.download = `qrcode-${qr.shortId}.png`;
    link.click();
  };

  const handleCopyLink = (qr) => {
    const shortLink = `http://localhost:5000/r/${qr.shortId}`;
    navigator.clipboard.writeText(shortLink);
    alert('Short link copied to clipboard!');
  };

  const handleOpenQRLink = (qr) => {
    const shortLink = `http://localhost:5000/r/${qr.shortId}`;
    window.open(shortLink, '_blank');
  };

  const handleLogout = () => {
    removeToken();
    removeUser();
    navigate('/auth');
  };

  return (
    <div className="myqrs-container">
      <header className="myqrs-header">
        <div className="header-content">
          <h1>Qrify</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button
              onClick={() => navigate('/dashboard')}
              className="dashboard-btn"
            >
              Generate QR
            </button>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="myqrs-content">
        <div className="myqrs-section">
          <h2>My QR Codes</h2>

          {error && <div className="error-message">{error}</div>}

          {loading ? (
            <div className="loading">Loading your QR codes...</div>
          ) : qrs.length === 0 ? (
            <div className="empty-state">
              <p>No QR codes generated yet.</p>
              <button
                onClick={() => navigate('/dashboard')}
                className="create-btn"
              >
                Create Your First QR Code
              </button>
            </div>
          ) : (
            <div className="qrs-grid">
              {qrs.map((qr) => (
                <div key={qr._id} className="qr-card">
                  <div className="qr-image-container">
                    <img src={qr.qrImage} alt={`QR Code ${qr.shortId}`} />
                  </div>

                  <div className="qr-details">
                    <p className="qr-type">
                      <span className="label">Type:</span>{' '}
                      <span className="badge">{qr.type}</span>
                    </p>

                    <p className="qr-data">
                      <span className="label">Data:</span>
                      <span className="data-value">{qr.originalData}</span>
                    </p>

                    <p className="qr-scans">
                      <span className="label">Scans:</span>{' '}
                      <span className="scans-value">{qr.scans}</span>
                    </p>

                    <p className="qr-shortid">
                      <span className="label">Short ID:</span>
                      <code>{qr.shortId}</code>
                    </p>

                    <p className="qr-date">
                      <span className="label">Created:</span>
                      {new Date(qr.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="qr-actions">
                    <button
                      onClick={() => handleDownloadQR(qr)}
                      className="action-btn download-btn"
                      title="Download QR Code"
                    >
                      ⬇️ Download
                    </button>
                    <button
                      onClick={() => handleCopyLink(qr)}
                      className="action-btn copy-btn"
                      title="Copy short link"
                    >
                      📋 Copy Link
                    </button>
                    <button
                      onClick={() => handleOpenQRLink(qr)}
                      className="action-btn open-btn"
                      title="Open short link"
                    >
                      🔗 Open
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default MyQRs;
