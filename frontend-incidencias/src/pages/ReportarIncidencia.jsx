import React, { useState } from 'react';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import PrioritySelector from '../components/PrioritySelector';
import '../styles/incidencias.css';

const ReportarIncidencia = () => {
  const [priority, setPriority] = useState(null);

  return (
    <div className="dashboard-container">
      <Header />

      <div className="main-layout">
        <Sidebar />

        <main className="content">
          <div className="form-card">
            <h1 className="form-title">Reportar Incidencia</h1>
            <p className="form-subtitle">Complete los campos para reportar una nueva incidencia.</p>

            <form className="report-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-grid">
                <div className="input-group-column">
                  <div className="input-row">
                    <label>Titulo <span className="required">*</span></label>
                    <input type="text" placeholder="Ingrese el titulo" />
                  </div>
                  <div className="input-row">
                    <label>Categoría <span className="required">*</span></label>
                    <input type="text" placeholder="Ingrese una categoría" />
                  </div>
                  <div className="input-row">
                    <label>ID Ticket <span className="required">*</span></label>
                    <input type="text" />
                  </div>
                  <div className="input-row">
                    <label>Ubicación <span className="required">*</span></label>
                    <input type="text" />
                  </div>
                </div>

                <PrioritySelector 
                  selectedPriority={priority} 
                  onPriorityChange={setPriority} 
                />
              </div>

              <div className="full-width-inputs">
                <div className="input-row">
                  <label>Descripción <span className="required">*</span></label>
                  <textarea rows="4"></textarea>
                </div>
                <div className="input-row">
                  <label>Imagen <span className="required">*</span></label>
                  <input type="text" className="image-input" />
                </div>
              </div>

              <div className="form-actions">
                <button type="button" className="btn-cancel">X Cancelar</button>
                <button type="submit" className="btn-submit">Crear incidencia</button>
              </div>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ReportarIncidencia;