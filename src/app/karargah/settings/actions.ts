'use server';

import { revalidatePath } from 'next/cache';
import { supabase, supabaseAdmin } from '@/utils/supabase';

export async function getSettings(key: string): Promise<any> {
    try {
        if (!supabase) return null;
        const { data, error } = await supabase
            .from('settings')
            .select('value')
            .eq('key', key)
            .single();

        if (error || !data) return null;
        return data.value;
    } catch (error) {
        console.error('Get settings error:', error);
        return null;
    }
}

export async function saveSettings(key: string, value: any) {
    try {
        if (!supabaseAdmin) return { success: false, error: 'Database connection not ready.' };
        const { error } = await supabaseAdmin
            .from('settings')
            .upsert({ key, value, updated_at: new Date().toISOString() });

        if (error) throw error;

        revalidatePath('/');
        return { success: true };
    } catch (error) {
        console.error('Save settings error:', error);
        return { success: false, error: 'Ayarlar kaydedilirken bir hata oluştu.' };
    }
}
