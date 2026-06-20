'use client';

import { useState, useMemo } from 'react';
import PostCard from './PostCard';
import styles from './PostsClient.module.css';

const CATEGORIES = ['Technology', 'Design', 'Business', 'Science'];
const CATEGORY_TAGS = ['Technology', 'Design', 'Business', 'Science'];
const POSTS_PER_PAGE = 9;

function getTag(id) {
  return CATEGORY_TAGS[(Number(id) - 1) % CATEGORY_TAGS.length];
}

export default function PostsClient({ posts = [] }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('newest');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = [...posts];

    if (search.trim()) {
      const query = search.toLowerCase();
      result = result.filter(
        (post) =>
          post?.title?.toLowerCase().includes(query) ||
          post?.body?.toLowerCase().includes(query)
      );
    }

    if (category !== 'All') {
      result = result.filter(
        (post) => getTag(post.id) === category
      );
    }

    switch (sort) {
      case 'oldest':
        result.sort((a, b) => Number(a.id) - Number(b.id));
        break;
      case 'alpha':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      default:
        result.sort((a, b) => Number(b.id) - Number(a.id));
    }

    return result;
  }, [posts, search, category, sort]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const paginatedPosts = filtered.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const handleSearch = (e) => { setSearch(e.target.value); setPage(1); };
  const handleCategory = (cat) => { setCategory(cat); setPage(1); };
  const handleSort = (e) => { setSort(e.target.value); setPage(1); };
  const resetFilters = () => { setSearch(''); setCategory('All'); setSort('newest'); setPage(1); };

  return (
    <>
      {/* ── Toolbar: search + sort yan-yana ── */}
      <div className={styles.toolbar}>
  <div className={styles.searchWrap}>
    <svg
      className={styles.searchIcon}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="M21 21l-4.35-4.35" />
    </svg>

    <input
      type="text"
      className={styles.searchInput}
      placeholder="Search articles..."
      value={search}
      onChange={handleSearch}
    />

    {search && (
      <button
        type="button"
        className={styles.clearBtn}
        onClick={() => {
          setSearch('');
          setPage(1);
        }}
      >
        ✕
      </button>
    )}
  </div>

  <div className={styles.sortButtons}>
    <button
      type="button"
      className={`${styles.sortBtn} ${
        sort === 'newest' ? styles.sortActive : ''
      }`}
      onClick={() => {
        setSort('newest');
        setPage(1);
      }}
    >
      Newest
    </button>

    <button
      type="button"
      className={`${styles.sortBtn} ${
        sort === 'oldest' ? styles.sortActive : ''
      }`}
      onClick={() => {
        setSort('oldest');
        setPage(1);
      }}
    >
      Oldest
    </button>

    <button
      type="button"
      className={`${styles.sortBtn} ${
        sort === 'alpha' ? styles.sortActive : ''
      }`}
      onClick={() => {
        setSort('alpha');
        setPage(1);
      }}
    >
      A → Z
    </button>
  </div>
</div>

      {/* ── Kateqoriya filterlər — sadə, ikonsuz ── */}
      <div className={styles.filters}>
        {['All', ...CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            className={`${styles.filterBtn} ${category === cat ? styles.filterActive : ''}`}
            onClick={() => handleCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ── Nəticə sayı ── */}
      <div className={styles.resultsBar}>
        <span className={styles.resultCount}>
          {filtered.length === 0
            ? 'No articles found'
            : `${filtered.length} article${filtered.length !== 1 ? 's' : ''} found`}
        </span>

        {(search || category !== 'All') && (
          <button type="button" className={styles.resetBtn} onClick={resetFilters}>
            Clear Filters
          </button>
        )}
      </div>

      {/* ── Postlar ── */}
      {paginatedPosts.length === 0 ? (
        <div className={styles.empty}>
          <p>No articles match your search.</p>
        </div>
      ) : (
        <div className={styles.postsGrid}>
          {paginatedPosts.map((post, index) => (
            <PostCard
              key={post.id}
              post={post}
              featured={
                index === 0 &&
                currentPage === 1 &&
                !search &&
                category === 'All'
              }
            />
          ))}
        </div>
      )}

      {/* ── Pagination ── */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            type="button"
            className={styles.pageBtn}
            disabled={currentPage === 1}
            onClick={() => setPage((prev) => Math.max(1, prev - 1))}
          >
            ←
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
            <button
              key={pageNumber}
              type="button"
              className={`${styles.pageBtn} ${currentPage === pageNumber ? styles.pageActive : ''}`}
              onClick={() => setPage(pageNumber)}
            >
              {pageNumber}
            </button>
          ))}

          <button
            type="button"
            className={styles.pageBtn}
            disabled={currentPage === totalPages}
            onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
          >
            →
          </button>
        </div>
      )}
    </>
  );
}