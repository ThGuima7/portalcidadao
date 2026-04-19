import React from 'react';


export default function KPICard({ icon, label, value, sub, variant }) {
  return (
    <div className={`kpi${variant ? ' ' + variant : ''}`}>
      {icon && <div className="kpi-icon">{icon}</div>}
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}</div>
      {sub && <div className="kpi-sub">{sub}</div>}
    </div>
  );
}
