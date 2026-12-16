import { Request, Response, NextFunction } from 'express';
import prisma from '../config/prisma';
import { sendCareerEmail } from '../services/emailService';
import { careerApplicationSchema } from '../schemas';
import { getStoredResume, removeResume, saveResume } from '../services/resumeStorage';
import path from 'node:path';

export const createCareerApplication = async (req: Request, res: Response, next: NextFunction) => {
  let storedResume: string | undefined;
  try {
    const parsed = careerApplicationSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({ success: false, error: parsed.error.issues[0]?.message || 'Check the application details.' });
    }

    const { name, email, phone, experience, position, message } = parsed.data;
    
    if (req.file) storedResume = await saveResume(req.file);
    const resumeUrl = storedResume || parsed.data.resumeUrl || null;

    const application = await prisma.careerApplication.create({
      data: {
        name,
        email,
        phone: phone || null,
        experience,
        position,
        message: message || null,
        resumeUrl,
      },
    });

    storedResume = undefined;
    sendCareerEmail({ name, email, phone, experience, position, message, resumeUrl: req.file ? 'Available in the admin dashboard' : resumeUrl }).catch((err) => {
      console.error('[EmailService] Async career application notification failed:', err);
    });

    res.status(201).json({ success: true, data: { id: application.id } });
  } catch (error) {
    if (storedResume) await removeResume(storedResume).catch(console.error);
    next(error);
  }
};

export const downloadResume = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const application = await prisma.careerApplication.findUnique({
      where: { id: Number(req.params.id) },
      select: { resumeUrl: true },
    });
    const file = getStoredResume(application?.resumeUrl ?? null);
    if (!file) return res.status(404).json({ success: false, error: 'Résumé not found.' });

    res.set('Cache-Control', 'private, no-store');
    res.download(file, `resume${path.extname(file)}`, (error) => {
      if (error) next(error);
    });
  } catch (error) {
    next(error);
  }
};

export const getCareerApplications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const applications = await prisma.careerApplication.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json({ success: true, data: applications });
  } catch (error) {
    next(error);
  }
};

export const deleteCareerApplication = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const id = parseInt(req.params.id as string, 10);
    const application = await prisma.careerApplication.delete({
      where: { id },
    });
    if (application.resumeUrl) await removeResume(application.resumeUrl).catch(console.error);
    res.status(200).json({ success: true, message: 'Application deleted successfully' });
  } catch (error) {
    next(error);
  }
};
