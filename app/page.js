import Link from 'next/link';
import PostsClient from '../components/PostsClient';
import styles from './page.module.css';
import shared from '../styles/shared.module.css';

const API_URL = 'https://blog-api-t6u0.onrender.com/posts';

export const metadata = {
  title: 'Modern Blog | Technology, Design & Business',
  description:
    'Explore articles about technology, design, business and science.',
};

export const revalidate = 0;

async function getPosts() {
  try {
    const res = await fetch(API_URL, {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(
        `Failed to fetch posts: ${res.status}`
      );
    }

    const data = await res.json();

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error(error);
    return [];
  }
}

export default async function Home() {
  const posts = await getPosts();

  return (
    <main className={shared.container}>
      <section className={styles.hero}>
        <div className={styles.heroBg}></div>
        <div className={styles.heroOverlay}></div>

        <div className={styles.heroContent}>
          <h1>
            Discover Ideas,
            <br />
            Stories & Insights
          </h1>

          <p>
            Explore articles about technology,
            design, business and science.
          </p>

          <Link
            href="/create"
            className={shared.btn}
          >
            + Create New Post
          </Link>
        </div>
      </section>

      <section className={styles.statsGrid}>
        <div className={styles.statCard}>
          <svg
            className={styles.statIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 0 4 24V4.5A2.5 2.5 0 0 1 6.5 2z" />
          </svg>

          <span>{posts.length}</span>
          <p>Total Posts</p>
        </div>

        <div className={styles.statCard}>
          <svg
            className={styles.statIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v3" />
            <path d="M12 19v3" />
            <path d="M2 12h3" />
            <path d="M19 12h3" />
          </svg>

          <span>4</span>
          <p>Categories</p>
        </div>

        <div className={styles.statCard}>
          <svg
            className={styles.statIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>

          <span>5.4K</span>
          <p>Readers</p>
        </div>

        <div className={styles.statCard}>
          <svg
            className={styles.statIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
            <circle cx="12" cy="12" r="3" />
          </svg>

          <span>12K</span>
          <p>Views</p>
        </div>
      </section>

      {posts.length === 0 ? (
        <p className={shared.empty}>
          No posts found.
        </p>
      ) : (
        <PostsClient posts={posts} />
      )}
    </main>
  );
}