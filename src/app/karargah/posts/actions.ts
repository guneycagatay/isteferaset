'use server';

import fs from 'fs';
import path from 'path';
import { revalidatePath } from 'next/cache';
import matter from 'gray-matter';

export async function getPostBySlug(slug: string): Promise<any> {
    try {
        const filePath = path.join(process.cwd(), 'src/data/blogs', `${slug}.md`);
        if (!fs.existsSync(filePath)) return null;

        const fileContent = fs.readFileSync(filePath, 'utf8');
        const { data, content } = matter(fileContent);

        return {
            ...data,
            slug,
            content
        };
    } catch (error) {
        console.error('Get post error:', error);
        return null;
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

        const fileName = `${slug}.md`;
        const filePath = path.join(process.cwd(), 'src/data/blogs', fileName);

        // Handle slug change: delete old file if slug changed
        if (oldSlug && oldSlug !== slug) {
            const oldPath = path.join(process.cwd(), 'src/data/blogs', `${oldSlug}.md`);
            if (fs.existsSync(oldPath)) {
                fs.unlinkSync(oldPath);
            }
        }

        // Ensure directory exists (though it should)
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        const data = {
            tag,
            author,
            authorImage: authorImage || '/images/ns-avatar-9.png',
            publishDate,
            title,
            metaTitle: (metaTitle || '').trim(),
            description,
            thumbnail: thumbnail || '/images/ns-img-435.png',
            readTime: readTime || '5 dk okuma',
        };

        // Use gray-matter to generate valid YAML frontmatter (avoids quote/escape issues)
        const markdown = matter.stringify(content || '', data);
        fs.writeFileSync(filePath, markdown, 'utf8');

        revalidatePath('/blog');
        revalidatePath('/karargah/posts');

        return { success: true };
    } catch (error) {
        console.error('Save post error:', error);
        return { success: false, error: 'Dosya kaydedilirken bir hata oluştu.' };
    }
}

export async function deletePost(slug: string) {
    try {
        const filePath = path.join(process.cwd(), 'src/data/blogs', `${slug}.md`);

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
            revalidatePath('/blog');
            revalidatePath('/karargah/posts');
            return { success: true };
        }

        return { success: false, error: 'Dosya bulunamadı.' };
    } catch (error) {
        console.error('Delete post error:', error);
        return { success: false, error: 'Dosya silinirken bir hata oluştu.' };
    }
}
