import { useEffect } from 'react';
import { PolicyCard } from './components/PolicyCard';
import { usePolicyStore } from './store';
import styles from './App.module.css';

function App() {
  const { policies, isLoading, error, page, pageSize, setPage, loadPolicies } = usePolicyStore();

  useEffect(() => {
    loadPolicies();
  }, [loadPolicies]);

  const totalPages = Math.ceil(policies.length / pageSize);
  const startIndex = (page - 1) * pageSize;
  const currentPolicies = policies.slice(startIndex, startIndex + pageSize);

  return (
    <main className={styles.pageShell}>
      <section className={styles.pagePanel}>
        <header className={styles.pageHeader}>
          <div>
            <p className={styles.eyebrow}>My Policies</p>
            <h1 className={styles.title}>Active policy list</h1>
            <p className={styles.subtitle}>Only current active policies are shown, sorted by start date.</p>
          </div>
          <div className={styles.pageSummary}>
            <p className={styles.summaryLabel}>Showing</p>
            <p className={styles.summaryValue}>{policies.length} active policies</p>
          </div>
        </header>

        <section className={styles.content}>
          {isLoading ? (
            <div className="message">Loading policies…</div>
          ) : error ? (
            <div className="message error">{error}</div>
          ) : (
            <>
              <div className={styles.cardsGrid}>
                {currentPolicies.map((policy) => (
                  <PolicyCard key={policy.policyNumber} policyNumber={policy.policyNumber} />
                ))}
              </div>

              <nav className={styles.pagination} aria-label="Policy list pagination">
                <button
                  className={styles.pageNav}
                  type="button"
                  onClick={() => setPage(page - 1)}
                  disabled={page <= 1}
                >
                  ‹
                </button>
                <div className={styles.pageDots} role="group" aria-label="Page navigation">
                  {Array.from({ length: totalPages }, (_, index) => (
                    <button
                      key={index}
                      type="button"
                      className={page === index + 1 ? `${styles.pageDot} ${styles.active}` : styles.pageDot}
                      onClick={() => setPage(index + 1)}
                      aria-label={`Page ${index + 1}`}
                    >
                      {index + 1}
                    </button>
                  ))}
                </div>
                <button
                  className={styles.pageNav}
                  type="button"
                  onClick={() => setPage(page + 1)}
                  disabled={page >= totalPages}
                >
                  ›
                </button>
              </nav>
            </>
          )}
        </section>
      </section>
    </main>
  );
}

export default App;
