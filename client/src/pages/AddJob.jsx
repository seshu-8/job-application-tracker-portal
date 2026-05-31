import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API from '../api/axios';
import './AddJob.css';

const EMPTY = {
  title: '', company: '', location: '', status: 'applied',
  jobType: 'Full-time', appliedDate: new Date().toISOString().split('T')[0],
  salary: '', jobUrl: '', notes: ''
};

const AddJob = () => {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const { user } = useAuth();
  const isDemo = user?._id === 'demo123';
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isEdit && !isDemo) {
      API.get(`/jobs/${id}`).then(res => setForm(res.data));
    }
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.company) { setError('Title and Company are required'); return; }
    setLoading(true); setError('');
    try {
      if (isDemo) { navigate('/jobs'); return; }
      if (isEdit) await API.put(`/jobs/${id}`, form);
      else await API.post('/jobs', form);
      navigate('/jobs');
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="addjob-page">
      <div className="addjob-container">
        <div className="addjob-header">
          <h1 className="page-title">{isEdit ? 'EDIT APPLICATION' : 'NEW APPLICATION'}</h1>
          <button className="back-btn" onClick={() => navigate(-1)}>← Back</button>
        </div>

        {isDemo && (
          <div className="demo-notice">
            ⚡ Demo mode — changes won't persist. Connect MongoDB to save real data.
          </div>
        )}

        <div className="form-card">
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Job Title *</label>
                <input className="form-input" name="title" value={form.title} onChange={handleChange} placeholder="e.g. Frontend Developer" required />
              </div>
              <div className="form-group">
                <label className="form-label">Company *</label>
                <input className="form-input" name="company" value={form.company} onChange={handleChange} placeholder="e.g. Google" required />
              </div>
              <div className="form-group">
                <label className="form-label">Location</label>
                <input className="form-input" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Bangalore, Remote" />
              </div>
              <div className="form-group">
                <label className="form-label">Status</label>
                <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                  <option value="wishlisted">Wishlisted</option>
                  <option value="applied">Applied</option>
                  <option value="interview">Interview</option>
                  <option value="offer">Offer</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Job Type</label>
                <select className="form-select" name="jobType" value={form.jobType} onChange={handleChange}>
                  <option>Full-time</option>
                  <option>Internship</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                  <option>Remote</option>
                  <option>Freelance</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Applied Date</label>
                <input className="form-input" type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label className="form-label">Salary (LPA / ₹)</label>
                <input className="form-input" name="salary" value={form.salary} onChange={handleChange} placeholder="e.g. 12 LPA or 50k/month" />
              </div>
              <div className="form-group">
                <label className="form-label">Job URL</label>
                <input className="form-input" name="jobUrl" value={form.jobUrl} onChange={handleChange} placeholder="https://..." />
              </div>
              <div className="form-group full">
                <label className="form-label">Notes</label>
                <textarea className="form-textarea" name="notes" value={form.notes} onChange={handleChange} placeholder="Interview rounds, contacts, deadlines, follow-up reminders..." />
              </div>
            </div>

            {error && <div className="form-error">⚠ {error}</div>}

            <div className="form-actions">
              <button className="submit-btn" type="submit" disabled={loading}>
                {loading ? '[ SAVING... ]' : isEdit ? '[ UPDATE APPLICATION ]' : '[ SUBMIT APPLICATION ]'}
              </button>
              <button className="cancel-btn" type="button" onClick={() => navigate(-1)}>[ CANCEL ]</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddJob;
