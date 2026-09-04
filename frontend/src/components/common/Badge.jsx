import React from 'react';

export const Badge = ({ status, variant }) => {
  const getBadgeStyle = () => {
    const s = (status || '').toLowerCase();
    if (s === 'approved' || s === 'active' || s === 'online' || s === 'paid' || s === 'succeeded' || s === 'resolved') {
      return 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30';
    }
    if (s === 'pending' || s === 'investigating' || s === 'freemium') {
      return 'bg-amber-500/10 text-amber-400 border-amber-500/30';
    }
    if (s === 'rejected' || s === 'suspended' || s === 'failed' || s === 'revoked' || s === 'cancelled' || s === 'offline') {
      return 'bg-rose-500/10 text-rose-400 border-rose-500/30';
    }
    if (s === 'free') {
      return 'bg-sky-500/10 text-sky-400 border-sky-500/30';
    }
    return 'bg-slate-800 text-slate-300 border-slate-700';
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide border capitalize ${getBadgeStyle()}`}
    >
      {status}
    </span>
  );
};
export default Badge;
