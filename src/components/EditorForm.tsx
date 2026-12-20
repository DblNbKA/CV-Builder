import React, { useState, FormEvent, ChangeEvent, DragEvent, MouseEvent } from 'react';
import { ResumeData } from '../types/resume';
import { languageLevels } from '../data/initialData';

interface EditorFormProps {
  data: ResumeData;
  setData: React.Dispatch<React.SetStateAction<ResumeData>>;
}

const MAX_PHONE_DIGITS = 12;

export default function EditorForm({ data, setData }: EditorFormProps) {
  const [newSkill, setNewSkill] = useState<string>('');
  const [newLangName, setNewLangName] = useState<string>('');
  const [newLangLevel, setNewLangLevel] = useState<string>(languageLevels[2]);

  const [isDraggingFile, setIsDraggingFile] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);

  // Стан для модального вікна редагування фото
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [tempX, setTempX] = useState<number>(0);
  const [tempY, setTempY] = useState<number>(0);
  const [tempScale, setTempScale] = useState<number>(1);
  const [isPanning, setIsPanning] = useState<boolean>(false);
  const [dragStart, setDragStart] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  const openCropModal = () => {
    setTempX(data.photoX * 2.4);
    setTempY(data.photoY * 2.4);
    setTempScale(data.photoScale);
    setIsModalOpen(true);
  };

  const saveCrop = () => {
    setData({
      ...data,
      photoX: tempX / 2.4,
      photoY: tempY / 2.4,
      photoScale: tempScale,
    });
    setIsModalOpen(false);
  };

  const processImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setData({
          ...data,
          photo: reader.result,
          photoX: 0,
          photoY: 0,
          photoScale: 1,
        });
        setTempX(0);
        setTempY(0);
        setTempScale(1);
        setIsModalOpen(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileDragOver = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDraggingFile(true);
  };

  const handleFileDragLeave = () => {
    setIsDraggingFile(false);
  };

  const handleFileDrop = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processImageFile(file);
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processImageFile(file);
  };

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsPanning(true);
    setDragStart({ x: e.clientX - tempX, y: e.clientY - tempY });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isPanning) return;
    setTempX(e.clientX - dragStart.x);
    setTempY(e.clientY - dragStart.y);
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  // Валідація телефону
  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const onlyDigits = e.target.value.replace(/\D/g, '').slice(0, MAX_PHONE_DIGITS);
    setData({ ...data, phone: onlyDigits });
  };

  // Форматування Telegram username
  const handleTelegramChange = (e: ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.trim().replace(/^https?:\/\/t\.me\//i, '');
    val = val.replace(/[^a-zA-Z0-9_@]/g, '');
    if (val && !val.startsWith('@')) {
      val = '@' + val.replace(/@/g, '');
    } else if (val.startsWith('@')) {
      val = '@' + val.slice(1).replace(/@/g, '');
    }
    setData({ ...data, telegram: val.slice(0, 33) });
  };

  // Навички
  const handleAddSkill = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newSkill.trim();
    if (trimmed && !data.skills.includes(trimmed)) {
      setData({ ...data, skills: [...data.skills, trimmed] });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setData({
      ...data,
      skills: data.skills.filter((s) => s !== skillToRemove),
    });
  };

  // Мови
  const handleAddLanguage = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = newLangName.trim();
    if (!trimmed) return;

    const alreadyExists = data.languages.some(
      (l) => l.name.toLowerCase() === trimmed.toLowerCase()
    );
    if (alreadyExists) return;

    setData({
      ...data,
      languages: [
        ...data.languages,
        { id: Date.now(), name: trimmed, level: newLangLevel },
      ],
    });
    setNewLangName('');
  };

  const removeLanguage = (idToRemove: number) => {
    setData({
      ...data,
      languages: data.languages.filter((l) => l.id !== idToRemove),
    });
  };

  return (
    <section className="editor">
      <h3>Редагування даних</h3>

      <label>Фото профілю</label>

      {!data.photo ? (
        <label
          onDragOver={handleFileDragOver}
          onDragLeave={handleFileDragLeave}
          onDrop={handleFileDrop}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
            height: '110px',
            border: `2px dashed ${isDraggingFile ? '#2563eb' : '#94a3b8'}`,
            borderRadius: '10px',
            backgroundColor: isDraggingFile ? '#eff6ff' : '#f8fafc',
            cursor: 'pointer',
            marginBottom: '14px',
            textAlign: 'center',
            padding: '10px',
          }}
        >
          <input type="file" accept="image/*" onChange={handleFileInput} hidden />
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: '#1e293b' }}>
            {isDraggingFile ? 'Відпустіть файл тут' : 'Перетягніть фото сюди'}
          </span>
          <span style={{ fontSize: '0.78rem', color: '#64748b', marginTop: '4px' }}>
            або натисніть для вибору файлу
          </span>
        </label>
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            background: '#f8fafc',
            border: '1px solid #cbd5e1',
            borderRadius: '10px',
            padding: '12px',
            marginBottom: '14px',
          }}
        >
          <div
            onClick={openCropModal}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            title="Натисніть, щоб змінити кадр"
            style={{
              width: '90px',
              height: '90px',
              minWidth: '90px',
              borderRadius: '50%',
              overflow: 'hidden',
              border: '3px solid #2563eb',
              cursor: 'pointer',
              position: 'relative',
              backgroundColor: '#e2e8f0',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <img
              src={data.photo}
              alt="Профіль"
              style={{
                width: '90px',
                height: 'auto',
                minHeight: '90px',
                flexShrink: 0,
                transform: `translate(${data.photoX * 0.9}px, ${data.photoY * 0.9}px) scale(${data.photoScale})`,
              }}
            />

            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(15, 23, 42, 0.6)',
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.72rem',
                fontWeight: 600,
                textAlign: 'center',
                opacity: isHovered ? 1 : 0,
                transition: 'opacity 0.2s ease',
                padding: '4px',
              }}
            >
              <span>✏️</span>
              <span>Змінити кадр</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
              Натисніть на фото, щоб налаштувати кадр
            </span>

            <button
              type="button"
              onClick={() =>
                setData({ ...data, photo: '', photoX: 0, photoY: 0, photoScale: 1 })
              }
              style={{
                backgroundColor: '#fee2e2',
                color: '#dc2626',
                border: '1px solid #fca5a5',
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Видалити фото
            </button>
          </div>
        </div>
      )}

      {/* МОДАЛЬНЕ ВІКНО ДЛЯ КАДРУВАННЯ ФОТО */}
      {isModalOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.75)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '16px',
          }}
        >
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: '14px',
              padding: '24px',
              width: '100%',
              maxWidth: '400px',
              boxShadow: '0 20px 40px rgba(0, 0, 0, 0.25)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <h3 style={{ marginBottom: '6px', fontSize: '1.15rem' }}>
              Налаштування фотографії
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#64748b', marginBottom: '18px', textAlign: 'center' }}>
              Затисніть фото лівою кнопкою миші та перетягніть, щоб обрати потрібну область
            </p>

            <div
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              style={{
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                overflow: 'hidden',
                border: '4px solid #2563eb',
                boxShadow: '0 0 0 4px #eff6ff',
                cursor: isPanning ? 'grabbing' : 'grab',
                userSelect: 'none',
                position: 'relative',
                backgroundColor: '#e2e8f0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '18px',
              }}
            >
              <img
                src={data.photo}
                alt="Редагування кадру"
                draggable={false}
                style={{
                  width: '240px',
                  height: 'auto',
                  minHeight: '240px',
                  flexShrink: 0,
                  pointerEvents: 'none',
                  transform: `translate(${tempX}px, ${tempY}px) scale(${tempScale})`,
                }}
              />
            </div>

            <div style={{ width: '100%', marginBottom: '20px' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  marginBottom: '6px',
                  color: '#334155',
                }}
              >
                <span>Масштаб (Зум)</span>
                <span>{Math.round(tempScale * 100)}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="3"
                step="0.05"
                value={tempScale}
                onChange={(e) => setTempScale(parseFloat(e.target.value))}
                style={{ width: '100%', margin: 0, cursor: 'pointer' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', width: '100%' }}>
              <button
                type="button"
                onClick={() => {
                  setTempX(0);
                  setTempY(0);
                  setTempScale(1);
                }}
                style={{
                  padding: '10px 12px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#f8fafc',
                  color: '#475569',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Скинути
              </button>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '8px',
                  border: '1px solid #cbd5e1',
                  backgroundColor: '#ffffff',
                  color: '#334155',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Скасувати
              </button>

              <button
                type="button"
                onClick={saveCrop}
                style={{
                  flex: 1,
                  padding: '10px',
                  borderRadius: '8px',
                  border: 'none',
                  backgroundColor: '#2563eb',
                  color: '#ffffff',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Зберегти
              </button>
            </div>
          </div>
        </div>
      )}

      <label>ПІБ</label>
      <input
        type="text"
        value={data.fullName}
        onChange={(e) => setData({ ...data, fullName: e.target.value })}
      />

      <label>Бажана посада</label>
      <input
        type="text"
        value={data.jobTitle}
        onChange={(e) => setData({ ...data, jobTitle: e.target.value })}
      />

      <label>Телефон</label>
      <input
        type="tel"
        inputMode="numeric"
        placeholder="380991234567"
        value={data.phone}
        onChange={handlePhoneChange}
      />

      <label>Email</label>
      <input
        type="email"
        value={data.email}
        onChange={(e) => setData({ ...data, email: e.target.value })}
      />

      <label>Telegram</label>
      <input
        type="text"
        placeholder="@username"
        value={data.telegram}
        onChange={handleTelegramChange}
      />

      <label>Про себе</label>
      <textarea
        rows={4}
        value={data.summary}
        onChange={(e) => setData({ ...data, summary: e.target.value })}
      />

      {/* Навички */}
      <label>Навички</label>
      <form onSubmit={handleAddSkill} className="skill-form">
        <input
          type="text"
          placeholder="Наприклад: JavaScript"
          value={newSkill}
          onChange={(e) => setNewSkill(e.target.value)}
        />
        <button type="submit">Додати</button>
      </form>

      <div className="tags-list" style={{ marginBottom: '16px' }}>
        {data.skills.map((skill) => (
          <span key={skill} className="tag">
            {skill}{' '}
            <button type="button" onClick={() => removeSkill(skill)}>
              ×
            </button>
          </span>
        ))}
      </div>

      {/* Мови */}
      <label>Мови</label>
      <form
        onSubmit={handleAddLanguage}
        style={{ display: 'flex', gap: '6px', marginBottom: '10px' }}
      >
        <input
          type="text"
          list="popular-languages"
          placeholder="Мова (напр. Англійська)"
          value={newLangName}
          onChange={(e) => setNewLangName(e.target.value)}
          style={{ flex: 1, marginBottom: 0, minWidth: 0 }}
        />
        <datalist id="popular-languages">
          <option value="Українська" />
          <option value="Англійська" />
          <option value="Польська" />
          <option value="Німецька" />
          <option value="Іспанська" />
          <option value="Французька" />
        </datalist>

        <select
          value={newLangLevel}
          onChange={(e) => setNewLangLevel(e.target.value)}
          style={{
            padding: '8px 6px',
            border: '1px solid #cbd5e1',
            borderRadius: '6px',
            fontFamily: 'inherit',
            fontSize: '0.85rem',
            backgroundColor: '#ffffff',
            maxWidth: '130px',
          }}
        >
          {languageLevels.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl}
            </option>
          ))}
        </select>

        <button
          type="submit"
          style={{
            padding: '8px 12px',
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: 500,
          }}
        >
          Додати
        </button>
      </form>

      <div className="tags-list">
        {data.languages.map((lang) => (
          <span key={lang.id} className="tag">
            <strong>{lang.name}</strong> — {lang.level}{' '}
            <button type="button" onClick={() => removeLanguage(lang.id)}>
              ×
            </button>
          </span>
        ))}
      </div>
    </section>
  );
}