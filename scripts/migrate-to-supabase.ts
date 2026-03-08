import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

async function migrateBlogs() {
    const blogDir = path.join(process.cwd(), 'src/data/blogs');
    if (!fs.existsSync(blogDir)) return;

    const files = fs.readdirSync(blogDir).filter(f => f.endsWith('.md'));

    for (const file of files) {
        const slug = file.replace('.md', '');
        const content = fs.readFileSync(path.join(blogDir, file), 'utf8');
        const { data, content: body } = matter(content);

        const postData = {
            slug,
            title: data.title,
            meta_title: data.metaTitle || data.title,
            description: data.description,
            content: body,
            tag: data.tag,
            author: data.author,
            author_image: data.authorImage,
            publish_date: data.publishDate,
            thumbnail: data.thumbnail,
            read_time: data.readTime
        };

        const { error } = await supabase.from('posts').upsert(postData, { onConflict: 'slug' });
        if (error) {
            console.error(`Error migrating ${slug}:`, error.message);
        } else {
            console.log(`Migrated: ${slug}`);
        }
    }
}

migrateBlogs().then(() => console.log('Migration finished.'));
