'use client';

import { slugifyTr } from '@/utils/slugifyTr';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import dynamic from 'next/dynamic';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from '@/components/ui/select';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { savePost, getPostBySlug } from '../../actions';

const ReactQuill = dynamic(
    () => import('@/components/admin/QuillEditor'),
    { ssr: false, loading: () => <div className="h-[400px] w-full flex items-center justify-center border border-secondary/10 dark:border-stroke-7 rounded-md"><span className="text-secondary/50">Editör Yükleniyor...</span></div> }
);

const quillModules = {
    toolbar: [
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike'],
        [{ list: 'ordered' }, { list: 'bullet' }],
        ['blockquote', 'code-block'],
        [{ color: [] }, { background: [] }],
        ['link', 'image', 'video'],
        ['clean']
    ]
};

const categories = [
    { label: 'Nedir?', value: 'nedir' },
    { label: 'Dijital Pazarlama', value: 'dijital-pazarlama' },
    { label: 'SEO Rehberi', value: 'seo' },
    { label: 'Web Tasarım', value: 'web-tasarim' },
    { label: 'Yapay Zeka', value: 'yapay-zeka' },
    { label: 'İşletme', value: 'isletme' }
];

export default function EditPostPage() {
    const router = useRouter();
    const params = useParams();
    const slug = params.slug as string;

    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        metaTitle: '',
        slug: '',
        description: '',
        content: '',
        tag: '',
        author: '',
        publishDate: '',
        thumbnail: '',
        readTime: '',
        authorImage: ''
    });

    useEffect(() => {
        async function loadPost() {
            const post = await getPostBySlug(slug);
            if (post) {
                setFormData({
                    title: (post.title as string) || '',
                    metaTitle: (post.metaTitle as string) || '',
                    slug: (post.slug as string) || '',
                    description: (post.description as string) || '',
                    content: (post.content as string) || '',
                    tag: (post.tag as string) || '',
                    author: (post.author as string) || '',
                    publishDate: (post.publishDate as string) || '',
                    thumbnail: (post.thumbnail as string) || '',
                    readTime: (post.readTime as string) || '',
                    authorImage: (post.authorImage as string) || ''
                });
            }
            setIsLoading(false);
        }
        loadPost();
    }, [slug]);

    const handleSlugify = (title: string) => slugifyTr(title);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        const result = await savePost(formData, slug);

        if (result.success) {
            router.push('/karargah/posts');
        } else {
            alert(result.error);
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className="flex h-[400px] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
            </div>
        );
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/karargah/posts">
                    <Button type="button" variant="outline" size="icon" className="rounded-full">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Yazıyı Düzenle</h2>
                    <p className="text-secondary/60 dark:text-accent/60">
                        "{formData.title}" içeriğini güncelleyin.
                    </p>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="lg:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>İçerik</CardTitle>
                            <CardDescription>Yazı başlığı ve ana metni.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Yazı Başlığı</Label>
                                <Input
                                    id="title"
                                    required
                                    value={formData.title}
                                    onChange={(e) => {
                                        const title = e.target.value;
                                        setFormData((prev) => ({
                                            ...prev,
                                            title,
                                            slug: handleSlugify(title),
                                            metaTitle: prev.metaTitle?.trim() ? prev.metaTitle : title,
                                        }));
                                    }}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="description">Kısa Açıklama (Özet)</Label>
                                <textarea
                                    id="description"
                                    required
                                    className="flex min-h-[100px] w-full rounded-md border border-secondary/10 dark:border-stroke-7 bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary-500 disabled:cursor-not-allowed disabled:opacity-50"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2 quill-container">
                                <Label htmlFor="content">Yazı İçeriği</Label>
                                <ReactQuill
                                    theme="snow"
                                    modules={quillModules}
                                    value={formData.content}
                                    onChange={(value: string) => setFormData({ ...formData, content: value })}
                                    className="h-[350px] mb-12 dark:text-white"
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Yayın Ayarları</CardTitle>
                            <CardDescription>Kategori ve meta ayarları.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label>Kategori</Label>
                                <Select
                                    onValueChange={(value) => setFormData({ ...formData, tag: value })}
                                    value={formData.tag}
                                >
                                    <SelectTrigger>
                                        <SelectValue placeholder="Kategori seçin" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {categories.map((cat) => (
                                            <SelectItem key={cat.value} value={cat.value}>
                                                {cat.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="slug">Slug (URL)</Label>
                                <Input
                                    id="slug"
                                    required
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="metaTitle">Meta Title (SEO Başlığı)</Label>
                                <Input
                                    id="metaTitle"
                                    placeholder="Örn: Yaprak Site Nedir? | TanıtımX"
                                    value={formData.metaTitle}
                                    onChange={(e) => setFormData({ ...formData, metaTitle: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="author">Yazar</Label>
                                <Input
                                    id="author"
                                    required
                                    value={formData.author}
                                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="publishDate">Yayın Tarihi</Label>
                                <Input
                                    id="publishDate"
                                    required
                                    value={formData.publishDate}
                                    onChange={(e) => setFormData({ ...formData, publishDate: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="readTime">Okuma Süresi</Label>
                                <Input
                                    id="readTime"
                                    value={formData.readTime}
                                    onChange={(e) => setFormData({ ...formData, readTime: e.target.value })}
                                />
                            </div>
                            <Button type="submit" className="w-full font-bold" disabled={isSaving}>
                                {isSaving ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Güncelleniyor...
                                    </>
                                ) : (
                                    <>
                                        <Save className="mr-2 h-4 w-4" /> Değişiklikleri Kaydet
                                    </>
                                )}
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader>
                            <CardTitle>Görsel</CardTitle>
                            <CardDescription>Öne çıkan görsel yolu.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="thumbnail">Görsel URL (Thumbnail)</Label>
                                <Input
                                    id="thumbnail"
                                    placeholder="/images/ns-img-435.png"
                                    value={formData.thumbnail}
                                    onChange={(e) => setFormData({ ...formData, thumbnail: e.target.value })}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </form>
    );
}
