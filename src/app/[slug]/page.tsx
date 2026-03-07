import BlogContent from '@/components/blog-details/BlogContent';
import CaseStudyDetails from '@/components/case-study/CaseStudyDetails';
import CustomerContent from '@/components/customer-details/Content';
import ServiceContents from '@/components/service-details/Contents';
import { defaultMetadata } from '@/utils/generateMetaData';
import getMarkDownContent from '@/utils/getMarkDownContent';
import getMarkDownData from '@/utils/getMarkDownData';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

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

    // Try to find the content in the order of priority
    // Service
    let content = getMarkDownContent('src/data/services/', slug);
    if (content.data?.title) {
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <ServiceContents slug={slug} />
                {/* CTA removed as requested */}
            </main>
        );
    }

    // Blog
    content = getMarkDownContent('src/data/blogs/', slug);
    if (content.data?.title) {
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <BlogContent blog={content} />
                {/* CTA removed as requested */}
            </main>
        );
    }

    // Case Study
    content = getMarkDownContent('src/data/case-study/', slug);
    if (content.data?.title) {
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <CaseStudyDetails slug={slug} />
                {/* CTA removed as requested */}
            </main>
        );
    }

    // Customer Reference
    content = getMarkDownContent('src/data/customer/', slug);
    if (content.data?.name) {
        return (
            <main className="bg-background-3 dark:bg-background-7">
                <CustomerContent slug={slug} />
            </main>
        );
    }

    // If we reach here, no matching markdown file was found in the data directories
    notFound();
};

export default Page;
