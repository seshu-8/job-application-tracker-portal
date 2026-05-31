import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import API from '../api/axios';
import './Dashboard.css';

// Demo data for offline/demo mode
const DEMO_JOBS = [
  { _id:'1', title:'Frontend Developer',   company:'Google',   location:'Hyderabad', status:'interview',  jobType:'Full-time',   appliedDate:'2025-05-20', salary:'28 LPA', notes:'3 rounds done, final HR pending' },
  { _id:'2', title:'MERN Stack Engineer',  company:'Swiggy',   location:'Bangalore', status:'applied',    jobType:'Full-time',   appliedDate:'2025-05-22', salary:'18 LPA', notes:'Applied via Naukri' },
  { _id:'3', title:'React Developer',      company:'Zepto',    location:'Remote',    status:'offer',      jobType:'Full-time',   appliedDate:'2025-05-15', salary:'22 LPA', notes:'Offer letter received ✓' },
  { _id:'4', title:'Backend Developer',    company:'Infosys',  location:'Pune',      status:'rejected',   jobType:'Full-time',   appliedDate:'2025-05-10', salary:'8 LPA',  notes:'Technical round failed' },
  { _id:'5', title:'Full Stack Intern',    company:'Razorpay', location:'Bangalore', status:'interview',  jobType:'Internship',  appliedDate:'2025-05-24', salary:'50k/mo', notes:'Technical interview scheduled' },
  { _id:'6', title:'Software Engineer',    company:'Amazon',   location:'Hyderabad', status:'applied',    jobType:'Full-time',   appliedDate:'2025-05-25', salary:'35 LPA', notes:'Applied via referral' },
  { _id:'7', title:'UI/UX Developer',      company:'Figma',    location:'Remote',    status:'wishlisted', jobType:'Remote',      appliedDate:'2025-05-26', salary:'40 LPA', notes:'Dream job – apply next month' },
];

const STAT_CONFIG = [
  { key: 'total',     label: 'Total',      color: 'cyan',  icon: '◈' },
  { key: 'interview', label: 'Interviews', color: 'amber', icon: '◉' },
  { key: 'offer',     label: 'Offers',     color: 'green', icon: '◆' },
  { key: 'rejected',  label: 'Rejected',   color: 'pink',  icon: '◇' },
];

const PIPELINE = [
  { key: 'applied',    label: 'Applied',   color: 'var(--neon-cyan)' },
  { key: 'interview',  label: 'Interview', color: 'var(--neon-amber)' },
  { key: 'offer',      label: 'Offer',     color: 'var(--neon-green)' },
  { key: 'rejected',   label: 'Rejected',  color: 'var(--neon-pink)' },
  { key: 'wishlisted', label: 'Wishlist',  color: 'var(--neon-purple)' },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const isDemo = user?._id === 'demo123';

  useEffect(() => {
    if (isDemo) {
      setJobs(DEMO_JOBS);
      setLoading(false);
      return;
    }
    API.get('/jobs').then(res => {
      setJobs(res.data);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this application?')) return;
    if (isDemo) { setJobs(jobs.filter(j => j._id !== id)); return; }
    await API.delete(`/jobs/${id}`);
    setJobs(jobs.filter(j => j._id !== id));
  };

  const total = jobs.length;
  const counts = { total, applied: 0, interview: 0, offer: 0, rejected: 0, wishlisted: 0 };
  jobs.forEach(j => { if (counts[j.status] !== undefined) counts[j.status]++; });

  const recent = [...jobs].sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate)).slice(0, 5);

  const today = new Date().toLocaleDateString('en-IN', { weekday:'long', year:'numeric', month:'long', day:'numeric' });

  return (
    <div className="dash-page">
      <div className="dash-container">
        <div className="dash-header">
          <div>
            <h1 className="dash-title">MISSION CONTROL</h1>
            <p className="dash-sub">{today}</p>
          </div>
          <button className="add-job-btn" onClick={() => navigate('/add')}>+ NEW APPLICATION</button>
        </div>

        {/* Stats */}
        <div className="stats-grid">
          {STAT_CONFIG.map(s => (
            <div key={s.key} className={`stat-card ${s.color}`}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-num">{counts[s.key]}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="dash-body">
          {/* Pipeline */}
          <div className="pipeline-section">
            <div className="section-title">
              <span>PIPELINE</span>
              <div className="title-line" />
            </div>
            {PIPELINE.map(p => (
              <div key={p.key} className="prog-row">
                <div className="prog-header">
                  <span className="prog-name">{p.label}</span>
                  <span className="prog-val" style={{ color: p.color }}>
                    {counts[p.key]} / {total}
                  </span>
                </div>
                <div className="prog-track">
                  <div
                    className="prog-fill"
                    style={{
                      width: total ? `${Math.round(counts[p.key] / total * 100)}%` : '0%',
                      background: p.color
                    }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Recent */}
          <div className="recent-section">
            <div className="section-title">
              <span>RECENT ACTIVITY</span>
              <div className="title-line" />
            </div>
            {loading
              ? <div className="loading-text">Loading...</div>
              : recent.length === 0
                ? <div className="empty-state">No applications yet. <span className="link" onClick={() => navigate('/add')}>Add your first →</span></div>
                : recent.map(j => <JobCard key={j._id} job={j} onDelete={handleDelete} />)
            }
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
