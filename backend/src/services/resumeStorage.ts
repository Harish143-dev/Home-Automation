import { randomUUID } from 'node:crypto';
import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { AppError } from '../middleware/errorHandler';

const privateDirectory = path.resolve(process.env.RESUME_STORAGE_DIR || path.join(__dirname, '../../private-resumes'));
const legacyDirectory = path.resolve(__dirname, '../../uploads');
const storagePrefix = 'private-resume:';

export async function saveResume(file: Express.Multer.File): Promise<string> {
  const extension = path.extname(file.originalname).toLowerCase();
  const buffer = file.buffer;
  const pdf = extension === '.pdf' && buffer.subarray(0, 5).toString() === '%PDF-';
  const word = extension === '.doc'
    && buffer.subarray(0, 8).toString('hex') === 'd0cf11e0a1b11ae1'
    && buffer.includes(Buffer.from('WordDocument', 'utf16le'));
  const wordXml = extension === '.docx'
    && buffer.subarray(0, 4).toString('hex') === '504b0304'
    && buffer.includes('[Content_Types].xml')
    && buffer.includes('word/document.xml');
  if (!pdf && !word && !wordXml) throw new AppError('Choose a valid PDF, DOC or DOCX file.', 400);

  const fileName = `${randomUUID()}${extension}`;
  await mkdir(privateDirectory, { recursive: true, mode: 0o700 });
  await writeFile(path.join(privateDirectory, fileName), buffer, { flag: 'wx', mode: 0o600 });
  return storagePrefix + fileName;
}

export function getStoredResume(reference: string | null) {
  if (!reference) return null;
  const privateName = reference.slice(storagePrefix.length);
  if (reference.startsWith(storagePrefix) && /^[a-f0-9-]+\.(pdf|docx?)$/.test(privateName)) {
    return path.join(privateDirectory, privateName);
  }
  const legacyName = reference.slice('/uploads/'.length);
  if (reference.startsWith('/uploads/') && /^resume-[\w-]+\.(pdf|docx?)$/i.test(legacyName)) {
    return path.join(legacyDirectory, legacyName);
  }
  return null;
}

export async function removeResume(reference: string) {
  const file = getStoredResume(reference);
  if (file) await rm(file, { force: true });
}
