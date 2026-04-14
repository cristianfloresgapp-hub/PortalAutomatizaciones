import React from 'react';
import { Plus, Search, Filter, MoreVertical, ExternalLink } from 'lucide-react';

const ProjectCard = ({ title, client, status, bots }) => (
  <div className="card">
    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
      <span style={{ 
        padding: '0.25rem 0.75rem', 
        borderRadius: '999px', 
        fontSize: '0.75rem', 
        backgroundColor: status === 'Activo' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
        color: status === 'Activo' ? '#10b981' : '#f59e0b',
        fontWeight: 600
      }}>
        {status}
      </span>
      <button style={{ background: 'none', border: 'none', color: 'var(--text-secondary)', cursor: 'pointer' }}>
        <MoreVertical size={18} />
      </button>
    </div>
    <h3 style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>{title}</h3>
    <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', marginBottom: '1.5rem' }}>Cliente: {client}</p>
    
    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
      <div style={{ display: 'flex', marginLeft: '-0.5rem' }}>
        {[1, 2].map(i => (
          <div key={i} style={{ 
            width: '24px', 
            height: '24px', 
            borderRadius: '50%', 
            backgroundColor: 'var(--primary)', 
            border: '2px solid var(--bg-card)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            color: 'white',
            marginLeft: '0.5rem'
          }}>
            WB
          </div>
        ))}
      </div>
      <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{bots} Autms. vinculadas</span>
    </div>
    
    <div style={{ display: 'flex', gap: '0.5rem' }}>
      <button className="btn btn-outline" style={{ flex: 1 }}>Detalles</button>
      <button className="btn btn-primary" style={{ padding: '0.75rem' }}><ExternalLink size={18} /></button>
    </div>
  </div>
);

const Projects = () => {
  const projects = [
    { title: "Chatbot Inmobiliaria Sol", client: "Inmobiliaria Sol S.A.", status: "Activo", bots: 3 },
    { title: "Customer Support TechFlow", client: "TechFlow Solutions", status: "Activo", bots: 1 },
    { title: "Ventas Automáticas Barbería", client: "The Barber Shop", status: "Pausado", bots: 2 },
    { title: "Agendamiento Dental", client: "Clínica Dental Sonrisas", status: "Activo", bots: 4 },
  ];

  return (
    <div>
      <div className="header">
        <div className="title-group">
          <h1>Proyectos</h1>
          <p>Gestiona y supervisa tus implementaciones activas.</p>
        </div>
        <button className="btn btn-primary">
          <Plus size={20} />
          Nuevo Proyecto
        </button>
      </div>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem' }}>
        <div style={{ 
          position: 'relative', 
          flex: 1, 
          display: 'flex', 
          alignItems: 'center',
          backgroundColor: 'var(--bg-card)',
          borderRadius: '0.75rem',
          border: '1px solid var(--border)',
          paddingLeft: '1rem'
        }}>
          <Search size={18} color="var(--text-secondary)" />
          <input 
            type="text" 
            placeholder="Buscar proyectos..." 
            style={{ 
              background: 'none', 
              border: 'none', 
              color: 'white', 
              padding: '0.75rem', 
              width: '100%',
              outline: 'none'
            }} 
          />
        </div>
        <button className="btn btn-outline">
          <Filter size={18} />
          Filtros
        </button>
      </div>

      <div className="card-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </div>
  );
};

export default Projects;
