import { useCallback, useEffect, useMemo, useRef, useState, type DragEvent } from 'react';
import QRCode from 'qrcode';
import { BusinessCard } from './components/BusinessCard';
import { useGsapJourney } from './hooks/useGsapJourney';
import { t } from './i18n';
import { DEFAULT_FIELDS, THEMES, type CardField, type Lang, type ThemeId } from './types';
import { exportCardPdf } from './utils/pdfExport';
import { buildProfileUrl, downloadVcard } from './utils/vcard';

function uid(): string {
  return `f-${Math.random().toString(36).slice(2, 9)}`;
}

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [theme, setTheme] = useState<ThemeId>('linkq-signature');
  const [fields, setFields] = useState<CardField[]>(DEFAULT_FIELDS);
  const [expandedId, setExpandedId] = useState<string | null>(fields[0]?.id ?? null);
  const [qrDataUrl, setQrDataUrl] = useState('');
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [summoned, setSummoned] = useState(false);

  const exportRef = useRef<HTMLDivElement>(null);
  const actorRef = useRef<HTMLDivElement>(null);
  const formMockupRef = useRef<HTMLDivElement>(null);
  const themeSliderRef = useRef<HTMLDivElement>(null);
  const themeSliderWrapRef = useRef<HTMLDivElement>(null);
  const actorStageRef = useRef<HTMLElement>(null);
  const walletCardRef = useRef<HTMLDivElement>(null);
  const walletStageRef = useRef<HTMLElement>(null);
  const summonFlashRef = useRef<HTMLDivElement>(null);
  const phoneLeftRef = useRef<HTMLDivElement>(null);
  const phoneRightRef = useRef<HTMLDivElement>(null);
  const nfcPulseRef = useRef<HTMLDivElement>(null);
  const nfcStageRef = useRef<HTMLElement>(null);
  const card3dRef = useRef<HTMLDivElement>(null);
  const flipStageRef = useRef<HTMLElement>(null);

  const profileUrl = useMemo(() => buildProfileUrl(fields), [fields]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(profileUrl, { margin: 1, width: 256, color: { dark: '#111827', light: '#ffffff' } })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {
        if (!cancelled) setQrDataUrl('');
      });
    return () => {
      cancelled = true;
    };
  }, [profileUrl, fields]);

  const onSummon = useCallback(() => setSummoned(true), []);

  useGsapJourney({
    actor: actorRef,
    formMockup: formMockupRef,
    themeSlider: themeSliderRef,
    themeSliderWrap: themeSliderWrapRef,
    actorStage: actorStageRef,
    walletCard: walletCardRef,
    walletStage: walletStageRef,
    summonFlash: summonFlashRef,
    phoneLeft: phoneLeftRef,
    phoneRight: phoneRightRef,
    nfcPulse: nfcPulseRef,
    nfcStage: nfcStageRef,
    card3d: card3dRef,
    flipStage: flipStageRef,
    onSummon,
  });

  const toggleLang = () => setLang((l) => (l === 'en' ? 'ar' : 'en'));

  const updateField = (id: string, patch: Partial<CardField>) => {
    setFields((prev) => prev.map((f) => (f.id === id ? { ...f, ...patch } : f)));
  };

  const removeField = (id: string) => {
    setFields((prev) => prev.filter((f) => f.id !== id));
  };

  const addField = () => {
    const id = uid();
    setFields((prev) => [...prev, { id, type: 'custom', label: t(lang, 'customField'), value: '', visible: true }]);
    setExpandedId(id);
  };

  const reorderFields = (fromId: string, toId: string) => {
    if (fromId === toId) return;
    setFields((prev) => {
      const next = [...prev];
      const fromIdx = next.findIndex((f) => f.id === fromId);
      const toIdx = next.findIndex((f) => f.id === toId);
      if (fromIdx < 0 || toIdx < 0) return prev;
      const [item] = next.splice(fromIdx, 1);
      next.splice(toIdx, 0, item);
      return next;
    });
  };

  const onDragStart = (e: DragEvent, id: string) => {
    setDragId(id);
    e.dataTransfer.effectAllowed = 'move';
  };

  const onDragOver = (e: DragEvent, id: string) => {
    e.preventDefault();
    setDragOverId(id);
  };

  const onDrop = (e: DragEvent, id: string) => {
    e.preventDefault();
    if (dragId) reorderFields(dragId, id);
    setDragId(null);
    setDragOverId(null);
  };

  const handleExportPdf = async () => {
    if (!exportRef.current) return;
    const name = fields.find((f) => f.type === 'name')?.value || 'linkq-card';
    await exportCardPdf(exportRef.current, `${name.replace(/\s+/g, '-').toLowerCase()}.pdf`);
  };

  const themeLabel = (id: ThemeId) => {
    const item = THEMES.find((th) => th.id === id);
    return lang === 'ar' ? item?.labelAr ?? id : item?.labelEn ?? id;
  };

  return (
    <div className="app-shell">
      <header className="top-bar">
        <div className="brand">
          <h1>{t(lang, 'appTitle')}</h1>
          <span>{t(lang, 'tagline')}</span>
        </div>
        <div className="top-actions">
          <button type="button" className="btn" onClick={toggleLang}>
            {t(lang, 'langToggle')}
          </button>
        </div>
      </header>

      <button type="button" className="btn-summon" title={t(lang, 'summonWallet')}>
        {t(lang, 'summonWallet')}
      </button>

      <main className="journey">
        {/* Phase 1-3 */}
        <section className="journey-pin actor-stage" ref={actorStageRef}>
          <span className="phase-label">{t(lang, 'journeyTitle')}</span>
          <h2 className="phase-title">{t(lang, 'phaseCard')}</h2>
          <div className="actor" ref={actorRef}>
            <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} />
          </div>
          <div className="form-mockup" ref={formMockupRef}>
            <h3>{t(lang, 'phaseForm')}</h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: 8 }}>{t(lang, 'dragHint')}</p>
          </div>
          <div className="theme-slider-wrap" ref={themeSliderWrapRef}>
            <div className="theme-slider" ref={themeSliderRef}>
              {THEMES.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  className={`theme-slide slide-${th.id} ${theme === th.id ? 'selected' : ''}`}
                  onClick={() => setTheme(th.id)}
                >
                  {themeLabel(th.id)}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Phase 4-5 Wallet */}
        <section className="journey-pin" ref={walletStageRef}>
          <span className="phase-label">{t(lang, 'phaseWallet')}</span>
          <h2 className="phase-title">{t(lang, 'phaseSummon')}</h2>
          <div className="wallet-stage">
            <div className="wallet-frame">
              <div className="wallet-notch" />
              <div className="summon-flash" ref={summonFlashRef} />
              <div className="wallet-card-slot">
                <div ref={walletCardRef} style={{ opacity: summoned ? 1 : undefined }}>
                  <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Phase 6 NFC */}
        <section className="journey-pin" ref={nfcStageRef}>
          <span className="phase-label">{t(lang, 'phaseNfc')}</span>
          <h2 className="phase-title">{t(lang, 'nfcShare')}</h2>
          <div className="nfc-stage">
            <div className="nfc-pulse" ref={nfcPulseRef} />
            <div className="phone phone-left" ref={phoneLeftRef} />
            <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} />
            <div className="phone phone-right" ref={phoneRightRef} />
          </div>
        </section>

        {/* Phase 7 Flip */}
        <section className="flip-stage" ref={flipStageRef}>
          <span className="phase-label" style={{ position: 'relative', top: 0, marginBottom: 16 }}>
            {t(lang, 'phaseFlip')}
          </span>
          <div ref={card3dRef}>
            <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} variant="full" />
          </div>
          <p style={{ marginTop: 16, fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t(lang, 'flipHint')}</p>
        </section>

        {/* Workspace */}
        <section className="workspace">
          <div className="workspace-grid">
            <div className="panel">
              <h2>{t(lang, 'workspace')}</h2>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 12 }}>{t(lang, 'dragHint')}</p>
              <div className="fields-list">
                {fields.map((field) => (
                  <div
                    key={field.id}
                    className={`field-item ${expandedId === field.id ? 'expanded' : ''} ${dragId === field.id ? 'dragging' : ''} ${dragOverId === field.id ? 'drag-over' : ''}`}
                    draggable
                    onDragStart={(e) => onDragStart(e, field.id)}
                    onDragOver={(e) => onDragOver(e, field.id)}
                    onDragLeave={() => setDragOverId(null)}
                    onDrop={(e) => onDrop(e, field.id)}
                    onDragEnd={() => {
                      setDragId(null);
                      setDragOverId(null);
                    }}
                  >
                    <div className="field-header" onClick={() => setExpandedId(expandedId === field.id ? null : field.id)}>
                      <span className="drag-handle">⠿</span>
                      <span>{field.label || field.type}</span>
                      <span style={{ marginInlineStart: 'auto', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {field.value.slice(0, 24)}{field.value.length > 24 ? '…' : ''}
                      </span>
                    </div>
                    <div className="field-body">
                      <label>{t(lang, 'fieldLabel')}</label>
                      <input value={field.label} onChange={(e) => updateField(field.id, { label: e.target.value })} />
                      <label>{t(lang, 'fieldValue')}</label>
                      <input value={field.value} onChange={(e) => updateField(field.id, { value: e.target.value })} />
                      <div className="field-actions">
                        <button type="button" onClick={() => removeField(field.id)}>
                          {t(lang, 'remove')}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <button type="button" className="btn" style={{ marginTop: 12 }} onClick={addField}>
                + {t(lang, 'addField')}
              </button>
            </div>

            <div className="panel">
              <h2>{t(lang, 'themeLabel')}</h2>
              <div className="preview-stack">
                <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} />
                <div className="qr-live">
                  {qrDataUrl ? <img src={qrDataUrl} alt={t(lang, 'qrPreview')} /> : null}
                </div>
              </div>
              <div className="theme-picker">
                {THEMES.map((th) => (
                  <button
                    key={th.id}
                    type="button"
                    className={`theme-chip ${theme === th.id ? 'active' : ''}`}
                    onClick={() => setTheme(th.id)}
                  >
                    {themeLabel(th.id)}
                  </button>
                ))}
              </div>
              <div className="export-actions">
                <button type="button" className="btn btn-primary" onClick={handleExportPdf}>
                  {t(lang, 'exportPdf')}
                </button>
                <button type="button" className="btn" onClick={() => downloadVcard(fields)}>
                  {t(lang, 'downloadVcard')}
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <div className="export-wrapper" ref={exportRef} aria-hidden>
        <BusinessCard fields={fields} theme={theme} qrDataUrl={qrDataUrl} />
      </div>
    </div>
  );
}
