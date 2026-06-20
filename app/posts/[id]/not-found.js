import Link from 'next/link';
import shared from '../../../styles/shared.module.css';
import styles from './not-found.module.css';

export default function NotFound() {
return ( <div className={shared.container}> <div className={styles.notFound}> <div className={styles.code}>404</div>

```
    <h1 className={styles.title}>
      Article Not Found
    </h1>

    <p className={styles.desc}>
      The article you are looking for may have been
      removed, renamed, or is temporarily unavailable.
    </p>

    <div className={styles.backBtn}>
      <Link
        href="/"
        className={shared.btn}
      >
        ← Back to Home
      </Link>
    </div>
  </div>
</div>


);
}
