'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import shared from '../../../styles/shared.module.css';
import styles from './DeleteButton.module.css';

const API_URL = 'https://blog-api-t6u0.onrender.com/posts';

export default function DeleteButton({ id }) {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });

      if (!res.ok) {
        throw new Error(`Failed to delete post: ${res.status}`);
      }

      router.push('/');
      router.refresh();
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setShowConfirm(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {error && (
        <p
          className={shared.error}
          role="alert"
        >
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={() => setShowConfirm(true)}
        className={`${shared.btn} ${shared.btnGhostDanger} ${shared.btnSm}`}
        disabled={loading}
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
          <path d="M3 6h18" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          <line x1="10" y1="11" x2="10" y2="17" />
          <line x1="14" y1="11" x2="14" y2="17" />
        </svg>
        Delete Post
      </button>

      {showConfirm && (
        <div
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-labelledby="confirm-title"
          onClick={() =>
            !loading && setShowConfirm(false)
          }
        >
          <div
            className={styles.modal}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={styles.modalIcon}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0Z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>

            <h3
              id="confirm-title"
              className={styles.modalTitle}
            >
              Delete this article?
            </h3>

            <p className={styles.modalBody}>
              This action cannot be undone.
              The article will be permanently removed.
            </p>

            <div className={styles.modalActions}>
              <button
                type="button"
                className={`${shared.btn} ${shared.btnSecondary} ${shared.btnSm}`}
                onClick={() =>
                  setShowConfirm(false)
                }
                disabled={loading}
              >
                Cancel
              </button>

              <button
                type="button"
                className={`${shared.btn} ${shared.btnDanger} ${shared.btnSm}`}
                onClick={handleDelete}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className={styles.spinner}
                      aria-hidden="true"
                    />
                    Deleting...
                  </>
                ) : (
                  'Yes, Delete'
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}