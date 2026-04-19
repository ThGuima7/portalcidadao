import React from 'react';

const STATUS_CLASS = {
  'Em andamento': 'badge-blue',
  'Concluído': 'badge-green',
  'Atrasado': 'badge-red',
  'Planejado': 'badge-amber',
};

export default function StatusBadge({ status }) {
  const cls = STATUS_CLASS[status] || 'badge-blue';
  return <span className={`badge ${cls}`}>{status}</span>;
}
