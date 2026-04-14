import React from 'react';
import { Bot, MessageSquare, Zap, ExternalLink, Play, Clock, Server } from 'lucide-react';

const AutomationItem = ({ name, type, project, lastRun, active }) => (
  <div style={{ 
    display: 'flex', 
    alignItems: 'center', 
    padding: '1.25rem', 
    backgroundColor: 'var(--bg-card)', 
    border: '1px solid var(--border)', 
    borderRadius: '1rem',
    marginBottom: '1rem'
  }}>
    <div style={{ 
      width: '48px', 
      height: '48px', 
      borderRadius: '0.75rem', 
      backgroundColor: type === 'whatsapp' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(139, 92, 246, 0.1)',
      color: type === 'whatsapp' ? '#22c55e' : '#8b5cf6',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: '1rem'
    }}>
      {type === 'whatsapp' ? <MessageSquare size={24} /> : <Zap size={24} />}
    </div>
    
    <div style={{ flex: 1 }}>
      <h4 style={{ fontWeight: 600, marginBottom: '0.25rem' }}>{name}</h4>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Proyecto: {project}</p>
    </div>

    <div style={{ marginRight: '2rem', textAlign: 'right' }}>
      <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.25rem' }}>Última ejecución</p>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.875rem' }}>
        <Clock size={14} />
        <span>{lastRun}</span>
      </div>
    </div>

    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
      <div className="automation-status">
        <div className="status-dot" style={{ backgroundColor: active ? '#10b981' : '#64748b' }}></div>
        <span style={{ color: active ? '#10b981' : '#64748b' }}>{active ? 'Activo' : 'Inactivo'}</span>
      </div>
      <button style={{ 
        background: 'none', 
        border: 'none', 
        color: 'var(--primary)', 
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '0.25rem',
        fontWeight: 600
      }}>
        Abrir en n8n
        <ExternalLink size={14} />
      </button>
    </div>
  </div>
);

const Automations = () => {
  return (
    <div>
      <div className="header">
        <div className="title-group">
          <h1>Automatizaciones</h1>
          <p>Orquesta tus flujos de n8n y chatbots de WhatsApp.</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button className="btn btn-outline">
            <Server size={18} />
            Status n8n
          </button>
          <button className="btn btn-primary">
            <Bot size={20} />
            Nueva Automatización
          </button>
        </div>
      </div>

      <div className="card" style={{ 
        background: 'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(6, 182, 212, 0.2))',
        border: '1px solid var(--primary)',
        marginBottom: '2.5rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ marginBottom: '0.5rem' }}>Servidor de Automatización (n8n)</h2>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '500px' }}>
              Tu instancia de n8n está conectada y funcionando correctamente en el VPS local. 
              Todos los flujos de WhatsApp están sincronizados.
            </p>
          </div>
          <button className="btn btn-primary" style={{ backgroundColor: 'white', color: 'var(--bg-main)' }}>
            Acceder al Panel de n8n
          </button>
        </div>
      </div>

      <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Flujos Activos</h3>
      
      <AutomationItem 
        name="Chatbot WhatsApp Ventas" 
        type="whatsapp" 
        project="Inmobiliaria Sol" 
        lastRun="Hace 5 min" 
        active={true} 
      />
      <AutomationItem 
        name="Sincronización de Leads CRM" 
        type="other" 
        project="TechFlow Solutions" 
        lastRun="Ayer 18:45" 
        active={true} 
      />
      <AutomationItem 
        name="Auto-Respuesta Agendamiento" 
        type="whatsapp" 
        project="Clínica Dental" 
        lastRun="Pendiente" 
        active={false} 
      />
      
      <div style={{ 
        marginTop: '3rem', 
        padding: '2rem', 
        borderRadius: '1rem', 
        border: '2px dashed var(--border)',
        textAlign: 'center'
      }}>
        <MessageSquare size={48} style={{ color: 'var(--text-secondary)', marginBottom: '1rem', opacity: 0.5 }} />
        <h4 style={{ color: 'var(--text-secondary)' }}>¿Necesitas una nueva plantilla de Chatbot?</h4>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>
          Tenemos plantillas pre-configuradas para atención al cliente y ventas.
        </p>
        <button className="btn btn-outline">Explorar Plantillas</button>
      </div>
    </div>
  );
};

export default Automations;
