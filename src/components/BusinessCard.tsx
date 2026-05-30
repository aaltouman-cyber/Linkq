import { useMemo } from 'react';
import type { CardField, ThemeId } from '../types';

interface BusinessCardProps {
  fields: CardField[];
  theme: ThemeId;
  qrDataUrl?: string;
  className?: string;
  showWatermark?: boolean;
  variant?: 'front' | 'back' | 'full';
}

function fieldValue(fields: CardField[], type: CardField['type']): string {
  return fields.find((f) => f.type === type && f.visible)?.value ?? '';
}

export function BusinessCard({
  fields,
  theme,
  qrDataUrl,
  className = '',
  showWatermark = true,
  variant = 'front',
}: BusinessCardProps) {
  const name = fieldValue(fields, 'name');
  const title = fieldValue(fields, 'title');
  const company = fieldValue(fields, 'company');
  const email = fieldValue(fields, 'email');
  const phone = fieldValue(fields, 'phone');
  const website = fieldValue(fields, 'website');

  const extras = useMemo(
    () => fields.filter((f) => f.visible && (f.type === 'custom' || f.type === 'address' || f.type === 'social') && f.value),
    [fields],
  );

  const isLandmark = theme === 'riyadh-landmarks' || theme === 'egypt-landmarks';

  const front = (
    <div className={`business-card theme-${theme} ${className}`}>
      {isLandmark && <div className="card-landmark-layer" aria-hidden />}
      <div className="card-glass-overlay" aria-hidden />
      <div className="card-content">
        {showWatermark && <span className="linkq-watermark">LINKQ</span>}
        <div className="card-name">{name || '—'}</div>
        {title && <div className="card-title">{title}</div>}
        <div className="card-contact">
          {email && <span>{email}</span>}
          {phone && <span>{phone}</span>}
          {website && <span>{website}</span>}
          {extras.map((f) => (
            <span key={f.id}>{f.value}</span>
          ))}
        </div>
        {company && <div className="card-company">{company}</div>}
      </div>
    </div>
  );

  const back = (
    <div className={`business-card theme-${theme} card-back-face ${className}`}>
      {isLandmark && <div className="card-landmark-layer" aria-hidden />}
      <div className="card-glass-overlay" aria-hidden />
      {qrDataUrl ? (
        <div className="card-qr">
          <img src={qrDataUrl} alt="QR" />
        </div>
      ) : (
        <div className="card-qr" style={{ display: 'grid', placeItems: 'center', color: '#999', fontSize: 10 }}>
          QR
        </div>
      )}
      <div className="card-back-label">{name}</div>
      <span className="linkq-watermark">SCAN TO CONNECT</span>
    </div>
  );

  if (variant === 'front') return front;
  if (variant === 'back') return back;

  return (
    <div className={`card-3d ${className}`}>
      <div className="card-front-face">{front}</div>
      {back}
    </div>
  );
}
