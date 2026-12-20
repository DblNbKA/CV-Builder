import React from 'react';
import { ResumeData, ResumeTemplate } from '../types/resume';

interface ResumePreviewProps {
  data: ResumeData;
  template: ResumeTemplate;
}

function formatPhone(digits: string): string {
  if (!digits) return '';
  if (digits.length === 12 && digits.startsWith('380')) {
    return `+${digits.slice(0, 2)} (${digits.slice(2, 5)}) ${digits.slice(5, 8)}-${digits.slice(8, 10)}-${digits.slice(10, 12)}`;
  }
  return `+${digits}`;
}

export default function ResumePreview({ data, template }: ResumePreviewProps) {
  const renderPhoto = (size: number, borderColor: string) => {
    if (!data.photo) return null;
    const ratio = size / 100;

    return (
      <div
        style={{
          width: `${size}px`,
          height: `${size}px`,
          minWidth: `${size}px`,
          borderRadius: '50%',
          overflow: 'hidden',
          border: `3px solid ${borderColor}`,
          backgroundColor: '#e2e8f0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <img
          src={data.photo}
          alt="Фото профілю"
          style={{
            width: `${size}px`,
            height: 'auto',
            minHeight: `${size}px`,
            flexShrink: 0,
            transform: `translate(${data.photoX * ratio}px, ${data.photoY * ratio}px) scale(${data.photoScale})`,
          }}
        />
      </div>
    );
  };

  // ==========================================
  // СТИЛЬ 2: СУЧАСНИЙ (Двоколонковий із сайдбаром)
  // ==========================================
  if (template === 'modern') {
    return (
      <section className="preview">
        <div
          className="sheet"
          style={{
            padding: 0,
            display: 'grid',
            gridTemplateColumns: '240px 1fr',
            overflow: 'hidden',
          }}
        >
          <aside
            style={{
              backgroundColor: '#1e293b',
              color: '#f8fafc',
              padding: '32px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '24px',
            }}
          >
            {renderPhoto(115, '#38bdf8')}

            <div style={{ width: '100%' }}>
              <h4
                style={{
                  fontSize: '0.8rem',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  color: '#38bdf8',
                  borderBottom: '1px solid #334155',
                  paddingBottom: '6px',
                  marginBottom: '10px',
                }}
              >
                Контакти
              </h4>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '8px',
                  fontSize: '0.85rem',
                  color: '#cbd5e1',
                  wordBreak: 'break-word',
                }}
              >
                {data.phone && <span>📞 {formatPhone(data.phone)}</span>}
                {data.email && <span>✉️ {data.email}</span>}
                {data.telegram && <span>✈️ {data.telegram}</span>}
              </div>
            </div>

            {data.languages.length > 0 && (
              <div style={{ width: '100%' }}>
                <h4
                  style={{
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: '#38bdf8',
                    borderBottom: '1px solid #334155',
                    paddingBottom: '6px',
                    marginBottom: '10px',
                  }}
                >
                  Мови
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {data.languages.map((lang) => (
                    <div key={lang.id} style={{ fontSize: '0.85rem' }}>
                      <div style={{ fontWeight: 600, color: '#ffffff' }}>{lang.name}</div>
                      <div style={{ color: '#94a3b8', fontSize: '0.78rem' }}>{lang.level}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </aside>

          <div style={{ padding: '36px 32px' }}>
            <div
              style={{
                borderBottom: '2px solid #e2e8f0',
                paddingBottom: '18px',
                marginBottom: '24px',
              }}
            >
              <h1 style={{ fontSize: '2.1rem', color: '#0f172a', lineHeight: 1.15 }}>
                {data.fullName || "Ваше Ім'я"}
              </h1>
              <p
                style={{
                  fontSize: '1.1rem',
                  fontWeight: 600,
                  color: '#0284c7',
                  marginTop: '6px',
                }}
              >
                {data.jobTitle || 'Посада'}
              </p>
            </div>

            <div className="sheet-block">
              <h3 style={{ color: '#0f172a', borderLeft: '4px solid #0284c7', paddingLeft: '10px' }}>
                Про себе
              </h3>
              <p style={{ color: '#334155', lineHeight: 1.6 }}>{data.summary}</p>
            </div>

            {data.skills.length > 0 && (
              <div className="sheet-block">
                <h3 style={{ color: '#0f172a', borderLeft: '4px solid #0284c7', paddingLeft: '10px' }}>
                  Навички
                </h3>
                <div className="preview-skills">
                  {data.skills.map((skill) => (
                    <span
                      key={skill}
                      style={{
                        backgroundColor: '#e0f2fe',
                        color: '#0369a1',
                        padding: '5px 12px',
                        borderRadius: '20px',
                        fontSize: '0.85rem',
                        fontWeight: 600,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ==========================================
  // СТИЛЬ 3: КРЕАТИВНИЙ (Кольорова шапка-банер)
  // ==========================================
  if (template === 'creative') {
    return (
      <section className="preview">
        <div className="sheet" style={{ padding: 0, overflow: 'hidden' }}>
          <div
            style={{
              background: 'linear-gradient(135deg, #065f46 0%, #059669 100%)',
              color: '#ffffff',
              padding: '32px 36px',
              display: 'flex',
              alignItems: 'center',
              gap: '24px',
            }}
          >
            {renderPhoto(104, '#a7f3d0')}
            <div>
              <h1 style={{ fontSize: '2.1rem', lineHeight: 1.15 }}>
                {data.fullName || "Ваше Ім'я"}
              </h1>
              <p style={{ fontSize: '1.1rem', color: '#a7f3d0', fontWeight: 500, marginTop: '4px' }}>
                {data.jobTitle || 'Посада'}
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px',
                  marginTop: '12px',
                  fontSize: '0.88rem',
                  color: '#ecfdf5',
                }}
              >
                {data.phone && <span>📞 {formatPhone(data.phone)}</span>}
                {data.email && <span>✉️ {data.email}</span>}
                {data.telegram && <span>✈️ {data.telegram}</span>}
              </div>
            </div>
          </div>

          <div style={{ padding: '32px 36px' }}>
            <div className="sheet-block">
              <h3 style={{ color: '#059669', borderBottom: '2px solid #d1fae5', paddingBottom: '6px' }}>
                Про себе
              </h3>
              <p style={{ color: '#334155', lineHeight: 1.6 }}>{data.summary}</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: '28px' }}>
              {data.skills.length > 0 && (
                <div className="sheet-block">
                  <h3 style={{ color: '#059669', borderBottom: '2px solid #d1fae5', paddingBottom: '6px' }}>
                    Навички
                  </h3>
                  <div className="preview-skills">
                    {data.skills.map((skill) => (
                      <span
                        key={skill}
                        style={{
                          backgroundColor: '#ecfdf5',
                          color: '#065f46',
                          border: '1px solid #a7f3d0',
                          padding: '5px 12px',
                          borderRadius: '8px',
                          fontSize: '0.86rem',
                          fontWeight: 600,
                        }}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {data.languages.length > 0 && (
                <div className="sheet-block">
                  <h3 style={{ color: '#059669', borderBottom: '2px solid #d1fae5', paddingBottom: '6px' }}>
                    Мови
                  </h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {data.languages.map((lang) => (
                      <div key={lang.id} style={{ fontSize: '0.92rem' }}>
                        <strong>{lang.name}</strong>
                        <div style={{ fontSize: '0.82rem', color: '#64748b' }}>{lang.level}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    );
  }

  // ==========================================
  // СТИЛЬ 4: МІНІМАЛІЗМ (Центрований академічний стиль)
  // ==========================================
  if (template === 'minimal') {
    return (
      <section className="preview">
        <div
          className="sheet"
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            color: '#111827',
            padding: '48px',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              borderBottom: '1px solid #d1d5db',
              paddingBottom: '24px',
              marginBottom: '28px',
              gap: '12px',
            }}
          >
            {renderPhoto(92, '#111827')}
            <div>
              <h1 style={{ fontSize: '2.1rem', fontWeight: 400, letterSpacing: '0.03em' }}>
                {data.fullName || "Ваше Ім'я"}
              </h1>
              <p
                style={{
                  fontSize: '1.05rem',
                  fontStyle: 'italic',
                  color: '#4b5563',
                  marginTop: '4px',
                }}
              >
                {data.jobTitle || 'Посада'}
              </p>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'center',
                  gap: '12px',
                  marginTop: '10px',
                  fontSize: '0.88rem',
                  color: '#374151',
                  fontFamily: 'system-ui, sans-serif',
                }}
              >
                {data.phone && <span>{formatPhone(data.phone)}</span>}
                {data.phone && data.email && <span>•</span>}
                {data.email && <span>{data.email}</span>}
                {(data.phone || data.email) && data.telegram && <span>•</span>}
                {data.telegram && <span>{data.telegram}</span>}
              </div>
            </div>
          </div>

          <div className="sheet-block">
            <h3
              style={{
                fontSize: '0.95rem',
                letterSpacing: '0.15em',
                borderBottom: '1px solid #e5e7eb',
                paddingBottom: '4px',
                marginBottom: '10px',
                color: '#111827',
              }}
            >
              Про себе
            </h3>
            <p style={{ lineHeight: 1.65, color: '#374151' }}>{data.summary}</p>
          </div>

          {data.skills.length > 0 && (
            <div className="sheet-block">
              <h3
                style={{
                  fontSize: '0.95rem',
                  letterSpacing: '0.15em',
                  borderBottom: '1px solid #e5e7eb',
                  paddingBottom: '4px',
                  marginBottom: '10px',
                  color: '#111827',
                }}
              >
                Ключові навички
              </h3>
              <p style={{ fontFamily: 'system-ui, sans-serif', fontSize: '0.92rem', color: '#1f2937' }}>
                {data.skills.join('  •  ')}
              </p>
            </div>
          )}

          {data.languages.length > 0 && (
            <div className="sheet-block">
              <h3
                style={{
                  fontSize: '0.95rem',
                  letterSpacing: '0.15em',
                  borderBottom: '1px solid #e5e7eb',
                  paddingBottom: '4px',
                  marginBottom: '10px',
                  color: '#111827',
                }}
              >
                Володіння мовами
              </h3>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '16px',
                  fontFamily: 'system-ui, sans-serif',
                  fontSize: '0.92rem',
                }}
              >
                {data.languages.map((lang) => (
                  <span key={lang.id}>
                    <strong>{lang.name}</strong> ({lang.level})
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    );
  }

  // ==========================================
  // СТИЛЬ 1: КЛАСИЧНИЙ (За замовчуванням)
  // ==========================================
  return (
    <section className="preview">
      <div className="sheet">
        <div
          className="sheet-header"
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '20px',
            borderBottomColor: '#2563eb',
          }}
        >
          <div>
            <h1>{data.fullName || "Ваше Ім'я"}</h1>
            <p className="subtitle" style={{ color: '#2563eb' }}>
              {data.jobTitle || 'Посада'}
            </p>
            <div className="contacts" style={{ flexWrap: 'wrap' }}>
              {data.phone && <span>📞 {formatPhone(data.phone)}</span>}
              {data.email && <span>✉️ {data.email}</span>}
              {data.telegram && <span>✈️ {data.telegram}</span>}
            </div>
          </div>

          {renderPhoto(100, '#2563eb')}
        </div>

        <div className="sheet-block">
          <h3 style={{ color: '#2563eb' }}>Про себе</h3>
          <p>{data.summary}</p>
        </div>

        {data.skills.length > 0 && (
          <div className="sheet-block">
            <h3 style={{ color: '#2563eb' }}>Навички</h3>
            <div className="preview-skills">
              {data.skills.map((skill) => (
                <span
                  key={skill}
                  className="badge"
                  style={{
                    borderColor: '#2563eb',
                    color: '#2563eb',
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {data.languages.length > 0 && (
          <div className="sheet-block">
            <h3 style={{ color: '#2563eb' }}>Мови</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {data.languages.map((lang) => (
                <div key={lang.id} style={{ fontSize: '0.95rem' }}>
                  <strong>{lang.name}</strong> —{' '}
                  <span style={{ color: '#475569' }}>{lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}