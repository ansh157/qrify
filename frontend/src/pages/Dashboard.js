import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../utils/api';
import { getUser, removeToken, removeUser } from '../utils/token';
import './Dashboard.css';

const Dashboard = () => {
  const [type, setType] = useState('url');
  const [data, setData] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [qrGenerated, setQrGenerated] = useState(null);
  const navigate = useNavigate();
  const user = getUser();

  const handleGenerateQR = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setQrGenerated(null);

    try {
      const response = await API.post('/qr/generate', {
        type,
        data,
      });

      setQrGenerated(response.data);
      setData('');
      setType('url');
    } catch (err) {
      setError(err.response?.data?.msg || 'Failed to generate QR code.');
    } finally {
      setLoading(false);
    }
  };

  const handleDownloadQR = () => {
    if (qrGenerated) {
      const link = document.createElement('a');
      link.href = qrGenerated.qrImage;
      link.download = `qrcode-${qrGenerated.shortId}.png`;
      link.click();
    }
  };

  const handleCopyLink = () => {
    if (qrGenerated) {
      const shortLink = `http://localhost:5000/r/${qrGenerated.shortId}`;
      navigator.clipboard.writeText(shortLink);
      alert('Short link copied to clipboard!');
    }
  };

  const handleLogout = () => {
    removeToken();
    removeUser();
    navigate('/auth');
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Qrify</h1>
          <div className="user-info">
            <span>Welcome, {user?.name}</span>
            <button onClick={handleLogout} className="logout-btn">
              Logout
            </button>
            <button
              onClick={() => navigate('/myqrs')}
              className="myqrs-btn"
            >
              My QRs
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="generate-section">
          <h2>Generate QR Code</h2>

          {error && <div className="error-message">{error}</div>}

          <form onSubmit={handleGenerateQR} className="generate-form">
            <div className="form-group">
              <label htmlFor="type">QR Type</label>
              <select
                id="type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="form-control"
              >
                <option value="url">URL</option>
                <option value="text">Text</option>
                <option value="email">Email</option>
                <option value="phone">Phone</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="data">
                {type === 'url'
                  ? 'Enter URL'
                  : type === 'email'
                  ? 'Enter Email'
                  : type === 'phone'
                  ? 'Enter Phone Number'
                  : 'Enter Text'}
              </label>
              <textarea
                id="data"
                value={data}
                onChange={(e) => setData(e.target.value)}
                required
                placeholder={
                  type === 'url'
                    ? 'https://example.com'
                    : type === 'email'
                    ? 'example@email.com'
                    : type === 'phone'
                    ? '+1234567890'
                    : 'Enter your text here'
                }
                className="form-control"
                rows="4"
              />
            </div>

            <button
              type="submit"
              disabled={loading || !data}
              className="generate-btn"
            >
              {loading ? 'Generating...' : 'Generate QR Code'}
            </button>
          </form>

          {qrGenerated && (
            <div className="qr-result">
              <h3>QR Code Generated!</h3>
              <img
                src={qrGenerated.qrImage}
                alt="Generated QR Code"
                className="qr-image"
              />
              <div className="qr-info">
                <p>
                  <strong>Short ID:</strong> {qrGenerated.shortId}
                </p>
                <p>
                  <strong>Short Link:</strong>{' '}
                  <code>http://localhost:5000/r/{qrGenerated.shortId}</code>
                </p>
                <p>
                  <strong>Type:</strong> {qrGenerated.type}
                </p>
              </div>
              <div className="qr-actions">
                <button onClick={handleDownloadQR} className="action-btn">
                  Download QR
                </button>
                <button onClick={handleCopyLink} className="action-btn">
                  Copy Link
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
