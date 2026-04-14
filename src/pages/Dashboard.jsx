import React from 'react';
import { Zap, MessageSquare, Users, TrendingUp } from 'lucide-react';

const StatCard = ({ icon: Icon, label, value, trend }) => (
  <div className="card">
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
      <div style={{ padding: '0.5rem', backgroundColor: 'rgba(139, 92, 246, 0.1)', borderRadius: '0.5rem', color: 'var(--primary)' }}>
        <Icon size={24} />
      </div>
      <span style={{ color: '#10b981', fontSize: '0.875rem', fontWeight: 600 }}>{trend}</span>
    </div>
    <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 500, marginBottom: '0.25rem' }}>{label}</h3>
    <p style={{ fontSize: '1.5rem', fontWeight: 700 }}>{value}</p>
  </div>
);

const Dashboard = () => {
  return (
    <div>
      <div className="header">
        <div className="title-group">
          <h1>Bienvenido de nuevo</h1>
          <p>Aquí tienes un resumen de tus proyectos y automatizaciones.</p>
        </div>
      </div>
      
      <div className="card-grid" style={{ marginBottom: '2.5rem' }}>
        <StatCard icon={Zap} label="Automatizaciones Activas" value="12" trend="+3 este mes" />
        <StatCard icon={MessageSquare} label="Mensajes WhatsApp (24h)" value="1.240" trend="+12%" />
        <StatCard icon={Users} label="Usuarios Atendidos" value="850" trend="+5%" />
        <StatCard icon={TrendingUp} label="Tasa de Conversión" value="24%" trend="+2.5%" />
      </div>

      <div className="card" style={{ marginBottom: '2.5rem' }}>
        <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Proyectos Recientes</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1, 2, 3].map(i => (
            <div key={i} style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center', 
              padding: '1rem', 
              backgroundColor: 'rgba(255,255,255,0.02)', 
              borderRadius: '0.75rem',
              border: '1px solid var(--border)' 
            }}>
              <div>
                <h4 style={{ fontWeight: 600 }}>Chatbot Clínica Médica {i}</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Última actividad: hace 2 horas</p>
              </div>
              <div className="automation-status">
                <div className="status-dot"></div>
                <span>En ejecución</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
