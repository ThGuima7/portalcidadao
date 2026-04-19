import React, { useState } from 'react';
import Toggle from '../components/Toggle';
import { useTheme } from '../context/ThemeContext';



function SettingRow({ label, description, control }) {
  return (
    <div className="setting-row">
      <div>
        <div className="setting-info">{label}</div>
        {description && <div className="setting-desc">{description}</div>}
      </div>
      {control}
    </div>
  );
}

export default function Configuracoes() {

  const {
    dark,
    toggleDark,
    compact,
    setCompact,
    notifications,
    setNotifications,
    monthlyReport,
    setMonthlyReport,
    savePrefs,
    setSavePrefs,
    fontSize,
    setFontSize,
  } = useTheme();


  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleReset = () => {

    if (dark) toggleDark();
    setCompact(false);
    setNotifications(true);
    setMonthlyReport(false);
    setSavePrefs(true);
    setFontSize('normal');
  };

  const fontOptions = ['Pequeno', 'Normal', 'Grande'];

  return (
    <div className="page">
      <h1 className="page-title">Configurações</h1>
      <p className="page-sub">Personalize sua experiência no Painel do Cidadão</p>


      {saved && (
        <div className="alert-success">
          ✅ Preferências salvas com sucesso!
        </div>
      )}


      <div className="card">
        <div className="settings-label">Aparência</div>

        <SettingRow
          label="Tema Escuro"
          description="Alterna entre tema claro e escuro em toda a interface"
          control={<Toggle checked={dark} onChange={toggleDark} />}
        />

        <SettingRow
          label="Visualização Compacta"
          description="Reduz o espaçamento entre os elementos das tabelas"
          control={
            <Toggle
              checked={compact}
              onChange={e => setCompact(e.target.checked)}
            />
          }
        />

        <SettingRow
          label="Tamanho de Fonte"
          description="Ajusta o tamanho base para leitura do painel"
          control={
            <div style={{ display: 'flex', gap: 6 }}>
              {fontOptions.map(opt => (
                <button
                  key={opt}
                  className={`btn${fontSize === opt.toLowerCase() ? ' active' : ''}`}
                  style={{ padding: '5px 12px', fontSize: 12 }}
                  onClick={() => setFontSize(opt.toLowerCase())}
                >
                  {opt}
                </button>
              ))}
            </div>
          }
        />
      </div>


      <div className="card">
        <div className="settings-label">Notificações</div>

        <SettingRow
          label="Alertas de Projeto"
          description="Receba avisos sobre projetos atrasados ou com orçamento crítico"
          control={
            <Toggle
              checked={notifications}
              onChange={e => setNotifications(e.target.checked)}
            />
          }
        />

        <SettingRow
          label="Relatório Mensal"
          description="Resumo automático das despesas ao final de cada mês"
          control={
            <Toggle
              checked={monthlyReport}
              onChange={e => setMonthlyReport(e.target.checked)}
            />
          }
        />
      </div>


      <div className="card">
        <div className="settings-label">Dados e Privacidade</div>

        <SettingRow
          label="Salvar preferências localmente"
          description="Armazena suas configurações no navegador para próximas visitas"
          control={
            <Toggle
              checked={savePrefs}
              onChange={e => setSavePrefs(e.target.checked)}
            />
          }
        />
      </div>


      <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
        <button className="btn" onClick={handleReset}>
          Restaurar padrões
        </button>
        <button className="btn primary" onClick={handleSave}>
          Salvar alterações
        </button>
      </div>
    </div>
  );
}
