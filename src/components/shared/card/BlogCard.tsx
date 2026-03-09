import { IBlogPost } from '@/interface';
import { cn } from '@/utils/cn';
import Link from 'next/link';

interface BlogCardProps {
  blog: IBlogPost;
  className?: string;
}

const BlogCard = ({ blog, className }: BlogCardProps) => {
  return (
    <article className={cn('h-full', className)}>
      <Link href={`/${blog.slug}`} className="block group h-full" aria-label={`${blog?.title} hakkında devamını oku`}>
        <div className="relative overflow-hidden rounded-[24px] bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/70 dark:border-white/10 shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:shadow-[0_4px_24px_rgba(0,0,0,0.3)] transition-all duration-500 hover:shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] hover:-translate-y-1 h-full flex flex-col">
          {/* Top Glow */}
          <div className="pointer-events-none absolute top-0 left-0 w-full h-[120px] bg-primary-500/5 dark:bg-primary-500/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          <div className="relative z-10 p-6 flex flex-col flex-1 min-w-0">
            {/* Category Badge */}
            <div className="flex flex-wrap items-center gap-3 mb-4 min-w-0">
              <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full bg-primary-500/10 dark:bg-primary-500/20 border border-primary-500/20 dark:border-primary-500/30 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary-600 dark:text-primary-400 overflow-hidden">
                <span className="w-1.5 h-1.5 rounded-full bg-primary-500 inline-block shrink-0" />
                <span className="truncate">{blog?.tag}</span>
              </span>
              {(blog as any)?.readTime && (
                <span className="text-xs text-secondary/40 dark:text-white/40 flex items-center gap-1 shrink-0">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  {(blog as any).readTime}
                </span>
              )}
            </div>

            {/* Title & Description - flex-1 to push footer down */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg md:text-xl font-bold text-secondary dark:text-white leading-snug mb-2 group-hover:text-primary-500 transition-colors duration-300 line-clamp-2 break-words">
                {blog?.title?.replace(/\s*-\s*tanitimx\.com/i, '')}
              </h3>
              <p className="text-sm text-secondary/60 dark:text-accent/60 line-clamp-3 leading-relaxed break-words">
                {blog?.description}
              </p>
            </div>

            {/* Footer - always at bottom */}
            <div className="flex items-center gap-3 pt-4 mt-4 border-t border-secondary/8 dark:border-white/8 min-w-0">
              {(blog as any)?.author && (
                <span className="text-xs font-medium text-secondary/50 dark:text-white/50 truncate min-w-0">
                  {(blog as any).author}
                </span>
              )}
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary-500 group-hover:gap-2 transition-all duration-300 ml-auto shrink-0">
                Devamını Oku
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </div>
          </div>
        </div>
      </Link>
    </article>
  );
};

BlogCard.displayName = 'BlogCard';
export default BlogCard;
