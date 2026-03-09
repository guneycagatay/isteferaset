'use server';

import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import path from 'path';

const BLOGS_DIR = path.join(process.cwd(), 'src/data/blogs');

export async function getPostBySlug(slug: string): Promise<any> {
    const result = getMarkDownContent(BLOGS_DIR + '/', slug);
    if (result.isEmpty) return null;
    return {
        ...result.data,
        slug,
        content: result.content,
    };
}

export async function getPosts(): Promise<any[]> {
    return getMarkDownData(BLOGS_DIR, true, 'publishDate');
}

export async function savePost(formData: any, oldSlug?: string) {
    return { success: false, error: 'Veritabanı kaldırıldı. Lütfen dosyaları manuel düzenleyin.' };
}

export async function deletePost(slug: string) {
    return { success: false, error: 'Veritabanı kaldırıldı. Lütfen dosyaları manuel silin.' };
}

