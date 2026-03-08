import { IBlogPost } from '@/interface';
import RevealAnimation from '../animation/RevealAnimation';
import BlogPaginationWrapper from './BlogPaginationWrapper';
import { getPosts } from '@/app/karargah/posts/actions';

const BlogShowcase = async () => {
  const dbPosts = await getPosts();

  // Adapt database posts to what the frontend expects
  const blogs = dbPosts.map(post => ({
    ...post,
    authorImage: post.author_image,
    publishDate: post.publish_date,
    readTime: post.read_time,
    metaTitle: post.meta_title
  })) as (IBlogPost & { [key: string]: unknown })[];

  return (
    <section className="relative py-14 md:py-16 lg:py-[88px] xl:py-[100px] overflow-hidden">
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-10 left-1/4 w-[500px] h-[500px] bg-primary-500/8 dark:bg-primary-500/12 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-1/4 w-[400px] h-[400px] bg-cyan-500/8 dark:bg-cyan-500/12 rounded-full blur-[100px]" />
      </div>

      <div className="main-container relative z-10">
        {/* Header Glass Card */}
        <RevealAnimation delay={0.1}>
          <div className="mb-10 md:mb-[70px] rounded-[28px] bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/70 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)] p-8 md:p-12 text-center">
            <h2>
              Ansiklopedi <span className="text-primary-500 inline-block">&amp; Dijital Sözlük</span>
            </h2>
            <RevealAnimation delay={0.2}>
              <p className="mx-auto max-w-[738px] mt-3">
                Dijital pazarlama, SEO, web tasarım ve yazılım dünyasına dair aradığınız tüm kavramlar ve terimler burada. Sözlük formatında içeriklerimizle bilgi birikiminizi güçlendirin.
              </p>
            </RevealAnimation>
          </div>
        </RevealAnimation>

        {/* Blog grid with pagination and category filter */}
        <BlogPaginationWrapper blogs={blogs} />
      </div>
    </section>
  );
};

BlogShowcase.displayName = 'BlogShowcase';
export default BlogShowcase;
