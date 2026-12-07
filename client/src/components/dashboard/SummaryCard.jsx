import { Link } from 'react-router';

const CARD_CLASSES = 'block h-full rounded-lg bg-white p-4 shadow';

function SummaryCard({ label, value, to, isAlert = false }) {
  const valueColor = isAlert && value > 0 ? 'text-red-600' : 'text-slate-900';

  const content = (
    <>
      <span className={`block text-3xl font-bold ${valueColor}`}>{value}</span>
      <span className="block text-sm text-slate-600">{label}</span>
    </>
  );

  if (!to) {
    return <div className={CARD_CLASSES}>{content}</div>;
  }

  return (
    <Link to={to} className={`${CARD_CLASSES} hover:bg-slate-50`}>
      {content}
    </Link>
  );
}

export default SummaryCard;
