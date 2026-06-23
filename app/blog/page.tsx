/* ============================================================
   Blog Listing Page — /blog
   Server Component
   ============================================================ */

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BookOpen,
  ArrowRight,
  Calendar,
  User,
  Tag,
  FileText,
} from 'lucide-react';
import { getBlogPosts } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import Breadcrumb from '@/components/Breadcrumb/Breadcrumb';
import styles from './page.module.css';

/* ---------- SEO Metadata ---------- */
export const metadata: Metadata = {
  title: 'EV Charging Blog & Guides | EVLocator',
  description:
    'Stay updated with the latest EV charging news, guides, and tips. Learn about electric vehicle charging stations, best practices, and routes across India.',
  openGraph: {
    title: 'EV Charging Blog & Guides | EVLocator',
    description:
      'Stay updated with the latest EV charging news, guides, and tips for EV owners in India.',
    url: 'https://evlocator.in/blog',
    type: 'website',
  },
};

/* ---------- Gradient helpers ---------- */
const GRADIENTS = [
  styles.imageGradient1,
  styles.imageGradient2,
  styles.imageGradient3,
  styles.imageGradient4,
];

function getGradient(index: number): string {
  return GRADIENTS[index % GRADIENTS.length];
}

/* ---------- Category config ---------- */
const CATEGORIES = [
  { label: 'All', value: 'all', icon: BookOpen },
  { label: 'Guides', value: 'guides', icon: BookOpen },
  { label: 'News', value: 'news', icon: FileText },
  { label: 'Routes', value: 'routes', icon: Tag },
];

/* ---------- Page Component ---------- */
export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Breadcrumb
            items={[
              { label: 'Home', href: '/' },
              { label: 'Blog & Guides' },
            ]}
          />

          <h1 className={styles.title}>Blog &amp; Guides</h1>
          <p className={styles.subtitle}>
            Stay updated with EV charging news, guides, and tips
          </p>
        </div>
      </section>

      {/* Category Tabs (visual only for now) */}
      <div className={styles.tabs}>
        <div className={styles.tabList} role="tablist" aria-label="Blog categories">
          {CATEGORIES.map((cat, i) => {
            const Icon = cat.icon;
            const count =
              cat.value === 'all'
                ? posts.length
                : posts.filter(
                    (p) =>
                      p.category?.toLowerCase() === cat.value.toLowerCase()
                  ).length;

            return (
              <button
                key={cat.value}
                role="tab"
                aria-selected={i === 0}
                className={i === 0 ? styles.tabActive : styles.tab}
              >
                <Icon style={{ width: 16, height: 16 }} />
                {cat.label}
                <span className={styles.tabCount}>{count}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Grid */}
      <div className={styles.container}>
        {posts.length > 0 ? (
          <div className={styles.grid}>
            {posts.map((post, index) => (
              <article key={post.id} className={styles.card}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={styles.cardLink}
                  aria-label={`Read: ${post.title}`}
                >
                  {/* Cover Image Placeholder */}
                  <div className={styles.imageArea}>
                    <div
                      className={`${styles.imagePlaceholder} ${getGradient(index)}`}
                    >
                      <BookOpen className={styles.imageIcon} />
                    </div>

                    {post.category && (
                      <span className={styles.categoryBadge}>
                        <Tag style={{ width: 10, height: 10 }} />
                        {post.category}
                      </span>
                    )}
                  </div>

                  {/* Body */}
                  <div className={styles.cardBody}>
                    <h2 className={styles.cardTitle}>{post.title}</h2>

                    {post.excerpt && (
                      <p className={styles.cardExcerpt}>{post.excerpt}</p>
                    )}

                    {/* Meta */}
                    <div className={styles.cardMeta}>
                      <div className={styles.metaLeft}>
                        <span className={styles.metaAuthor}>
                          <User
                            style={{
                              width: 12,
                              height: 12,
                              display: 'inline',
                              verticalAlign: 'text-bottom',
                              marginRight: 4,
                            }}
                          />
                          {post.author}
                        </span>
                        <span className={styles.metaDate}>
                          <Calendar
                            style={{
                              width: 11,
                              height: 11,
                              display: 'inline',
                              verticalAlign: 'text-bottom',
                              marginRight: 3,
                            }}
                          />
                          {post.published_at
                            ? formatDate(post.published_at)
                            : formatDate(post.created_at)}
                        </span>
                      </div>

                      <span className={styles.readMore}>
                        Read More
                        <ArrowRight className={styles.readMoreIcon} />
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.grid}>
            <div className={styles.empty}>
              <BookOpen className={styles.emptyIcon} />
              <h2 className={styles.emptyTitle}>No blog posts yet</h2>
              <p className={styles.emptyText}>
                We&apos;re working on some great content. Check back soon!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
