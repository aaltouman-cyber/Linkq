import type { CardField } from '../types';

function escapeVcard(value: string): string {
  return value.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

export function buildVcard(fields: CardField[]): string {
  const get = (type: CardField['type']) => fields.find((f) => f.type === type && f.visible)?.value ?? '';
  const name = get('name') || 'Linkq User';
  const parts = name.split(' ');
  const last = parts.pop() ?? '';
  const first = parts.join(' ') || last;

  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `N:${escapeVcard(last)};${escapeVcard(first)};;;`,
    `FN:${escapeVcard(name)}`,
  ];

  const title = get('title');
  if (title) lines.push(`TITLE:${escapeVcard(title)}`);
  const org = get('company');
  if (org) lines.push(`ORG:${escapeVcard(org)}`);
  const email = get('email');
  if (email) lines.push(`EMAIL;TYPE=INTERNET:${escapeVcard(email)}`);
  const phone = get('phone');
  if (phone) lines.push(`TEL;TYPE=CELL:${escapeVcard(phone)}`);
  const website = get('website');
  if (website) lines.push(`URL:${escapeVcard(website)}`);
  const address = get('address');
  if (address) lines.push(`ADR;TYPE=WORK:;;${escapeVcard(address)};;;;`);

  fields
    .filter((f) => f.visible && f.type === 'custom' && f.value)
    .forEach((f) => lines.push(`NOTE:${escapeVcard(`${f.label}: ${f.value}`)}`));

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function downloadVcard(fields: CardField[]): void {
  const vcard = buildVcard(fields);
  const blob = new Blob([vcard], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const nameField = fields.find((f) => f.type === 'name')?.value || 'linkq-contact';
  a.download = `${nameField.replace(/\s+/g, '-').toLowerCase()}.vcf`;
  a.click();
  URL.revokeObjectURL(url);
}

export function buildProfileUrl(fields: CardField[]): string {
  const website = fields.find((f) => f.type === 'website' && f.visible)?.value;
  if (website) return website.startsWith('http') ? website : `https://${website}`;
  const email = fields.find((f) => f.type === 'email' && f.visible)?.value;
  if (email) return `mailto:${email}`;
  return 'https://linkq.app';
}
