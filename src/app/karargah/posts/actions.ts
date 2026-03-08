'use server';

// Database functions removed as part of Supabase integration removal.
// All blog and service data is now managed via local markdown files.

export async function getPostBySlug(slug: string): Promise<any> {
    return null;
}

export async function getPosts(): Promise<any[]> {
    return [];
}

export async function savePost(formData: any, oldSlug?: string) {
    return { success: false, error: 'Veritabanı kaldırıldı. Lütfen dosyaları manuel düzenleyin.' };
}

export async function deletePost(slug: string) {
    return { success: false, error: 'Veritabanı kaldırıldı. Lütfen dosyaları manuel silin.' };
}
