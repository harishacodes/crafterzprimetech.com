import logoImg from "@/assets/growth-logo.png";

export interface IssuedCertificate {
  certificateId: string;
  studentName: string;
  courseId: string;
  courseTitle: string;
  courseTier: "free" | "premium";
  instructor: string;
  issuedAt: string;
}

const CERTIFICATES_STORAGE_KEY = "crafterz_certificates_v1";

export function readIssuedCertificates(): IssuedCertificate[] {
  try {
    const raw = localStorage.getItem(CERTIFICATES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as IssuedCertificate[]) : [];
  } catch {
    return [];
  }
}

export function issueCertificateRecord(params: {
  studentName: string;
  courseId: string;
  courseTitle: string;
  courseTier: "free" | "premium";
  instructor: string;
}): IssuedCertificate {
  const existing = readIssuedCertificates();
  const found = existing.find((c) => c.courseId === params.courseId);
  const cleanName = params.studentName.trim() || "Student";

  if (found) {
    const updated: IssuedCertificate = {
      ...found,
      studentName: cleanName,
      courseTitle: params.courseTitle,
      courseTier: params.courseTier,
      instructor: params.instructor,
    };
    const next = existing.map((c) =>
      c.courseId === params.courseId ? updated : c
    );
    localStorage.setItem(CERTIFICATES_STORAGE_KEY, JSON.stringify(next));
    return updated;
  }

  const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
  const year = new Date().getFullYear();
  const created: IssuedCertificate = {
    certificateId: `CPT-${year}-${randomCode}`,
    studentName: cleanName,
    courseId: params.courseId,
    courseTitle: params.courseTitle,
    courseTier: params.courseTier,
    instructor: params.instructor,
    issuedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    CERTIFICATES_STORAGE_KEY,
    JSON.stringify([created, ...existing])
  );
  return created;
}

export function revokeCertificateRecord(certificateId: string): void {
  const existing = readIssuedCertificates();
  localStorage.setItem(
    CERTIFICATES_STORAGE_KEY,
    JSON.stringify(existing.filter((c) => c.certificateId !== certificateId))
  );
}

let cachedLogoImage: HTMLImageElement | null = null;

function loadLogoImage(): Promise<HTMLImageElement | null> {
  if (typeof Image === "undefined") return Promise.resolve(null);
  if (
    cachedLogoImage &&
    cachedLogoImage.complete &&
    cachedLogoImage.naturalWidth > 0
  ) {
    return Promise.resolve(cachedLogoImage);
  }
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      cachedLogoImage = img;
      resolve(img);
    };
    img.onerror = () => resolve(null);
    img.src = logoImg;
  });
}

function drawGuillocheRings(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  maxRadius: number,
  ringCount: number
) {
  ctx.save();
  ctx.strokeStyle = "rgba(11, 59, 130, 0.055)";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < ringCount; i++) {
    const r = maxRadius * ((i + 3) / (ringCount + 3));
    ctx.beginPath();
    for (let angle = 0; angle <= Math.PI * 2 + 0.05; angle += 0.05) {
      const wave = Math.sin(angle * 18 + i * 0.35) * 14;
      const x = cx + Math.cos(angle) * (r + wave);
      const y = cy + Math.sin(angle) * (r + wave);
      if (angle === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();
}

function drawQrMatrix(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  seedText: string
) {
  const cells = 21;
  const cellSize = size / cells;

  ctx.save();
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(x, y, size, size);
  ctx.fillStyle = "#111827";

  const drawFinder = (fx: number, fy: number) => {
    ctx.fillStyle = "#111827";
    ctx.fillRect(x + fx * cellSize, y + fy * cellSize, 7 * cellSize, 7 * cellSize);
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(
      x + (fx + 1) * cellSize,
      y + (fy + 1) * cellSize,
      5 * cellSize,
      5 * cellSize
    );
    ctx.fillStyle = "#111827";
    ctx.fillRect(
      x + (fx + 2) * cellSize,
      y + (fy + 2) * cellSize,
      3 * cellSize,
      3 * cellSize
    );
  };

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      const inTopLeft = row < 8 && col < 8;
      const inTopRight = row < 8 && col >= cells - 8;
      const inBottomLeft = row >= cells - 8 && col < 8;
      if (inTopLeft || inTopRight || inBottomLeft) continue;

      const bit =
        ((hash ^ (row * 31 + col * 17)) >>> ((row + col) % 16)) & 1;
      if (bit === 1) {
        ctx.fillRect(
          x + col * cellSize,
          y + row * cellSize,
          Math.ceil(cellSize),
          Math.ceil(cellSize)
        );
      }
    }
  }

  drawFinder(0, 0);
  drawFinder(cells - 7, 0);
  drawFinder(0, cells - 7);
  ctx.restore();
}

