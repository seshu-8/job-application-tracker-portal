import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import JobCard from '../components/JobCard';
import API from '../api/axios';
import './JobList.css';

const DEMO_JOBS = [
  { _id:'1', title:'Frontend Developer',   company:'Google',   location:'Hyderabad', status:'interview',  jobType:'Full-time',   appliedDate:'2025-05-20', salary:'28 LPA', notes:'3 rounds done, final HR pending' },
  { _id:'2', title:'MERN Stack Engineer',  company:'Swiggy',   location:'Bangalore', status:'applied',    jobType:'Full-time',   appliedDate:'2025-05-22', salary:'18 LPA', notes:'Applied via Naukri' },
  { _id:'3', title:'React Developer',      company:'Zepto',    location:'Remote',    status:'offer',      jobType:'Full-time',   appliedDate:'2025-05-15', salary:'22 LPA', notes:'Offer letter received ✓' },
  { _id:'4', title:'Backend Developer',    company:'Infosys',  location:'Pune',      status:'rejected',   jobType:'Full-time',   appliedDate:'2025-05-10', salary:'8 LPA',  notes:'Technical round failed' },
  { _id:'5', title:'Full Stack Intern',    company:'Razorpay', location:'Bangalore', status:'interview',  jobType:'Internship',  appliedDate:'2025-05-24', salary:'50k/mo', notes:'Technical interview scheduled' },
  { _id:'6', title:'Software Engineer',    company:'Amazon',   location:'Hyderabad', status:'applied',    jobType:'Full-time',   appliedDate:'2025-05-25', salary:'35 LPA', notes:'Applied via referral' },
  { _id:'7', title:'UI/UX Developer',      company:'Figma',    location:'Remote',    status:'wishlisted', jobType:'Remote',      appliedDate:'2025-05-26', salary:'40 LPA', notes:'Dream job – apply next month' },
];

const FILTERS = ['all', 'applied', 'interview', 'offer', 'rejected', 'wishlisted'];

const JobList = () => {
  const { user } = useAuth();
  const [jobs, setJobs] = useState([]);
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');
  const isDemo = user?._id === 'demo123';

  useEffect(() => {
    if (isDemo) { setJobs(DEMO_JOBS); return; }
    API.get('/jobs').then(res => setJobs(res.data));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Remove this application?')) return;
    if (isDemo) { setJobs(jobs.filter(j => j._id !== id)); return; }
    await API.delete(`/jobs/${id}`);
    setJobs(jobs.filter(j => j._id !== id));
  };

  const filtered = jobs
    .filter(j => filter === 'all' || j.status === filter)
    .filter(j => {
      const q = search.toLowerCase();
      return !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || (j.location||'').toLowerCase().includes(q);
    })
    .sort((a, b) => {
      if (sort === 'newest') return new Date(b.appliedDate) - new Date(a.appliedDate);
      if (sort === 'oldest') return new Date(a.appliedDate) - new Date(b.appliedDate);
      if (sort === 'company') return a.company.localeCompare(b.company);
      return 0;
    });

  return (
    <div className="joblist-page">
      <div className="joblist-container">
        <div className="joblist-header">
          <h1 className="page-title">ALL APPLICATIONS</h1>
          <span className="total-badge">{filtered.length} results</span>
        </div>

        <div className="controls-row">
          <input
            className="search-bar"
            placeholder="🔍  Search by role, company, location..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="company">By Company</option>
          </select>
        </div>

        <div className="filter-row">
          {FILTERS.map(f => (
            <button
              key={f}
              className={`filter-btn ${filter === f ? 'active' : ''} ${f}`}
              onClick={() => setFilter(f)}
            >
              {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
              {f !== 'all' && (
                <span className="filter-count">
                  {jobs.filter(j => j.status === f).length}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="jobs-list">
          {filtered.length === 0
            ? <div className="empty-state">
                <div className="empty-icon">📭</div>
                <div>No applications found</div>
              </div>
            : filtered.map(j => <JobCard key={j._id} job={j} onDelete={handleDelete} />)
          }
        </div>
      </div>
    </div>
  );
};

export default JobList;
