import Link from 'next/link';
import styles from './PostCard.module.css';

const CATEGORY_TAGS = ['Technology', 'Design', 'Business', 'Science'];
const READ_TIMES = [2, 3, 4, 5, 6, 7, 8];

export default function PostCard({ post, featured = false }) {
  const tag =
    CATEGORY_TAGS[(Number(post.id) - 1) % CATEGORY_TAGS.length];

  const readTime =
    READ_TIMES[(Number(post.id) - 1) % READ_TIMES.length];

  const excerpt = post?.body
    ? `${post.body.slice(0, 120)}...`
    : 'Discover insights, ideas and practical knowledge in this article.';

  return (
    <article
      className={`${styles.postCard} ${featured ? styles.featured : ''}`}
    >
      <div className={styles.cardGlow} aria-hidden="true" />

      <div className={styles.cardTop}>
        <div className={styles.cardMeta}>
          <span className={styles.cardLabel}>#{post.id}</span>
          <span className={styles.cardTag}>{tag}</span>
          {featured && (
            <span className={styles.featuredBadge}>Featured</span>
          )}
        </div>
      </div>

      <h2 className={styles.cardTitle}>{post.title}</h2>

      <p className={styles.cardExcerpt}>{excerpt}</p>

      <div className={styles.cardStats}>
        {/* Views */}
        <span className={styles.statItem}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          1.2K Views
        </span>

        {/* Likes */}
        <span className={styles.statItem}>
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          145 Likes
        </span>
      </div>

      <div className={styles.cardFooter}>
        {/* Read time */}
        <span className={styles.readTime}>
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
          {readTime} min read
        </span>

        {/* Read link */}
        <Link
          href={`/posts/${post.id}`}
          className={styles.cardLink}
          aria-label={`Read article: ${post.title}`}
          prefetch={true}
        >
          Read Article
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14M13 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
    </article>
  );
}