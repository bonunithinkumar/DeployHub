import { useState } from 'react';
import { Box, Play, AlertCircle } from 'lucide-react';

const ExampleModel = () => {
  const [formData, setFormData] = useState({
    feature1: '',
    feature2: '',
    feature3: '',
    feature4: ''
  });
  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setPrediction(null);

    try {
      // Validate inputs
      const payload = {
        feature1: parseFloat(formData.feature1),
        feature2: parseFloat(formData.feature2),
        feature3: parseFloat(formData.feature3),
        feature4: parseFloat(formData.feature4)
      };

      if (Object.values(payload).some(isNaN)) {
        throw new Error("All fields must be valid numbers");
      }

      const response = await fetch('http://localhost:8000/api/example/predict', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Network response from model was not ok');
      }

      const data = await response.json();
      setPrediction(data.prediction);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <Box className="text-accent-color" size={32} />
          Example Classifier Model
        </h1>
        <p className="page-description">
          A demonstration of how to connect a frontend form to a backend Python model inference endpoint.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
        
        {/* Input Form Column */}
        <div className="card">
          <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Input Parameters</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label" htmlFor="feature1">Feature 1 (Numeric)</label>
              <input 
                type="number" 
                id="feature1"
                name="feature1"
                value={formData.feature1}
                onChange={handleInputChange}
                className="form-input" 
                placeholder="e.g. 1.5"
                step="any"
                required 
              />
            </div>
            
            <div className="form-group">
              <label className="form-label" htmlFor="feature2">Feature 2 (Numeric)</label>
              <input 
                type="number" 
                id="feature2"
                name="feature2"
                value={formData.feature2}
                onChange={handleInputChange}
                className="form-input" 
                placeholder="e.g. -0.2"
                step="any"
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="feature3">Feature 3 (Numeric)</label>
              <input 
                type="number" 
                id="feature3"
                name="feature3"
                value={formData.feature3}
                onChange={handleInputChange}
                className="form-input" 
                placeholder="e.g. 3.14"
                step="any"
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="feature4">Feature 4 (Numeric)</label>
              <input 
                type="number" 
                id="feature4"
                name="feature4"
                value={formData.feature4}
                onChange={handleInputChange}
                className="form-input" 
                placeholder="e.g. 42"
                step="any"
                required 
              />
            </div>

            <button type="submit" className="btn" disabled={loading} style={{ width: '100%', marginTop: '16px' }}>
              <Play size={18} style={{ marginRight: '8px' }} />
              {loading ? 'Running Inference...' : 'Run Prediction'}
            </button>
          </form>
        </div>

        {/* Output Column */}
        <div>
          <div className="card" style={{ height: '100%' }}>
            <h2 style={{ marginBottom: '24px', fontSize: '1.25rem' }}>Model Output</h2>
            
            {!prediction && !error && !loading && (
              <div style={{ color: 'var(--text-secondary)', textAlign: 'center', padding: '40px 0' }}>
                Fill out the parameters and run prediction to see results.
              </div>
            )}

            {loading && (
              <div style={{ color: 'var(--accent-color)', textAlign: 'center', padding: '40px 0' }}>
                Processing data...
              </div>
            )}

            {error && (
              <div style={{ 
                padding: '16px', 
                backgroundColor: 'rgba(239, 68, 68, 0.1)', 
                border: '1px solid #ef4444', 
                borderRadius: '8px',
                color: '#ef4444',
                display: 'flex',
                alignItems: 'center',
                gap: '12px'
              }}>
                <AlertCircle size={20} />
                {error}
              </div>
            )}

            {prediction !== null && !loading && (
              <div className="result-box">
                <div className="result-title">Predicted Class</div>
                <div className="result-value">Class {prediction}</div>
                <div style={{ marginTop: '16px', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  The Logistic Regression model has successfully processed the input features.
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExampleModel;
