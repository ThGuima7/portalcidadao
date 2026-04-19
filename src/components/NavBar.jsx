import React from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';


export default function NavBar() {
  const { dark, toggleDark } = useTheme();

  const navStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    height: 'var(--nav-h)',
    background: 'var(--bg2)',
    borderBottom: '1px solid var(--border)',
    display: 'flex',
    alignItems: 'center',
    padding: '0 24px',
    zIndex: 100,
    gap: 0,
    boxShadow: 'var(--shadow)',
  };

  const brandStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
    fontWeight: 700,
    fontSize: 17,
    color: 'var(--accent)',
    marginRight: 32,
  };

  const iconStyle = {
    width: 32,
    height: 32,
    background: 'var(--accent)',
    borderRadius: 8,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontSize: 16,
  };

  const getNavLinkStyle = ({ isActive }) => ({
    padding: '7px 14px',
    borderRadius: 8,
    fontSize: 14,
    fontWeight: 500,
    color: isActive ? 'var(--accent)' : 'var(--txt2)',
    background: isActive ? 'var(--accent2)' : 'none',
    border: 'none',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.15s',
  });

  return (
    <nav style={navStyle}>
      <div style={brandStyle}>
        <div style={iconStyle}>🏛</div>
        <span>Painel Cidadão</span>
      </div>

      <div style={{ display: 'flex', gap: 4, flex: 1 }}>
        <NavLink to="/" style={getNavLinkStyle} end>Início</NavLink>
        <NavLink to="/dados" style={getNavLinkStyle}>Dados</NavLink>
        <NavLink to="/configuracoes" style={getNavLinkStyle}>Configurações</NavLink>
      </div>

      <button
        onClick={toggleDark}
        title="Alternar tema"
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          border: '1px solid var(--border)',
          background: 'var(--bg3)',
          color: 'var(--txt2)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          cursor: 'pointer',
          transition: 'all 0.15s',
        }}
      >
        {dark ? '☀️' : '🌙'}
      </button>
    </nav>
  );
}
