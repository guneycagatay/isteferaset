'use client';

import { slugifyTr } from '@/utils/slugifyTr';

import { IBlogPost } from '@/interface';
import { useState } from 'react';
import RevealAnimation from '../animation/RevealAnimation';
import BlogCard from '../shared/card/BlogCard';
import Pagination from '../shared/Pagination';

const CATEGORIES = [
  { label: 'Tüm Yazılar', value: 'all', color: '#6366f1', bgLight: 'rgba(99,102,241,0.08)', bgDark: 'rgba(99,102,241,0.15)' },
  { label: 'Nedir?', value: 'nedir', color: '#ec4899', bgLight: 'rgba(236,72,153,0.08)', bgDark: 'rgba(236,72,153,0.15)' },
  { label: 'Dijital Pazarlama', value: 'dijital-pazarlama', color: '#0ea5e9', bgLight: 'rgba(14,165,233,0.08)', bgDark: 'rgba(14,165,233,0.15)' },
  { label: 'SEO Rehberi', value: 'seo', color: '#10b981', bgLight: 'rgba(16,185,129,0.08)', bgDark: 'rgba(16,185,129,0.15)' },
  { label: 'Web Tasarım', value: 'web-tasarim', color: '#f59e0b', bgLight: 'rgba(245,158,11,0.08)', bgDark: 'rgba(245,158,11,0.15)' },
  { label: 'Yapay Zeka', value: 'yapay-zeka', color: '#8b5cf6', bgLight: 'rgba(139,92,246,0.08)', bgDark: 'rgba(139,92,246,0.15)' },
  { label: 'İşletme', value: 'isletme', color: '#ef4444', bgLight: 'rgba(239,68,68,0.08)', bgDark: 'rgba(239,68,68,0.15)' },
];

const TR_MONTHS: Record<string, number> = {
  ocak: 0,
  subat: 1,
  mart: 2,
  nisan: 3,
  mayis: 4,
  haziran: 5,
  temmuz: 6,
  agustos: 7,
  eylul: 8,
  ekim: 9,
  kasim: 10,
  aralik: 11,
};

const parsePublishDate = (value: unknown): number => {
  const raw = String(value ?? '').trim();
  if (!raw) {
    return 0;
  }

  const parsed = Date.parse(raw);
  if (!Number.isNaN(parsed)) {
    return parsed;
  }

  // Examples: "06 Mart 2026", "7 Mart 2026"
  const match = raw.match(/^(\d{1,2})\s+(.+?)\s+(\d{4})$/);
  if (!match) {
    return 0;
  }

  const day = Number(match[1]);
  const monthKey = slugifyTr(match[2]);
  const year = Number(match[3]);

  const monthIndex = TR_MONTHS[monthKey];
  if (!Number.isFinite(day) || !Number.isFinite(year) || monthIndex === undefined) {
    return 0;
  }

  return Date.UTC(year, monthIndex, day);
};

interface BlogPaginationWrapperProps {
  blogs: IBlogPost[];
}

const BlogPaginationWrapper = ({ blogs }: BlogPaginationWrapperProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [activeCategory, setActiveCategory] = useState('all');
  const blogsPerPage = 9;

  // Filter blogs by category
  const filteredBlogs =
    activeCategory === 'all'
      ? blogs
      : blogs.filter((blog) => {
          const blogTag = slugifyTr(blog?.tag || '');
          return blogTag === activeCategory || blogTag.includes(activeCategory);
        });

  // Sort by publish date (newest first)
  const sortedBlogs = [...filteredBlogs].sort((a, b) => {
    const dateA = parsePublishDate(a.publishDate);
    const dateB = parsePublishDate(b.publishDate);

    if (dateA !== dateB) {
      return dateB - dateA;
    }

    const titleA = a.title;
    const titleB = b.title;
    return titleA.localeCompare(titleB, 'tr');
  });

  // Calculate pagination
  const totalPages = Math.ceil(sortedBlogs.length / blogsPerPage);
  const startIndex = (currentPage - 1) * blogsPerPage;
  const endIndex = startIndex + blogsPerPage;
  const currentBlogs = sortedBlogs.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: 'smooth' });
  };

  const handleCategoryChange = (value: string) => {
    setActiveCategory(value);
    setCurrentPage(1);
  };

  return (
    <>
      {/* Category Tabs */}
      <RevealAnimation delay={0.3}>
        <div className="mb-10 flex items-center justify-start md:justify-center gap-2 md:gap-3 overflow-x-auto no-scrollbar px-1 -mx-1">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                className="relative shrink-0 rounded-full px-4 py-2 text-xs sm:px-5 sm:py-2.5 sm:text-sm font-medium transition-all duration-300 border backdrop-blur-sm"
                style={{
                  backgroundColor: isActive ? cat.color : 'rgba(255,255,255,0.5)',
                  borderColor: isActive ? cat.color : 'rgba(0,0,0,0.06)',
                  color: isActive ? '#ffffff' : cat.color,
                  boxShadow: isActive ? `0 4px 16px ${cat.color}40` : 'none',
                }}>
                <span className="relative z-10 flex items-center gap-2">
                  <span
                    className="w-2 h-2 rounded-full inline-block"
                    style={{ backgroundColor: isActive ? '#ffffff' : cat.color }}
                  />
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </RevealAnimation>

      {/* Blog grid */}
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 md:gap-8 xl:grid-cols-3">
        {currentBlogs.map((blog, index) => (
          <RevealAnimation key={blog?.slug} delay={0.3 + index * 0.08}>
            <div className="h-full">
              <BlogCard blog={blog} className="h-full" />
            </div>
          </RevealAnimation>
        ))}
      </div>

      {/* Empty state */}
      {sortedBlogs.length === 0 && (
        <RevealAnimation delay={0.3}>
          <div className="text-center py-20 rounded-[24px] bg-white/50 dark:bg-white/5 backdrop-blur-xl border border-white/70 dark:border-white/10">
            <p className="text-secondary/50 dark:text-white/50 text-lg">Bu kategoride henüz yazı bulunmuyor.</p>
          </div>
        </RevealAnimation>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-14">
          <RevealAnimation delay={0.6}>
            <div>
              <Pagination
                totalItems={sortedBlogs.length}
                itemsPerPage={blogsPerPage}
                currentPage={currentPage}
                onPageChange={handlePageChange}
                className="mt-14"
              />
            </div>
          </RevealAnimation>
        </div>
      )}
    </>
  );
};

BlogPaginationWrapper.displayName = 'BlogPaginationWrapper';
export default BlogPaginationWrapper;
