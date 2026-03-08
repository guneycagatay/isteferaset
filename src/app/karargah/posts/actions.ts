'use server';

import { revalidatePath } from 'next/cache';
import { supabase, supabaseAdmin } from '@/utils/supabase';

export async function getPostBySlug(slug: string): Promise<any> {
    try {
        if (!supabase) return null;
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .eq('slug', slug)
            .single();

        if (error || !data) return null;

        return {
            ...data,
            // Map database fields back to frontend expected names if necessary
            author_image: data.author_image,
            publish_date: data.publish_date,
            meta_title: data.meta_title,
            read_time: data.read_time
        };
    } catch (error) {
        console.error('Get post error:', error);
        return null;
    }
}

export async function getPosts(): Promise<any[]> {
    try {
        if (!supabase) return [];
        const { data, error } = await supabase
            .from('posts')
            .select('*')
            .order('publish_date', { ascending: false });

        if (error) throw error;
        return data || [];
    } catch (error) {
        console.error('Get posts error:', error);
        return [];
    }
}

export async function savePost(formData: {
    title: string;
    metaTitle?: string;
    slug: string;
    description: string;
    content: string;
    tag: string;
    author: string;
    publishDate: string;
    thumbnail: string;
    readTime: string;
    authorImage: string;
}, oldSlug?: string) {
    try {
        const {
            title,
            metaTitle,
            slug,
            description,
            content,
            tag,
            author,
            publishDate,
            thumbnail,
            readTime,
            authorImage
        } = formData;

        const postData = {
            tag,
            author,
            author_image: authorImage || '/images/ns-avatar-9.png',
            publish_date: publishDate,
            title,
            meta_title: (metaTitle || '').trim(),
            description,
            content,
            thumbnail: thumbnail || '/images/ns-img-435.png',
            read_time: readTime || '5 dk okuma',
            slug
        };

        let result;
        if (!supabaseAdmin) return { success: false, error: 'Database connection not ready.' };
        if (oldSlug) {
            // Update
            result = await supabaseAdmin
                .from('posts')
                .update(postData)
                .eq('slug', oldSlug);
        } else {
            // New Post
            result = await supabaseAdmin
                .from('posts')
                .insert([postData]);
        }

        if (result.error) throw result.error;

        revalidatePath('/blog');
        revalidatePath('/karargah/posts');

        return { success: true };
    } catch (error) {
        console.error('Save post error:', error);
        return { success: false, error: 'Veritabanına kaydedilirken bir hata oluştu.' };
    }
}

export async function deletePost(slug: string) {
    try {
        const { error } = await supabaseAdmin
            .from('posts')
            .delete()
            .eq('slug', slug);

        if (error) throw error;

        revalidatePath('/blog');
        revalidatePath('/karargah/posts');
        return { success: true };
    } catch (error) {
        console.error('Delete post error:', error);
        return { success: false, error: 'Verinin silinmesi sırasında bir hata oluştu.' };
    }
}
