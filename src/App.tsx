import React, { useState } from 'react';
import EditorForm from './components/EditorForm';
import ResumePreview from './components/ResumePreview';
import TemplateGallery from './components/TemplateGallery';
import { initialResumeData, resumeTemplates } from './data/initialData';
import { ResumeData, ResumeTemplate } from './types/resume';
import './styles.css';

export default function App() {
  const [data, setData] = useState<ResumeData>(initialResumeData);
  const [template, setTemplate] = useState<ResumeTemplate>('classic');
  // Починаємо з галереї вибору шаблону (як в онбордингу Enhancv)
  const [isGalleryOpen, setIsGalleryOpen] = useState<boolean>(true);

  const currentTemplateLabel =
    resumeTemplates.find((t) => t.id === template)?.label || 'Класичний';

  const handleSelectTemplate = (selected: ResumeTemplate) => {
    setTemplate(selected);
    setIsGalleryOpen(false);
  };

  return (
    <div className="container">
      {isGalleryOpen && (
        <TemplateGallery
          data={data}
          currentTemplate={template}
          onSelectTemplate={handleSelectTemplate}
          onClose={() => setIsGalleryOpen(false)}
        />
      )}

      <header className="navbar no-print">
        <h2>Конструктор Резюме</h2>
        <div className="controls">
          <button
            type="button"
            onClick={() => setIsGalleryOpen(true)}
            style={{
              backgroundColor: '#eff6ff',
              color: '#1d4ed8',
              border: '1px solid #bfdbfe',
              padding: '8px 14px',
              borderRadius: '6px',
              fontWeight: 600,
              cursor: 'pointer',
              fontSize: '0.88rem',
            }}
          >
            🎨 Шаблон: {currentTemplateLabel}
          </button>

          <button className="print-btn" onClick={() => window.print()}>
            Зберегти PDF
          </button>
        </div>
      </header>

      <main className="main-grid">
        <div className="no-print">
          <EditorForm data={data} setData={setData} />
        </div>
        <ResumePreview data={data} template={template} />
      </main>
    </div>
  );
}