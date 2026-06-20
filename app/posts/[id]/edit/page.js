'use client';

import { use, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import shared from '../../../../styles/shared.module.css';
import formStyles from '../../../../styles/form.module.css';

const API_URL = 'https://blog-api-t6u0.onrender.com/posts';

export default function EditPostPage({ params }) {
  const { id } = use(params);

  const router = useRouter();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`${API_URL}/${id}`);

        if (res.status === 404) {
          throw new Error('Post not found');
        }

        if (!res.ok) {
          throw new Error(`Failed to fetch post: ${res.status}`);
        }

        const data = await res.json();

        setTitle(data.title || '');
        setBody(data.body || '');
      } catch (err) {
        setError(err.message || 'Failed to load post.');
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError('Title and content are required.');
      return;
    }

    setSaving(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title,
          body,
        }),
      });

      if (!res.ok) {
        throw new Error(`Failed to update post: ${res.status}`);
      }

      router.push(`/posts/${id}`);
      router.refresh();
    } catch (err) {
      setError(err.message || 'Failed to update post.');
    } finally {
      setSaving(false);
    }
  };

  const wordCount = body.trim()
    ? body.trim().split(/\s+/).length
    : 0;

  const readTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  return (
    <div className={shared.container}>
      <div className={shared.header}>
        <div>
          <p className={shared.headerEyebrow}>
            Editing Article
          </p>

          <h1>Edit Post</h1>
        </div>

        <Link
          href={`/posts/${id}`}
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

      {loading && (
        <div className={shared.loading}>
          Loading article...
        </div>
      )}

      {error && (
        <p
          className={shared.error}
          role="alert"
        >
          {error}
        </p>
      )}

      {!loading && !error && (
        <form
          className={formStyles.form}
          onSubmit={handleSubmit}
        >
          <div className={formStyles.field}>
            <label htmlFor="title">
              Title
            </label>

            <input
              id="title"
              type="text"
              value={title}
              maxLength={120}
              onChange={(e) =>
                setTitle(e.target.value)
              }
              placeholder="Enter article title..."
            />

            <span className={formStyles.fieldHint}>
              {title.length}/120
            </span>
          </div>

          <div className={formStyles.field}>
            <label htmlFor="body">
              Content
            </label>

            <textarea
              id="body"
              value={body}
              onChange={(e) =>
                setBody(e.target.value)
              }
              placeholder="Write your article..."
            />

            <div className={formStyles.textareaMeta}>
              <span className={formStyles.fieldHint}>
                {body.length} characters · {wordCount} words
              </span>

              <span className={formStyles.readTimeBadge}>
                ~{readTime} min read
              </span>
            </div>
          </div>

          <div className={formStyles.formFooter}>
            <button
              type="submit"
              disabled={
                saving ||
                !title.trim() ||
                !body.trim()
              }
              className={`${shared.btn} ${formStyles.submitBtn}`}
            >
              {saving
                ? 'Saving...'
                : 'Save Changes →'}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}