import BlogContent from '@/components/blog-details/BlogContent';
import CaseStudyDetails from '@/components/case-study/CaseStudyDetails';
import CustomerContent from '@/components/customer-details/Content';
import ServiceContents from '@/components/service-details/Contents';
import { defaultMetadata } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { SITE_URL } from '../robots';
import { getPostBySlug } from '../karargah/posts/actions';

const toBaseUrl = (value: string) => value.replace(/\/+$/, '');

const toIsoDate = (value: unknown): string | undefined => {
    const raw = String(value ?? '').trim();
    if (!raw) {
        return undefined;
    }

    const parsed = Date.parse(raw);
    if (!Number.isNaN(parsed)) {
        return new Date(parsed).toISOString();
    }

    // Examples: "06 Mart 2026", "7 Mart 2026"
    const match = raw.match(/^(\d{1,2})\s+(.+?)\s+(\d{4})$/);
    if (!match) {
        return undefined;
    }

    const day = Number(match[1]);
    const monthRaw = match[2].toLocaleLowerCase('tr-TR');
    const year = Number(match[3]);

    const months: Record<string, number> = {
        ocak: 0,
        şubat: 1,
        subat: 1,
        mart: 2,
        nisan: 3,
        mayıs: 4,
        mayis: 4,
        haziran: 5,
        temmuz: 6,
        ağustos: 7,
        agustos: 7,
        eylül: 8,
        eylul: 8,
        ekim: 9,
        kasım: 10,
        kasim: 10,
        aralık: 11,
        aralik: 11,
    };

    const monthIndex = months[monthRaw];
    if (!Number.isFinite(day) || !Number.isFinite(year) || monthIndex === undefined) {
        return undefined;
    }
    return new Date(Date.UTC(year, monthIndex, day)).toISOString();
};

const buildJsonLd = (type: 'BlogPosting' | 'Service' | 'CreativeWork' | 'Organization', url: string, data: Record<string, unknown>) => {
    const baseUrl = toBaseUrl(SITE_URL);
    const organizationId = `${baseUrl}#organization`;
    const websiteId = `${baseUrl}#website`;

    return {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'Organization',
                '@id': organizationId,
                name: 'TanıtımX',
                url: baseUrl,
                logo: {
                    '@type': 'ImageObject',
                    url: `${baseUrl}/images/logo-header.png`,
                },
            },
            {
                '@type': 'WebSite',
                '@id': websiteId,
                url: baseUrl,
                name: 'TanıtımX',
                inLanguage: 'tr-TR',
                publisher: { '@id': organizationId },
            },
            {
                '@type': type,
                url,
                mainEntityOfPage: url,
                isPartOf: { '@id': websiteId },
                publisher: { '@id': organizationId },
                inLanguage: 'tr-TR',
                ...data,
            },
        ],
    };
};

export async function generateStaticParams() {
    const blogs = getMarkDownData('src/data/blogs');
    const services = getMarkDownData('src/data/services');
    const caseStudies = getMarkDownData('src/data/case-study');
    const customers = getMarkDownData('src/data/customer');

    // Combine all slugs to pre-render
    const allSlugs = [
        ...blogs.map(item => item.slug),
        ...services.map(item => item.slug),
        ...caseStudies.map(item => item.slug),
        ...customers.map(item => item.slug),
    ];

    // Remove duplicates just in case there are overlapping slugs
    const uniqueSlugs = Array.from(new Set(allSlugs));

    return uniqueSlugs.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const slug = (await params).slug;

    // Prefer markdown-provided metadata (especially for Karargah-created blog posts)
    const blog = getMarkDownContent('src/data/blogs/', slug);
    if (blog.data?.title) {
        const rawMetaTitle = (blog.data as any).metaTitle as string | undefined;
        const baseTitle = rawMetaTitle && rawMetaTitle.trim() ? rawMetaTitle.trim() : (blog.data.title as string);
        const title = /tanıtımx/i.test(baseTitle) ? baseTitle : baseTitle + ' | TanıtımX';
        const description = (blog.data.description as string) || ('TanıtımX ' + slug.replace(/-/g, ' ') + ' detayları.');

        return {
            ...defaultMetadata,
            title,
            description,
        };
    }

    return {
        ...defaultMetadata,
        title: slug.replace(/-/g, ' ') + ' - TanıtımX',
        description: 'TanıtımX ' + slug.replace(/-/g, ' ') + ' detayları.',
    };
}

