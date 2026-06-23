/* ============================================================
   Blog Detail Page — /blog/[slug]
   Server Component with generateStaticParams
   ============================================================ */

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  BookOpen,
  Calendar,
  User,
  Clock,
  Tag,
  ArrowRight,
  Share2,
  ExternalLink,
  Link2,
} from 'lucide-react';
import { getBlogPostBySlug, getAllBlogSlugs, getBlogPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import styles from './page.module.css';

/* ---------- Static Params ---------- */
export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

/* ---------- Dynamic Metadata ---------- */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return { title: 'Post Not Found | EVLocator' };
  }

  return {
    title: `${post.title} | EVLocator Blog`,
    description:
      post.excerpt || `Read ${post.title} on EVLocator Blog — EV charging news, guides, and tips.`,
    openGraph: {
      title: post.title,
      description:
        post.excerpt || `Read ${post.title} on EVLocator Blog.`,
      url: `https://evlocator.in/blog/${post.slug}`,
      type: 'article',
      publishedTime: post.published_at || post.created_at,
      authors: [post.author],
    },
  };
}

/* ---------- Helpers ---------- */
function estimateReadingTime(text: string): number {
  const wordsPerMinute = 200;
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

const GRADIENTS = [
  'linear-gradient(135deg, #16A34A 0%, #059669 50%, #0D9488 100%)',
  'linear-gradient(135deg, #2563EB 0%, #4F46E5 50%, #7C3AED 100%)',
  'linear-gradient(135deg, #F59E0B 0%, #EF4444 50%, #EC4899 100%)',
  'linear-gradient(135deg, #0891B2 0%, #0284C7 50%, #2563EB 100%)',
];

/* ---------- Page Component ---------- */
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readingTime = estimateReadingTime(post.content);
  const authorInitial = post.author.charAt(0).toUpperCase();
  const displayDate = post.published_at
    ? formatDate(post.published_at)
    : formatDate(post.created_at);

  /* Fetch related posts */
  const allPosts = await getBlogPosts();
  const relatedPosts = allPosts
    .filter((p) => p.slug !== post.slug)
    .slice(0, 3);

  /* Schema.org Article JSON-LD */
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt || '',
    image: post.cover_image || 'https://evlocator.in/og-image.png',
    datePublished: post.published_at || post.created_at,
    dateModified: post.published_at || post.created_at,
    author: {
      '@type': 'Person',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'EVLocator',
      logo: {
        '@type': 'ImageObject',
        url: 'https://evlocator.in/logo.png',
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://evlocator.in/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <div className={styles.page}>
        <div className={styles.container}>
          {/* Breadcrumb */}
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog', href: '/blog' },
              { label: post.title },
            ]}
          />

          {/* Article Header */}
          <header className={styles.header}>
            {post.category && (
              <span className={styles.categoryBadge}>
                <Tag style={{ width: 12, height: 12 }} />
                {post.category}
              </span>
            )}

            <h1 className={styles.title}>{post.title}</h1>

            <div className={styles.meta}>
              <span className={styles.metaItem}>
                <User className={styles.metaIcon} />
                {post.author}
              </span>
              <span className={styles.metaSeparator} />
              <span className={styles.metaItem}>
                <Calendar className={styles.metaIcon} />
                {displayDate}
              </span>
              <span className={styles.metaSeparator} />
              <span className={styles.metaItem}>
                <Clock className={styles.metaIcon} />
                {readingTime} min read
              </span>
            </div>
          </header>

          {/* Cover Image Placeholder */}
          <div className={styles.coverImage}>
            <div className={styles.coverPlaceholder}>
              <BookOpen className={styles.coverIcon} />
            </div>
          </div>

          {/* Article Content */}
          <div className={styles.articleWrap}>
            <div
              className={styles.content}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Author + Share Footer */}
            <div className={styles.articleFooter}>
              <div className={styles.authorBlock}>
                <div className={styles.authorAvatar}>{authorInitial}</div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{post.author}</span>
                  <span className={styles.authorLabel}>Author</span>
                </div>
              </div>

              <div className={styles.shareButtons}>
                <button
                  className={styles.shareBtn}
                  aria-label="Share on Twitter"
                >
                  <ExternalLink className={styles.shareBtnIcon} />
                </button>
                <button
                  className={styles.shareBtn}
                  aria-label="Share on LinkedIn"
                >
                  <Link2 className={styles.shareBtnIcon} />
                </button>
                <button
                  className={styles.shareBtn}
                  aria-label="Share link"
                >
                  <Share2 className={styles.shareBtnIcon} />
                </button>
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className={styles.related}>
              <h2 className={styles.relatedTitle}>Related Articles</h2>

              <div className={styles.relatedGrid}>
                {relatedPosts.map((rp, i) => (
                  <article key={rp.id} className={styles.relatedCard}>
                    <Link
                      href={`/blog/${rp.slug}`}
                      className={styles.relatedCardLink}
                      aria-label={`Read: ${rp.title}`}
                    >
                      <div className={styles.relatedImageArea}>
                        <div
                          className={styles.relatedImagePlaceholder}
                          style={{ background: GRADIENTS[i % GRADIENTS.length] }}
                        >
                          <BookOpen className={styles.relatedImageIcon} />
                        </div>
                      </div>

                      <div className={styles.relatedCardBody}>
                        {rp.category && (
                          <span className={styles.relatedBadge}>{rp.category}</span>
                        )}
                        <h3 className={styles.relatedCardTitle}>{rp.title}</h3>
                        <span className={styles.relatedCardDate}>
                          {rp.published_at
                            ? formatDate(rp.published_at)
                            : formatDate(rp.created_at)}
                        </span>
                      </div>
                    </Link>
                  </article>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
