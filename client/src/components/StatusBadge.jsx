import './StatusBadge.css';

const STATUS_CONFIG = {
  applied:    { label: 'Applied',    class: 'applied' },
  interview:  { label: 'Interview',  class: 'interview' },
  offer:      { label: 'Offer',      class: 'offer' },
  rejected:   { label: 'Rejected',   class: 'rejected' },
  wishlisted: { label: 'Wishlist',   class: 'wishlisted' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || { label: status, class: 'applied' };
  return (
    <span className={`status-badge ${config.class}`}>
      {config.label}
    </span>
  );
};

export default StatusBadge;