const Page = async ({ params }: { params: Promise<{ slug: string }> }) => {
    const slug = (await params).slug;
    const baseUrl = toBaseUrl(SITE_URL);
    const pageUrl = `${baseUrl}/${slug}`;

    // Try to find the content in the order of priority
    // Service
    let content = getMarkDownContent('src/data/services/', slug);
    if (content.data?.title) {
        const jsonLd = buildJsonLd('Service', pageUrl, {
            name: String((content.data as any).title ?? ''),
            description: String((content.data as any).description ?? ''),
            image: (content.data as any).thumbnail ? `${baseUrl}${String((content.data as any).thumbnail)}` : undefined,
            provider: { '@type': 'Organization', '@id': `${baseUrl}#organization` },
        });
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <ServiceContents slug={slug} />
                {/* CTA removed as requested */}
            </main>
        );
    }

    // Blog (Check Supabase first for real-time updates)
    const dbPost = await getPostBySlug(slug);
    if (dbPost) {
        const published = toIsoDate(dbPost.publish_date);
        const modified = toIsoDate(dbPost.lastModified ?? dbPost.updated_at);
        const jsonLd = buildJsonLd('BlogPosting', pageUrl, {
            headline: String(dbPost.title ?? ''),
            description: String(dbPost.description ?? ''),
            datePublished: published,
            dateModified: modified ?? published,
            author: dbPost.author
                ? {
                    '@type': 'Person',
                    name: String(dbPost.author),
                }
                : undefined,
            image: dbPost.thumbnail ? `${baseUrl}${String(dbPost.thumbnail)}` : undefined,
        });

        // Adapt dbPost to what BlogContent expects (it expects a gray-matter like object)
        const adaptedBlog = {
            data: {
                title: dbPost.title,
                description: dbPost.description,
                author: dbPost.author,
                authorImage: dbPost.author_image,
                publishDate: dbPost.publish_date,
                thumbnail: dbPost.thumbnail,
                readTime: dbPost.read_time,
                tag: dbPost.tag,
                metaTitle: dbPost.meta_title
            },
            content: dbPost.content
        };

        return (
            <main className="bg-background-3 dark:bg-background-7">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <BlogContent blog={adaptedBlog as any} />
            </main>
        );
    }

    // Fallback to Blog file (for legacy or build-time consistency)
    content = getMarkDownContent('src/data/blogs/', slug);
    if (content.data?.title) {
        const published = toIsoDate((content.data as any).publishDate);
        const modified = toIsoDate((content.data as any).lastModified ?? (content.data as any).updatedAt);
        const jsonLd = buildJsonLd('BlogPosting', pageUrl, {
            headline: String((content.data as any).title ?? ''),
            description: String((content.data as any).description ?? ''),
            datePublished: published,
            dateModified: modified ?? published,
            author: (content.data as any).author
                ? {
                    '@type': 'Person',
                    name: String((content.data as any).author),
                }
                : undefined,
            image: (content.data as any).thumbnail ? `${baseUrl}${String((content.data as any).thumbnail)}` : undefined,
        });
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <BlogContent blog={content} />
            </main>
        );
    }

    // Case Study
    content = getMarkDownContent('src/data/case-study/', slug);
    if (content.data?.title) {
        const jsonLd = buildJsonLd('CreativeWork', pageUrl, {
            name: String((content.data as any).title ?? ''),
            description: String((content.data as any).description ?? ''),
        });
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <CaseStudyDetails slug={slug} />
                {/* CTA removed as requested */}
            </main>
        );
    }

    // Customer Reference
    content = getMarkDownContent('src/data/customer/', slug);
    if ((content.data as any)?.name || (content.data as any)?.title) {
        const jsonLd = buildJsonLd('Organization', pageUrl, {
            name: String((content.data as any).name ?? (content.data as any).title ?? ''),
            description: String((content.data as any).description ?? ''),
        });
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
                <CustomerContent slug={slug} />
            </main>
        );
    }

    // If we reach here, no matching markdown file was found in the data directories
    notFound();
};

export default Page;
