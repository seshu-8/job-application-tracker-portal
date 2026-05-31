import { useNavigate } from 'react-router-dom';
import StatusBadge from './StatusBadge';
import './JobCard.css';

const COMPANY_COLORS = ['cyan', 'pink', 'amber', 'green', 'purple'];

const JobCard = ({ job, onDelete }) => {
  const navigate = useNavigate();
  const colorIdx = job.company.charCodeAt(0) % COMPANY_COLORS.length;
  const colorClass = COMPANY_COLORS[colorIdx];
  const initial = job.company[0]?.toUpperCase() || '?';

  const formatDate = (d) => {
    if (!d) return '';
    return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  return (
    <div className="job-card">
      <div className={`job-icon ${colorClass}`}>{initial}</div>
      <div className="job-info">
        <div className="job-title">{job.title}</div>
        <div className="job-meta-row">
          <span>{job.company}</span>
          {job.location && <span>· {job.location}</span>}
          {job.jobType && <span>· {job.jobType}</span>}
          {job.salary && <span className="job-salary">· {job.salary}</span>}
        </div>
        {job.notes && <div className="job-notes">{job.notes}</div>}
      </div>
      <div className="job-actions">
        <StatusBadge status={job.status} />
        <span className="job-date">{formatDate(job.appliedDate)}</span>
        <button className="card-btn edit" onClick={() => navigate(`/edit/${job._id}`)}>Edit</button>
        <button className="card-btn del" onClick={() => onDelete(job._id)}>✕</button>
      </div>
    </div>
  );
};

export default JobCard;
