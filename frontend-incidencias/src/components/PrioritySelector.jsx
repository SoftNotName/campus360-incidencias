import React from 'react';

const PrioritySelector = ({ selectedPriority, onPriorityChange }) => {
  const priorities = [
    { label: 'Baja', sub: 'No urgente', color: '#00D632' },
    { label: 'Medio', sub: 'Prioridad normal', color: '#FFEB3B' },
    { label: 'Alta', sub: 'Atención pronta', color: '#FF9800' },
    { label: 'Urgente', sub: 'Inmediatamente', color: '#FF3D00' }
  ];

  return (
    <div className="priority-section">
      <label className="label-header">Prioridad <span className="required">*</span></label>
      <div className="priority-grid">
        {priorities.map((item) => (
          <div 
            key={item.label}
            className={`priority-card ${selectedPriority === item.label ? 'selected' : ''}`}
            onClick={() => onPriorityChange(item.label)}
          >
            <div className="circles-container">
              <div className="circle black"></div>
              <div className="circle color" style={{ backgroundColor: item.color }}></div>
            </div>
            <div className="priority-text">
              <span className="p-label">{item.label}</span>
              <span className="p-sub">{item.sub}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrioritySelector;