import matter from 'gray-matter';
import fs from 'node:fs';
import path from 'node:path';
import Image from 'next/image';
import ReactMarkdown, { type Components } from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import rehypeRaw from 'rehype-raw';
import rehypeWrapHeadings from '@/utils/rehypeWrapHeadings';
import remarkWrapHeadings from '@/utils/remarkWrapHeadings';
import generateTOC, { slugifyTr } from '@/utils/generateTOC';
import RevealAnimation from '../animation/RevealAnimation';
import ShareLink from './ShareLink';
import { Children } from 'react';

const normalizeBlogContentForMobile = (input: string) => {
  if (!input) {
    return input;
  }
  if (!input.includes('\u00A0') && !input.includes('&nbsp;')) {
    return input;
  }

  const protectedBlocks: string[] = [];
  const protect = (match: string) => {
    const id = protectedBlocks.push(match) - 1;
    return `__PROTECTED_BLOCK_${id}__`;
  };

  let text = input;
  text = text.replace(/```[\s\S]*?```/g, protect);
  text = text.replace(/<pre\b[\s\S]*?<\/pre>/gi, protect);
  text = text.replace(/<code\b[\s\S]*?<\/code>/gi, protect);

  text = text.replace(/\u00A0/g, ' ').replace(/&nbsp;/g, ' ');

  text = text.replace(/__PROTECTED_BLOCK_(\d+)__/g, (_full, rawIndex) => {
    const index = Number(rawIndex);
    return protectedBlocks[index] ?? _full;
  });

  return text;
};

