'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

import shared from '../../styles/shared.module.css';
import formStyles from '../../styles/form.module.css';

const API_URL = 'https://blog-api-t6u0.onrender.com/posts';

export default function CreatePostPage() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const wordCount = body.trim()
    ? body.trim().split(/\s+/).length
    : 0;

  const readTime = Math.max(
    1,
    Math.ceil(wordCount / 200)
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      setError('Title and content are required.');
      return;
    }

    try {
      setLoading(true);
      setError('');

      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: title.trim(),
          body: body.trim(),
        }),
      });

      if (!res.ok) {
        throw new Error(
          `Failed to create post (${res.status})`
        );
      }

      router.push('/');
      router.refresh();
    } catch (err) {
      setError(
        err.message || 'Failed to create post.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={shared.container}>
      <div className={shared.header}>
        <div>
          <p className={shared.headerEyebrow}>
            New Article
          </p>

          <h1>Create Post</h1>
        </div>

        <Link
          href="/"
          className={`${shared.btn} ${shared.btnSecondary}`}
        >
          ← Back
        </Link>
      </div>

      {error && (
        <p
          className={shared.error}
          role="alert"
        >
          {error}
        </p>
      )}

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
            placeholder="Enter article title..."
            onChange={(e) =>
              setTitle(e.target.value)
            }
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
            placeholder="Write your article..."
            onChange={(e) =>
              setBody(e.target.value)
            }
          />

          <div className={formStyles.textareaMeta}>
            <span className={formStyles.fieldHint}>
              {body.length} characters ·{' '}
              {wordCount} words
            </span>

            <span className={formStyles.readTimeBadge}>
              ~{readTime} min read
            </span>
          </div>
        </div>

        <div className={formStyles.formFooter}>
          <button
            type="submit"
            className={`${shared.btn} ${formStyles.submitBtn}`}
            disabled={
              loading ||
              !title.trim() ||
              !body.trim()
            }
          >
            {loading ? (
              <>
                <span
                  className={formStyles.spinner}
                  aria-hidden="true"
                />
                Publishing...
              </>
            ) : (
              'Publish Post →'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}