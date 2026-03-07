'use client';

import { useState } from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Edit2, Trash2, Loader2, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import { IBlogPost } from '@/interface';
import { deletePost } from '@/app/karargah/posts/actions';

interface PostListProps {
    initialPosts: IBlogPost[];
}

export default function PostList({ initialPosts }: PostListProps) {
    const [posts, setPosts] = useState(initialPosts);
    const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

    const handleDelete = async (slug: string, title: string) => {
        if (!confirm(`"${title}" yazısını silmek istediğinize emin misiniz?`)) return;

        setDeletingSlug(slug);
        const result = await deletePost(slug);

        if (result.success) {
            setPosts(posts.filter(p => p.slug !== slug));
        } else {
            alert(result.error);
        }
        setDeletingSlug(null);
    };

    return (
        <Table>
            <TableHeader className="bg-secondary/[0.02] dark:bg-background-7">
                <TableRow>
                    <TableHead className="w-[400px]">Başlık</TableHead>
                    <TableHead>Kategori</TableHead>
                    <TableHead>Yayın Tarihi</TableHead>
                    <TableHead>Okuma Süresi</TableHead>
                    <TableHead className="text-right">İşlemler</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {posts.map((post) => (
                    <TableRow key={post.slug} className="hover:bg-secondary/[0.01] dark:hover:bg-background-7/50">
                        <TableCell className="font-medium">
                            <div className="flex items-center gap-2">
                                {post.title}
                                <Link
                                    href={`/${post.slug}`}
                                    target="_blank"
                                    className="text-secondary/40 hover:text-primary-500 transition-colors"
                                >
                                    <ExternalLink className="h-3 w-3" />
                                </Link>
                            </div>
                        </TableCell>
                        <TableCell>
                            <span className="inline-flex items-center rounded-full bg-primary-500/10 px-2.5 py-0.5 text-xs font-medium text-primary-500 capitalize">
                                {post.tag}
                            </span>
                        </TableCell>
                        <TableCell className="text-secondary/60 dark:text-accent/60">{post.publishDate}</TableCell>
                        <TableCell className="text-secondary/60 dark:text-accent/60">{post.readTime}</TableCell>
                        <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                                <Link href={`/karargah/posts/edit/${post.slug}`}>
                                    <Button variant="outline" size="icon" className="h-8 w-8">
                                        <Edit2 className="h-3.5 w-3.5" />
                                    </Button>
                                </Link>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-500/5 transition-colors"
                                    onClick={() => handleDelete(post.slug, post.title)}
                                    disabled={deletingSlug === post.slug}
                                >
                                    {deletingSlug === post.slug ? (
                                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                    ) : (
                                        <Trash2 className="h-3.5 w-3.5" />
                                    )}
                                </Button>
                            </div>
                        </TableCell>
                    </TableRow>
                ))}
                {posts.length === 0 && (
                    <TableRow>
                        <TableCell colSpan={5} className="text-center py-10 text-secondary/40 italic">
                            Henüz hiç yazı yok.
                        </TableCell>
                    </TableRow>
                )}
            </TableBody>
        </Table>
    );
}