function drawCurvedSealText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  cy: number,
  radius: number,
  startAngle: number,
  font: string,
  color: string,
  bottom: boolean = false
) {
  ctx.save();
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  const characters = [...text];
  const characterWidths = characters.map((character) =>
    ctx.measureText(character).width
  );
  const spacing = 4;
  const totalWidth =
    characterWidths.reduce((total, width) => total + width, 0) +
    spacing * (characters.length - 1);
  const leftToRight = [...characters.keys()];

  for (const index of leftToRight) {
    const character = characters[index];
    const widthBefore =
      characterWidths
        .slice(0, index)
        .reduce((total, width) => total + width, 0) +
      spacing * index;
    const normalized =
      (widthBefore + characterWidths[index] / 2 - totalWidth / 2) / radius;
    const angle = bottom
      ? startAngle - normalized
      : startAngle + normalized;

    ctx.save();
    ctx.translate(
      cx + Math.cos(angle) * radius,
      cy + Math.sin(angle) * radius
    );
    ctx.rotate(bottom ? angle - Math.PI / 2 : angle + Math.PI / 2);
    ctx.fillText(character, 0, 0);
    ctx.restore();
  }

  ctx.restore();
}

export async function renderCertificateToCanvas(
  canvas: HTMLCanvasElement,
  cert: IssuedCertificate
): Promise<void> {
  const loadedLogo = await loadLogoImage();

  const width = 1600;
  const height = 1130;
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Clean White Paper Background
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  // Subtle guilloche linework matching reference certificate
  drawGuillocheRings(ctx, 180, 120, 420, 18);
  drawGuillocheRings(ctx, 1380, 560, 490, 26);

  // Top-left Official Crafterz Prime Tech Logo (crop padding & preserve natural aspect ratio)
  const logoLeft = 96;
  const logoTop = 82;
  if (loadedLogo && loadedLogo.naturalWidth > 0) {
    const sx = 54;
    const sy = 66;
    const sw = Math.min(loadedLogo.naturalWidth - sx, 935);
    const sh = Math.min(loadedLogo.naturalHeight - sy, 245);
    const targetHeight = 88;
    const targetWidth = Math.round(targetHeight * (sw / sh));
    ctx.drawImage(
      loadedLogo,
      sx,
      sy,
      sw,
      sh,
      logoLeft,
      logoTop,
      targetWidth,
      targetHeight
    );
  } else {
    ctx.textAlign = "left";
    ctx.fillStyle = "#0D47A1";
    ctx.font = "bold 40px 'Space Grotesk', sans-serif";
    ctx.fillText("Crafterz Prime Tech", logoLeft, logoTop + 56);
  }

  // Right Vertical Royal Blue Ribbon with Orange Chevron Tip
  const ribbonWidth = 152;
  const ribbonX = 1312;
  const ribbonBottom = 810;

  ctx.save();
  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.moveTo(ribbonX, ribbonBottom - 16);
  ctx.lineTo(ribbonX + ribbonWidth / 2, ribbonBottom + 30);
  ctx.lineTo(ribbonX + ribbonWidth, ribbonBottom - 16);
  ctx.lineTo(ribbonX + ribbonWidth, ribbonBottom + 4);
  ctx.lineTo(ribbonX + ribbonWidth / 2, ribbonBottom + 50);
  ctx.lineTo(ribbonX, ribbonBottom + 4);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#083B82";
  ctx.beginPath();
  ctx.moveTo(ribbonX, 0);
  ctx.lineTo(ribbonX + ribbonWidth, 0);
  ctx.lineTo(ribbonX + ribbonWidth, ribbonBottom - 16);
  ctx.lineTo(ribbonX + ribbonWidth / 2, ribbonBottom + 30);
  ctx.lineTo(ribbonX, ribbonBottom - 16);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Verified Certificate Circular Seal over Ribbon
  const sealX = ribbonX + ribbonWidth / 2;
  const sealY = 564;

  ctx.save();
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(sealX, sealY, 128, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#0B2948";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 114, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "#CBD5E1";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(sealX, sealY, 76, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#0F172A";
  ctx.font = "bold 17px 'Inter', sans-serif";
  drawCurvedSealText(
    ctx,
    "V E R I F I E D",
    sealX,
    sealY,
    94,
    -Math.PI / 2,
    "bold 17px 'Inter', sans-serif",
    "#0F172A"
  );
  drawCurvedSealText(
    ctx,
    "C E R T I F I C A T E",
    sealX,
    sealY,
    94,
    Math.PI / 2,
    "bold 17px 'Inter', sans-serif",
    "#0F172A",
    true
  );

  ctx.fillStyle = "#0D47A1";
  ctx.font = "bold 16px 'Inter', sans-serif";
  ctx.fillText("★", sealX - 94, sealY);
  ctx.fillText("★", sealX + 94, sealY);

  if (loadedLogo && loadedLogo.naturalWidth > 0) {
    // Draw only the gear emblem inside the seal at its natural aspect ratio
    const emblemX = 54;
    const emblemY = 66;
    const emblemW = Math.min(loadedLogo.naturalWidth - emblemX, 292);
    const emblemH = Math.min(loadedLogo.naturalHeight - emblemY, 245);
    const drawW = 92;
    const drawH = Math.round(drawW * (emblemH / emblemW));
    ctx.drawImage(
      loadedLogo,
      emblemX,
      emblemY,
      emblemW,
      emblemH,
      sealX - drawW / 2,
      sealY - drawH / 2,
      drawW,
      drawH
    );
  } else {
    ctx.fillStyle = "#0D47A1";
    ctx.font = "bold 40px 'Space Grotesk', sans-serif";
    ctx.fillText("CP", sealX, sealY);
  }
  ctx.restore();

  // Left-Aligned Certificate Body
  const leftMargin = 96;

  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#262626";
  ctx.font = "600 50px Georgia, 'Times New Roman', serif";
  ctx.fillText("CERTIFICATE OF COMPLETION", leftMargin, 344);

  ctx.fillStyle = "#374151";
  ctx.font = "400 28px 'Inter', sans-serif";
  ctx.fillText("Presented to", leftMargin, 444);

  ctx.fillStyle = "#1565C0";
  ctx.font = "500 62px Georgia, 'Times New Roman', serif";
  ctx.fillText(cert.studentName, leftMargin, 540);

  ctx.fillStyle = "#374151";
  ctx.font = "400 28px 'Inter', sans-serif";
  ctx.fillText("For successfully completing an online course", leftMargin, 640);

  ctx.fillStyle = "#1F2937";
  ctx.font = "bold 40px 'Inter', sans-serif";
  const words = cert.courseTitle.split(" ");
  let line = "";
  const lines: string[] = [];
  for (const word of words) {
    const testLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(testLine).width > 1060) {
      lines.push(line);
      line = word;
    } else {
      line = testLine;
    }
  }
  if (line) lines.push(line);

  lines.slice(0, 2).forEach((l, idx) => {
    ctx.fillText(l, leftMargin, 710 + idx * 50);
  });

  // Bottom 3-Column Row
  const sigY = 930;
  const formattedMonthYear = new Date(cert.issuedAt).toLocaleDateString(
    "en-US",
    {
      month: "long",
      year: "numeric",
    }
  );

  ctx.fillStyle = "#1F2937";
  ctx.font = "italic 38px Georgia, 'Times New Roman', serif";
  ctx.fillText(cert.instructor || "Harish A.", leftMargin + 12, sigY - 8);

  ctx.strokeStyle = "#4B5563";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(leftMargin, sigY + 14);
  ctx.lineTo(leftMargin + 280, sigY + 14);
  ctx.stroke();

  ctx.fillStyle = "#374151";
  ctx.font = "600 24px 'Inter', sans-serif";
  ctx.fillText(cert.instructor || "Harish A.", leftMargin, sigY + 56);

  ctx.fillStyle = "#6B7280";
  ctx.font = "400 20px 'Inter', sans-serif";
  ctx.fillText("Lead Instructor & Director", leftMargin, sigY + 94);

  ctx.textAlign = "center";
  ctx.fillStyle = "#6B7280";
  ctx.font = "400 22px 'Inter', sans-serif";
  ctx.fillText("Provided by", width / 2, sigY + 12);

  ctx.fillStyle = "#1F2937";
  ctx.font = "600 26px 'Inter', sans-serif";
  ctx.fillText("Crafterz Prime Tech Academy", width / 2, sigY + 54);

  ctx.fillStyle = "#6B7280";
  ctx.font = "400 20px 'Inter', sans-serif";
  ctx.fillText(
    `${formattedMonthYear} · ${cert.certificateId}`,
    width / 2,
    sigY + 94
  );

  // Bottom-Right: QR Verification Matrix
  drawQrMatrix(ctx, ribbonX + 18, sigY - 38, 128, cert.certificateId);

  // Bottom Edge Dual-Color Bar
  const barY = height - 14;
  ctx.fillStyle = "#083B82";
  ctx.beginPath();
  ctx.moveTo(0, barY);
  ctx.lineTo(1300, barY);
  ctx.lineTo(1318, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#F59E0B";
  ctx.beginPath();
  ctx.moveTo(1312, barY);
  ctx.lineTo(width, barY);
  ctx.lineTo(width, height);
  ctx.lineTo(1330, height);
  ctx.closePath();
  ctx.fill();
}
