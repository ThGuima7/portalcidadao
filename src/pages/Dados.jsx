import React, { useState, useEffect } from 'react';
import StatusBadge from '../components/StatusBadge';
import { fetchProjects, fetchExpenses } from '../services/apiService';


function fmt(v) {
  if (v === undefined || v === null) return 'R$ 0,00';
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function fmtM(v) {
  if (v === undefined || v === null) return 'R$ 0,00M';
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', notation: 'compact', maximumFractionDigits: 1 });
}


function ProjectsTable({ data }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Projeto</th>
            <th>Categoria</th>
            <th>Status</th>
            <th>Orçamento</th>
            <th>Executado</th>
            <th>Execução</th>
            <th>Responsável</th>
          </tr>
        </thead>
        <tbody>
          {data.map(p => {
            const pct = p.budget > 0 ? Math.round((p.spent / p.budget) * 100) : 0;
            const barColor =
              pct > 90 ? 'var(--red)' : pct > 70 ? 'var(--amber)' : 'var(--green)';

            return (
              <tr key={p.id}>
                <td style={{ fontWeight: 600 }}>{p.name}</td>
                <td>
                  <span className="badge badge-blue">{p.category}</span>
                </td>
                <td>
                  <StatusBadge status={p.status} />
                </td>
                <td>{fmt(p.budget)}</td>
                <td>{fmt(p.spent)}</td>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 60, height: 6, background: 'var(--bg3)', borderRadius: 3, overflow: 'hidden' }}>
                      <div style={{ width: pct + '%', height: '100%', background: barColor, borderRadius: 3 }} />
                    </div>
                    <span style={{ fontSize: 12, color: 'var(--txt2)' }}>{pct}%</span>
                  </div>
                </td>
                <td style={{ color: 'var(--txt2)', fontSize: 13 }}>{p.responsible}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}


function ExpensesTable({ data }) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table">
        <thead>
          <tr>
            <th>Descrição</th>
            <th>Categoria</th>
            <th>Secretaria</th>
            <th>Valor</th>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {data.map(e => (
            <tr key={e.id}>
              <td style={{ fontWeight: 600 }}>{e.description}</td>
              <td><span className="badge badge-blue">{e.category}</span></td>
              <td style={{ color: 'var(--txt2)', fontSize: 13 }}>{e.secretaria}</td>
              <td style={{ fontWeight: 600, color: 'var(--accent)' }}>{fmt(e.value)}</td>
              <td style={{ color: 'var(--txt3)', fontSize: 13 }}>{e.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function Dados() {

  const [tab, setTab] = useState('projetos');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('Todos');
  const [filterStatus, setFilterStatus] = useState('Todos');


  useEffect(() => {
    setLoading(true);
    setError(null);
    setData([]);

    const fetchData = tab === 'projetos' ? fetchProjects : fetchExpenses;

    fetchData()
      .then(result => {
        setData(result);
        setLoading(false);
      })
      .catch(err => {
        setError('Falha ao carregar dados. Verifique sua conexão e tente novamente.');
        setLoading(false);
        console.error(err);
      });


    setSearch('');
    setFilterCat('Todos');
    setFilterStatus('Todos');
  }, [tab]);


  const categories = ['Todos', ...new Set(data.map(item => item.category))];
  const statuses = ['Todos', ...new Set(
    (tab === 'projetos' ? data : []).map(p => p.status)
  )];


  const filtered = data.filter(item => {
    const nameField = (tab === 'projetos' ? item.name : item.description) || '';
    const matchSearch = nameField.toLowerCase().includes(search.toLowerCase());
    const matchCat = filterCat === 'Todos' || item.category === filterCat;
    const matchStatus =
      tab !== 'projetos' || filterStatus === 'Todos' || item.status === filterStatus;
    return matchSearch && matchCat && matchStatus;
  });

  return (
    <div className="page">
      <h1 className="page-title">Listagem de Dados</h1>
      <p className="page-sub">
      </p>


      <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
        {[
          { id: 'projetos', label: '📁 Projetos' },
          { id: 'despesas', label: '💸 Despesas' },
        ].map(t => (
          <button
            key={t.id}
            className={`btn${tab === t.id ? ' active' : ''}`}
            onClick={() => setTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>


      <div className="toolbar">
        <div className="search-box">
          <span className="search-icon">🔍</span>
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder={tab === 'projetos' ? 'Buscar projeto...' : 'Buscar despesa...'}
          />
        </div>

        <select
          className="filter-select"
          value={filterCat}
          onChange={e => setFilterCat(e.target.value)}
        >
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>

        {tab === 'projetos' && (
          <select
            className="filter-select"
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value)}
          >
            {statuses.map(s => <option key={s}>{s}</option>)}
          </select>
        )}
      </div>


      {loading ? (
        <div className="loading">
          <div className="spinner" />
          <span>Carregando dados via API</span>
        </div>
      ) : error ? (
        <div className="error-box">! {error}</div>
      ) : (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          {filtered.length === 0 ? (
            <div className="empty">
              Nenhum resultado encontrado.
            </div>
          ) : tab === 'projetos' ? (
            <ProjectsTable data={filtered} />
          ) : (
            <ExpensesTable data={filtered} />
          )}

          <div style={{
            padding: '12px 16px',
            borderTop: '1px solid var(--border)',
            fontSize: 12,
            color: 'var(--txt3)',
          }}>
            {filtered.length} {tab === 'projetos' ? 'projeto(s)' : 'despesa(s)'} encontrado(s)
          </div>
        </div>
      )}
    </div>
  );
}
