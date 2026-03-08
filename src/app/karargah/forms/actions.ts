'use server';

import fs from 'fs';
import path from 'path';
import { sendEmailNotification } from '@/utils/mailer';

export interface FormSubmission {
    id: string;
    sourcePage: string;
    name: string;
    phone: string;
    details: string;
    date: string;
    [key: string]: any; // For other specific fields like adsType
}

const dbPath = path.join(process.cwd(), 'src/data/submissions.json');

// Helper to initialize or read the file
function getSubmissions(): FormSubmission[] {
    try {
        if (!fs.existsSync(dbPath)) {
            // Ensure directory exists
            const dir = path.dirname(dbPath);
            if (!fs.existsSync(dir)) {
                fs.mkdirSync(dir, { recursive: true });
            }
            fs.writeFileSync(dbPath, JSON.stringify([]), 'utf-8');
            return [];
        }
        const data = fs.readFileSync(dbPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading submissions:', error);
        return [];
    }
}

export async function saveFormSubmission(data: Partial<FormSubmission>) {
    try {
        const submissions = getSubmissions();
        const newSubmission: FormSubmission = {
            id: Date.now().toString() + Math.random().toString(36).substring(7),
            sourcePage: data.sourcePage || 'Bilinmeyen Sayfa',
            name: data.name || '-',
            phone: data.phone || '-',
            details: data.details || '-',
            date: new Date().toISOString(),
            ...data
        };

        submissions.push(newSubmission);

        // Sort by newest first
        submissions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

        fs.writeFileSync(dbPath, JSON.stringify(submissions, null, 2), 'utf-8');

        // Send email notification (async, don't wait for response to return success fast)
        // However, we are in a 'use server' action, so we should await it if we want it to finish before the response
        try {
            await sendEmailNotification({
                sourcePage: newSubmission.sourcePage,
                name: newSubmission.name,
                phone: newSubmission.phone,
                details: newSubmission.details,
                website: newSubmission.website,
                date: newSubmission.date
            });
        } catch (mailError) {
            console.error('Failed to send email:', mailError);
        }

        return { success: true };
    } catch (error) {
        console.error('Error saving submission:', error);
        return { success: false, error: 'Kayıt sırasında bir hata oluştu.' };
    }
}

export async function getFormSubmissions() {
    return getSubmissions();
}
