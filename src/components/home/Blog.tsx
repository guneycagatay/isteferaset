import { IBlogPost } from '@/interface';
import getMarkDownData from '@/utils/getMarkDownData';
import RevealAnimation from '../animation/RevealAnimation';
import BlogCard from '../shared/card/BlogCard';
import LinkButton from '../ui/button/LinkButton';

const blogs: IBlogPost[] = getMarkDownData<IBlogPost & { [key: string]: unknown }>('src/data/blogs')
  .sort((a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime())
  .slice(0, 3);

const Blog = () => {
  return (
    <section
      className="bg-background-2 dark:bg-background-5 pt-20 pb-28 md:pt-32 md:pb-32 lg:pt-[128px] lg:pb-[128px] xl:pt-[100px] xl:pb-[100px]"
      aria-label="Blog posts and insights">
      <div className="main-container">
        <div className="mb-[70px] text-center">
          <RevealAnimation delay={0.1}>
            <span className="badge badge-cyan mb-5">Blog</span>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <h2 className="mb-3">Uzmanlardan Gerçek Bilgiler.</h2>
          </RevealAnimation>
          <RevealAnimation delay={0.3}>
            <p className="mx-auto max-w-[738px]">
              Sektördeki trendleri, güncellemeleri ve büyüme stratejilerini uzman ekibimizin kaleminden takip edin.
            </p>
          </RevealAnimation>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-10 xl:grid-cols-3">
          {blogs.map((blog, index) => (
            <RevealAnimation delay={0.6 + index * 0.1} key={blog.slug}>
              <BlogCard
                blog={blog}
                className="h-full"
              />
            </RevealAnimation>
          ))}
        </div>

        <div className="mt-7 flex justify-center md:mt-14">
          <RevealAnimation delay={0.7}>
            <LinkButton
              href="/blog"
              className="btn btn-secondary hover:btn-white dark:hover:btn-accent dark:btn-transparent btn-md"
              aria-label="Blogu keşfedin">
              Blogu Keşfedin
            </LinkButton>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default Blog;