const BlogContent = ({ blog }: { blog: matter.GrayMatterFile<string> }) => {
  const { title, author, authorImage, publishDate, tag, readTime } = blog.data;
  const cagatayAuthorImage = '/images/authors/cagatay-guney.png';
  const hasCagatayAuthorImage = (() => {
    try {
      return fs.existsSync(path.join(process.cwd(), 'public', 'images', 'authors', 'cagatay-guney.png'));
    } catch {
      return false;
    }
  })();
  const resolvedAuthorImage = author === 'Çağatay Güney' && hasCagatayAuthorImage ? cagatayAuthorImage : authorImage;
  const normalizedContent = normalizeBlogContentForMobile(blog.content);
  const showToc = blog.data.showToc === true;
  const tocItems = showToc ? generateTOC(normalizedContent).filter((item) => item.level >= 2 && item.level <= 4) : [];

  const makeHeadingId = (() => {
    const seen: Record<string, number> = {};
    return (headingText: string) => {
      const baseId = slugifyTr(headingText);
      if (!baseId) {
        return undefined;
      }
      const count = (seen[baseId] ?? 0) + 1;
      seen[baseId] = count;
      return count === 1 ? baseId : `${baseId}-${count}`;
    };
  })();

  const extractText = (children: React.ReactNode): string => {
    return Children.toArray(children)
      .map((child) => {
        if (typeof child === 'string') {
          return child;
        }
        if (typeof child === 'number') {
          return String(child);
        }
        if (child && typeof child === 'object' && 'props' in (child as any)) {
          return extractText((child as any).props?.children);
        }
        return '';
      })
      .join('')
      .trim();
  };

  const markdownComponents: Components = {
    h1: ({ children, ...props }) => {
      const id = makeHeadingId(extractText(children));
      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      );
    },
    h2: ({ children, ...props }) => {
      const id = makeHeadingId(extractText(children));
      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      );
    },
    h3: ({ children, ...props }) => {
      const id = makeHeadingId(extractText(children));
      return (
        <h3 id={id} {...props}>
          {children}
        </h3>
      );
    },
    h4: ({ children, ...props }) => {
      const id = makeHeadingId(extractText(children));
      return (
        <h4 id={id} {...props}>
          {children}
        </h4>
      );
    },
    h5: (props) => <h5 {...props} />,
    h6: (props) => <h6 {...props} />,
  };

  return (
    <section className="relative pt-32 pb-20 sm:pt-36 md:pt-44 xl:pt-[180px] xl:pb-[100px] overflow-hidden">
      {/* Ambient Background Orbs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[600px] h-[600px] bg-primary-500/8 dark:bg-primary-500/12 rounded-full blur-[120px] -translate-x-1/2" />
        <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-cyan-500/6 dark:bg-cyan-500/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-500/6 dark:bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="main-container relative z-10">
        <div className="mx-auto max-w-[950px]">
          {/* === HEADER GLASS CARD === */}
          <RevealAnimation delay={0.1}>
            <div className="relative rounded-[28px] overflow-hidden mb-8 bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/70 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.3)]">
              {/* Title & Meta */}
              <div className="p-5 sm:p-6 md:p-10">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold text-secondary dark:text-white leading-tight mb-4 md:mb-5 tracking-tight">
                  {title.replace(/\s*-\s*tanitimx\.com/i, '')}
                </h1>

                <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center">
                  {author && (
                    <div className="flex items-center gap-3">
                      {resolvedAuthorImage ? (
                        <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-primary-500/30">
                          <Image src={resolvedAuthorImage} alt={author} width={36} height={36} className="object-cover w-full h-full" />
                        </div>
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-white/60 dark:bg-white/10 border border-secondary/10 dark:border-white/10 flex items-center justify-center text-xs font-semibold text-secondary/60 dark:text-white/60 ring-2 ring-primary-500/20">
                          {author
                            .split(' ')
                            .filter(Boolean)
                            .slice(0, 2)
                            .map((p: string) => p[0])
                            .join('')
                            .toUpperCase()}
                        </div>
                      )}
                      <p className="text-sm font-semibold text-secondary dark:text-white leading-none">
                        <span className="text-xs font-medium text-secondary/50 dark:text-white/50 mr-1">Yazar:</span>
                        {author}
                      </p>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 sm:ml-auto">
                    {tag && (
                      <div className="flex items-center gap-1.5 text-xs text-primary-700 dark:text-primary-300 bg-primary-500/10 dark:bg-primary-500/20 backdrop-blur-sm rounded-full px-3 py-1.5 border border-primary-500/20 dark:border-primary-500/25 font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary-500 inline-block" />
                        {tag}
                      </div>
                    )}
                    {publishDate && (
                      <div className="flex items-center gap-1.5 text-xs text-secondary/60 dark:text-white/60 bg-white/60 dark:bg-white/5 backdrop-blur-sm rounded-full px-3 py-1.5 border border-secondary/10 dark:border-white/10">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {publishDate}
                      </div>
                    )}
                    {readTime && (
                      <div className="flex items-center gap-1.5 text-xs text-secondary/60 dark:text-white/60 bg-white/60 dark:bg-white/5 backdrop-blur-sm rounded-full px-3 py-1.5 border border-secondary/10 dark:border-white/10">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {readTime}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </RevealAnimation>

          {/* === CONTENT === */}
          <RevealAnimation delay={0.3}>
            <div className={showToc && tocItems.length > 0 ? "grid grid-cols-1 gap-8 lg:grid-cols-12 mb-8 items-start" : "mb-8 text-center-legacy"}>
              <article className={`details-body relative z-10 min-w-0 ${showToc && tocItems.length > 0 ? "lg:col-span-8" : "mx-auto max-w-[800px]"}`}>
                <ReactMarkdown
                  components={markdownComponents}
                  remarkPlugins={[remarkWrapHeadings]}
                  rehypePlugins={[rehypeRaw, rehypeSlug, rehypeWrapHeadings]}
                >
                  {normalizedContent}
                </ReactMarkdown>
              </article>

              {showToc && tocItems.length > 0 && (
                <>
                  {/* Mobile TOC (collapsible) */}
                  <div className="lg:hidden">
                    <details className="rounded-[22px] bg-white/55 dark:bg-white/6 backdrop-blur-xl border border-white/70 dark:border-white/10 p-4 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
                      <summary className="cursor-pointer select-none list-none">
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2">
                            <svg className="w-4 h-4 text-secondary/60 dark:text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.5 6.75h15m-15 4.5h15m-15 4.5h9" />
                            </svg>
                            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary/50 dark:text-white/50">İçindekiler</p>
                          </div>
                          <span className="text-xs text-secondary/50 dark:text-white/50">Göster / Gizle</span>
                        </div>
                      </summary>

                      <nav aria-label="İçindekiler" className="pt-3">
                        <ul className="space-y-1.5">
                          {tocItems.map((item) => (
                            <li key={item.id} className={item.level === 2 ? '' : item.level === 3 ? 'pl-3' : 'pl-5'}>
                              <a
                                href={`#${item.id}`}
                                className="block rounded-lg px-2 py-1.5 text-sm text-secondary/70 dark:text-white/70 hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
                              >
                                {item.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </details>
                  </div>

                  {/* Desktop TOC */}
                  <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
                    <div className="rounded-[22px] bg-white/55 dark:bg-white/6 backdrop-blur-xl border border-white/70 dark:border-white/10 p-6 shadow-[0_8px_32px_rgba(0,0,0,0.04)] dark:shadow-[0_8px_32px_rgba(0,0,0,0.25)]">
                      <div className="flex items-center gap-2 mb-4">
                        <svg className="w-4 h-4 text-secondary/60 dark:text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M4.5 6.75h15m-15 4.5h15m-15 4.5h9" />
                        </svg>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary/50 dark:text-white/50">İçindekiler</p>
                      </div>

                      <nav aria-label="İçindekiler">
                        <ul className="space-y-2">
                          {tocItems.map((item) => (
                            <li key={item.id} className={item.level === 2 ? '' : item.level === 3 ? 'pl-3' : 'pl-5'}>
                              <a
                                href={`#${item.id}`}
                                className="block rounded-lg px-2 py-1.5 text-sm text-secondary/70 dark:text-white/70 hover:bg-white/60 dark:hover:bg-white/10 transition-colors"
                              >
                                {item.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </div>
                  </aside>
                </>
              )}
            </div>
          </RevealAnimation>

          {/* === SHARE SECTION === */}
          <RevealAnimation delay={0.4}>
            <div className="rounded-[20px] bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/70 dark:border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgba(0,0,0,0.2)] p-6 md:p-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-widest text-secondary/40 dark:text-white/40 mb-1">Bu İçeriği Beğendiniz mi?</p>
                  <p className="text-secondary dark:text-white font-medium">Arkadaşlarınızla Paylaşın</p>
                </div>
                <ShareLink title={title} />
              </div>
            </div>
          </RevealAnimation>
        </div>
      </div>
    </section>
  );
};

export default BlogContent;
