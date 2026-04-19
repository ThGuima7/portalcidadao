import React from 'react';


export default function Toggle({ checked, onChange }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <div className="slider-track">
        <div className="slider-thumb" />
      </div>
    </label>
  );
}
