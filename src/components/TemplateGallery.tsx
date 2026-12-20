import React, { useState } from 'react';
import { ResumeData, ResumeTemplate } from '../types/resume';
import { resumeTemplates } from '../data/initialData';
import ResumePreview from './ResumePreview';

interface TemplateGalleryProps {
  data: ResumeData;
  currentTemplate: ResumeTemplate;
  onSelectTemplate: (template: ResumeTemplate) => void;
  onClose?: () => void;
}

export default function TemplateGallery({
  data,
  currentTemplate,
  onSelectTemplate,
  onClose,
}: TemplateGalleryProps) {
  const [hoveredId, setHoveredId] = useState<ResumeTemplate | null>(null);

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: '#f8fafc',
        zIndex: 900,
        overflowY: 'auto',
        padding: '32px 24px',
      }}
    >
      <div style={{ maxWidth: '1240px', margin: '0 auto' }}>
        {/* Верхній заголовок галереї */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '28px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h1 style={{ fontSize: '1.75rem', color: '#0f172a', marginBottom: '6px' }}>
              Оберіть шаблон вашого резюме
            </h1>
            <p style={{ color: '#64748b', fontSize: '0.95rem' }}>
              Ви можете змінити стиль оформлення у будь-який момент — усі введені дані збережуться
            </p>
          </div>

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              style={{
                padding: '10px 18px',
                borderRadius: '8px',
                border: '1px solid #cbd5e1',
                backgroundColor: '#ffffff',
                color: '#334155',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Повернутися до редактора ✕
            </button>
          )}
        </div>

        {/* Сітка карток з живими прев'ю */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '24px',
          }}
        >
          {resumeTemplates.map((tpl) => {
            const isSelected = currentTemplate === tpl.id;
            const isHovered = hoveredId === tpl.id;

            return (
              <div
                key={tpl.id}
                onMouseEnter={() => setHoveredId(tpl.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectTemplate(tpl.id)}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '14px',
                  border: isSelected
                    ? '2.5px solid #2563eb'
                    : isHovered
                    ? '2.5px solid #93c5fd'
                    : '1px solid #e2e8f0',
                  boxShadow: isHovered
                    ? '0 16px 30px rgba(15, 23, 42, 0.12)'
                    : '0 4px 12px rgba(15, 23, 42, 0.05)',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  transform: isHovered ? 'translateY(-4px)' : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Вікно мініатюри А4 */}
                <div
                  style={{
                    height: '330px',
                    backgroundColor: '#e2e8f0',
                    position: 'relative',
                    overflow: 'hidden',
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: '14px',
                  }}
                >
                  {/* Масштабована жива копія аркуша */}
                  <div
                    style={{
                      width: '760px',
                      transform: 'scale(0.35)',
                      transformOrigin: 'top center',
                      pointerEvents: 'none',
                      userSelect: 'none',
                    }}
                  >
                    <ResumePreview data={data} template={tpl.id} />
                  </div>

                  {/* Оверлей з кнопкою при наведенні */}
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(15, 23, 42, 0.45)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      opacity: isHovered ? 1 : 0,
                      transition: 'opacity 0.2s ease',
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        padding: '10px 20px',
                        borderRadius: '8px',
                        fontWeight: 600,
                        fontSize: '0.92rem',
                        boxShadow: '0 4px 12px rgba(37, 99, 235, 0.4)',
                      }}
                    >
                      Використати шаблон
                    </span>
                  </div>

                  {/* Бейдж активного шаблону */}
                  {isSelected && (
                    <span
                      style={{
                        position: 'absolute',
                        top: '10px',
                        right: '10px',
                        backgroundColor: '#2563eb',
                        color: '#ffffff',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        padding: '4px 10px',
                        borderRadius: '20px',
                      }}
                    >
                      Обрано
                    </span>
                  )}
                </div>

                {/* Підпис картки */}
                <div style={{ padding: '16px', flex: 1 }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: '6px',
                    }}
                  >
                    <h3 style={{ fontSize: '1.05rem', color: '#0f172a' }}>{tpl.label}</h3>
                    <span
                      style={{
                        fontSize: '0.75rem',
                        backgroundColor: '#eff6ff',
                        color: '#1d4ed8',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        fontWeight: 600,
                      }}
                    >
                      {tpl.tag}
                    </span>
                  </div>
                  <p style={{ fontSize: '0.84rem', color: '#64748b', lineHeight: 1.4 }}>
                    {tpl.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}