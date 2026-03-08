'use server';

// Settings management removed as database integration was deleted.

export async function getSettings(key: string): Promise<any> {
    return null;
}

export async function saveSettings(key: string, value: any) {
    return { success: false, error: 'Veritabanı kaldırıldı.' };
}
