import React from 'react';
import KPICard from '../components/KPICard';
import { MOCK_PROJECTS, MOCK_EXPENSES } from '../data/mockData';


function fmt(v) {
  if (v === undefined || v === null) return 'R$ 0,00';
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function fmtM(v) {
  if (v === undefined || v === null) return 'R$ 0,00';
  return Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}


function MiniBar({ label, value, max, color }) {
  const pct = Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="bar-row">
      <div className="bar-label">{label}</div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: pct + '%', background: color }} />
      </div>
      <div className="bar-val">{fmtM(value)}</div>
    </div>
  );
}

const CAT_COLORS = {
  Infraestrutura: 'var(--accent)',
  Educação: 'var(--green)',
  Saúde: 'var(--amber)',
  Social: '#D4537E',
};

export default function Home() {

  const totalBudget = MOCK_PROJECTS.reduce((a, p) => a + p.budget, 0);
  const totalSpent = MOCK_PROJECTS.reduce((a, p) => a + p.spent, 0);
  const execPct = Math.round((totalSpent / totalBudget) * 100);

  const active = MOCK_PROJECTS.filter(p => p.status === 'Em andamento').length;
  const done = MOCK_PROJECTS.filter(p => p.status === 'Concluído').length;
  const late = MOCK_PROJECTS.filter(p => p.status === 'Atrasado').length;
  const planned = MOCK_PROJECTS.filter(p => p.status === 'Planejado').length;


  const byCategory = {};
  MOCK_PROJECTS.forEach(p => {
    byCategory[p.category] = (byCategory[p.category] || 0) + p.spent;
  });
  const catList = Object.entries(byCategory).sort((a, b) => b[1] - a[1]);
  const maxCat = Math.max(...catList.map(c => c[1]));

  const recentExpenses = MOCK_EXPENSES.slice(0, 4);

  const statusItems = [
    ['Em andamento', active, 'var(--accent)'],
    ['Concluído', done, 'var(--green)'],
    ['Atrasado', late, 'var(--red)'],
    ['Planejado', planned, 'var(--amber)'],
  ];

  return (
    <div className="page">
      <h1 className="page-title">Painel de Desempenho Municipal - Atualizado GitHub</h1>
      <p className="page-sub">
        Dados do exercício 2025–2026 · Municipio do ALÉM
      </p>


      <div className="cards-grid">
        <KPICard icon="💰" label="Orçamento Total" value={fmtM(totalBudget)} sub="Projetos 2025–2026" variant="accent" />
        <KPICard icon="📊" label="Executado" value={execPct + '%'} sub={fmtM(totalSpent) + ' gastos'} variant="green" />
        <KPICard icon="🔄" label="Projetos Ativos" value={active} sub={done + ' concluídos'} variant="amber" />
        <KPICard icon="⚠️" label="Com Atraso" value={late} sub="Requer atenção" variant="red" />
      </div>


      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
        <div className="card">
          <div className="section-title">Gasto por Segmento</div>
          {catList.map(([cat, val]) => (
            <MiniBar
              key={cat}
              label={cat}
              value={val}
              max={maxCat}
              color={CAT_COLORS[cat] || 'var(--accent)'}
            />
          ))}
        </div>

        <div className="card">
          <div className="section-title">Despesas Recentes</div>
          {recentExpenses.map(e => (
            <div className="recent-row" key={e.id}>
              <div>
                <div className="recent-name">{e.description}</div>
                <div className="recent-meta">{e.secretaria} · {e.date}</div>
              </div>
              <div className="recent-value">{fmtM(e.value)}</div>
            </div>
          ))}
        </div>
      </div>


      <div className="card" style={{ marginTop: 0 }}>
        <div className="section-title">Status dos Projetos</div>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {statusItems.map(([status, count, color]) => (
            <div key={status} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: color }} />
              <span style={{ fontSize: 14, color: 'var(--txt2)' }}>{status}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color }}>{count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
