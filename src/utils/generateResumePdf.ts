import {
  CERTIFICATIONS,
  EDUCATION,
  FORAGE_SIMULATIONS,
  INTERNSHIPS,
  LANGUAGES,
  PRACTICAL_LEARNING,
  PROFILE,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

function escapePdfText(text: string): string {
  // Normalize smart punctuation to ASCII-safe WinAnsi characters
  const normalized = text
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, ' | ')
    .replace(/\u2022/g, '-');
  return normalized
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, cleanly laid out multi-page ATS-friendly PDF resume
 * directly in the browser without external dependencies.
 */
export function buildResumePdfBlob(): Blob {
  const pageWidth = 612; // Letter width (pt)
  const pageHeight = 792; // Letter height (pt)
  const marginX = 48;
  const startY = 746;
  const minY = 52;

  const pages: string[][] = [[]];
  let currentPage = pages[0];
  let y = startY;

  const ensureSpace = (needed: number) => {
    if (y - needed < minY) {
      currentPage = [];
      pages.push(currentPage);
      y = startY;
    }
  };

  const addText = (
    text: string,
    x: number,
    size: number,
    bold = false,
    color = '0.08 0.11 0.18'
  ) => {
    const fontKey = bold ? '/F2' : '/F1';
    currentPage.push(
      `BT ${fontKey} ${size} Tf ${color} rg 1 0 0 1 ${x.toFixed(2)} ${y.toFixed(2)} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const addRule = (yPos: number, color = '0.73 0.58 0.33') => {
    currentPage.push(
      `${color} RG 0.8 w ${marginX} ${yPos.toFixed(2)} m ${pageWidth - marginX} ${yPos.toFixed(2)} l S`
    );
  };

  const addSectionHeader = (title: string) => {
    ensureSpace(34);
    y -= 10;
    addText(title.toUpperCase(), marginX, 10.5, true, '0.11 0.21 0.38');
    addRule(y - 4);
    y -= 18;
  };

  // Header
  addText(PROFILE.name, marginX, 20, true, '0.04 0.06 0.12');
  y -= 16;
  addText(
    `${PROFILE.roleHeadline} | ${PROFILE.roleDomain}`,
    marginX,
    10.5,
    true,
    '0.56 0.43 0.20'
  );
  y -= 14;
  addText(
    `${PROFILE.locationFull}  |  ${PROFILE.phone}`,
    marginX,
    9,
    false,
    '0.25 0.30 0.38'
  );
  y -= 12;
  addText(
    `${PROFILE.email}  |  ${PROFILE.linkedinLabel}  |  ${PROFILE.githubLabel}`,
    marginX,
    8.5,
    false,
    '0.16 0.36 0.72'
  );
  addRule(y - 6, '0.15 0.22 0.36');
  y -= 14;

  // Summary
  addSectionHeader('Professional Summary');
  for (const line of wrapText(PROFILE.heroSummary, 96)) {
    ensureSpace(13);
    addText(line, marginX, 9.2);
    y -= 12.5;
  }

  // Education
  addSectionHeader('Education');
  for (const edu of EDUCATION) {
    ensureSpace(30);
    const meta = [edu.year, edu.score, edu.badge].filter(Boolean).join(' | ');
    addText(`${edu.degree} — ${meta}`, marginX, 9.4, true);
    y -= 12;
    addText(edu.institution, marginX, 8.8, false, '0.28 0.33 0.42');
    y -= 14;
  }

  // Technical Skills
  addSectionHeader('Technical Skills');
  for (const cat of SKILL_CATEGORIES) {
    const lineText = `${cat.title}: ${cat.skills.join(', ')}`;
    const wrapped = wrapText(lineText, 95);
    ensureSpace(wrapped.length * 12 + 4);
    wrapped.forEach((line, idx) => {
      addText(line, marginX, 8.9, idx === 0 && !line.includes(': ') ? true : false);
      y -= 11.8;
    });
    y -= 2.5;
  }

  // Featured Projects
  addSectionHeader('Featured Defensive Security Projects');
  for (const proj of PROJECTS) {
    ensureSpace(44);
    addText(`${proj.title} — ${proj.subtitle} (${proj.status})`, marginX, 9.6, true);
    y -= 11.8;
    for (const line of wrapText(proj.description, 94)) {
      ensureSpace(12);
      addText(line, marginX, 8.7, false, '0.20 0.24 0.32');
      y -= 11.2;
    }
    ensureSpace(12);
    addText(`Stack: ${proj.stack}`, marginX, 8.3, false, '0.32 0.38 0.48');
    y -= 14;
  }

  // Internships & Virtual Job Simulations
  addSectionHeader('Internships & Virtual Job Simulations');
  for (const exp of [...INTERNSHIPS, ...FORAGE_SIMULATIONS]) {
    ensureSpace(26);
    const header = exp.period
      ? `${exp.organization} — ${exp.role} (${exp.period})`
      : `${exp.organization} — ${exp.role}`;
    for (const line of wrapText(header, 92)) {
      ensureSpace(12);
      addText(line, marginX, 9.3, true);
      y -= 11.8;
    }
    for (const bullet of exp.bullets) {
      const wrapped = wrapText(`- ${bullet}`, 92);
      ensureSpace(wrapped.length * 11.5);
      for (const line of wrapped) {
        addText(line, marginX + 8, 8.6, false, '0.22 0.26 0.34');
        y -= 11.2;
      }
    }
    y -= 5;
  }

  // Certifications & Practical Learning
  addSectionHeader('Certifications & Practical Learning');
  for (const cert of CERTIFICATIONS) {
    ensureSpace(14);
    addText(
      `- ${cert.title} (${cert.issuer}) [${cert.status}]`,
      marginX,
      8.8,
      cert.status === 'Currently Preparing'
    );
    y -= 11.8;
  }
  ensureSpace(16);
  y -= 2;
  addText(
    `- ${PRACTICAL_LEARNING.title} — ${PRACTICAL_LEARNING.badge}`,
    marginX,
    8.8,
    true
  );
  y -= 14;

  // Languages
  addSectionHeader('Languages');
  addText(LANGUAGES.join('  |  '), marginX, 9.2);

  // Build PDF object table
  const objects: string[] = [];
  const addObject = (content: string) => {
    objects.push(content);
    return objects.length;
  };

  const catalogId = addObject(''); // placeholder
  const pagesId = addObject(''); // placeholder
  const fontRegularId = addObject(
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'
  );
  const fontBoldId = addObject(
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
  );

  const pageIds: number[] = [];
  for (const pageLines of pages) {
    const stream = pageLines.join('\n');
    const contentId = addObject(
      `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`
    );
    const pageId = addObject(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`
    );
    pageIds.push(pageId);
  }

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = buildResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = PROFILE.resumeFileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
