import Link from 'next/link';
import { notFound } from 'next/navigation';
import DeleteButton from './DeleteButton';
import shared from '../../../styles/shared.module.css';
import styles from './page.module.css';

const API_URL = 'https://blog-api-t6u0.onrender.com/posts';

async function getPost(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    cache: 'no-store',
  });

  if (res.status === 404) {
    return null;
  }

  if (!res.ok) {
    throw new Error(`Failed to fetch post: ${res.status}`);
  }

  return res.json();
}

export default async function PostDetailPage({ params }) {
  const { id } = await params;

  let post = null;
  let error = null;

  try {
    post = await getPost(id);
  } catch (err) {
    error = err.message;
  }

  if (!error && !post) {
    notFound();
  }

  const readTime = post?.body
    ? Math.max(
        1,
        Math.ceil(post.body.split(' ').length / 200)
      )
    : 1;

  return (
    <div className={shared.container}>
      <div className={shared.header}>
        <div>
          <p className={shared.headerEyebrow}>
            Article Detail
          </p>

          <h1>Blog Article</h1>
        </div>

        <Link
          href="/"
          className={`${shared.btn} ${shared.btnSecondary}`}
        >
          <svg
            className={shared.btnIcon}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>
          Back
        </Link>
      </div>

      {error && (
        <p className={shared.error}>
          Error: {error}
        </p>
      )}

      {post && (
        <article className={styles.postDetail}>

          <div className={styles.cover}>
            <img
              src="/hero-bg2.png"
              alt={post.title}
            />
          </div>

          <div className={styles.author}>
            <div className={styles.avatar}>
              KS
            </div>

            <div>
              <h4>Konul Samadova</h4>
              <p>Frontend Developer & Writer</p>
            </div>
          </div>

          <div className={styles.postMeta}>
            <span className={styles.postTag}>
              Technology
            </span>

            <span className={styles.postTag}>
              Featured
            </span>
          </div>

          <h1>{post.title}</h1>

          <div className={styles.postStats}>
            <span>
              <svg
                className={styles.postStatIcon}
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
              1.2K Views
            </span>

            <span>
              <svg
                className={styles.postStatIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z" />
              </svg>
              145 Likes
            </span>

            <span>
              <svg
                className={styles.postStatIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {readTime} min read
            </span>
          </div>

          <div className={styles.postContent}>
            <p>{post.body}</p>
          </div>

          <div className={styles.actions}>
            <Link
              href={`/posts/${id}/edit`}
              className={`${shared.btn} ${shared.btnGhost} ${shared.btnSm}`}
            >
              <svg
                className={shared.btnIcon}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
              Edit Post
            </Link>

            <DeleteButton id={id} />
          </div>
        </article>
      )}
    </div>
  );
}