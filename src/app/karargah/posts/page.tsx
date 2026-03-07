import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import Link from 'next/link';
import getMarkDownData from '@/utils/getMarkDownData';
import { IBlogPost } from '@/interface';
import PostList from '@/components/admin/PostList';

export default function PostsPage() {
    const posts = getMarkDownData<IBlogPost>('src/data/blogs', true, 'publishDate');

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Blog Yazıları</h2>
                    <p className="text-secondary/60 dark:text-accent/60 mt-1">
                        İçeriklerinizi yönetin ve yeni yazılar yayınlayın.
                    </p>
                </div>
                <Link href="/karargah/posts/new">
                    <Button className="font-semibold">
                        <Plus className="mr-2 h-4 w-4" /> Yeni Yazı
                    </Button>
                </Link>
            </div>

            <Card className="border-secondary/10 dark:border-stroke-7 shadow-sm">
                <CardHeader>
                    <CardTitle>Tüm Yazılar</CardTitle>
                    <CardDescription>
                        Sistemde kayıtlı olan tüm blog içeriklerinin listesi.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <PostList initialPosts={posts} />
                </CardContent>
            </Card>
        </div>
    );
}
