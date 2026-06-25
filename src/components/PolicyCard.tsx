import { usePolicyStore } from '../store';
import styles from './PolicyCard.module.css';
import { Policy } from '../types';

interface PolicyCardProps {
  policyNumber: string;
}

const formatDate = (date: string) => new Intl.DateTimeFormat('en-AU', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(date));

export function PolicyCard({ policyNumber }: PolicyCardProps) {
  const policy = usePolicyStore((state) => state.policies.find((item) => item.policyNumber === policyNumber));

  if (!policy) {
    return null;
  }

  const destinationNames = policy.destinations.map((destination) => destination.name).join(', ');
  const isAnnual = policy.type === 'Annual';
  const policyLabel = isAnnual ? 'Annual Multi-trip' : 'International comprehensive';

  return (
    <article className={styles.card} aria-label={`Policy ${policy.policyNumber}`}>
      <header className={styles.cardTop}>
        <div className={styles.policyNumberRow}>
          <span className={styles.policyNumber}>Policy number:</span>
          <span className={styles.policyNumberLabel}>{policy.policyNumber}</span>
        </div>
      </header>

      <div className={styles.cardBody}>
        <div className={styles.cardDetails}>
          <div className={styles.cardMeta}>
            <div className={styles.cardRow}>
              <span className={styles.cardLabel}>Destination:</span>
              <span>{destinationNames}</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardLabel}>Policy start date:</span>
              <span>{formatDate(policy.policyStart)}</span>
            </div>
            {isAnnual ? (
              <div className={styles.cardRow}>
                <span className={styles.cardLabel}>Maximum trip duration:</span>
                <span>Up to {policy.maxTripDuration} days</span>
              </div>
            ) : (
              <div className={styles.cardRow}>
                <span className={styles.cardLabel}>Travel date:</span>
                <span>{`${formatDate(policy.policyStart)} - ${formatDate(policy.policyEnd)}`}</span>
              </div>
            )}
          </div>

          <div className={styles.cardMeta}>
            <div className={styles.cardRow}>
              <span className={styles.cardLabel}>Plan:</span>
              <span>{policyLabel}</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardLabel}>Excess:</span>
              <span>${policy.excess}</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardLabel}>Status:</span>
              <span>{policy.status}</span>
            </div>
          </div>
        </div>

        <div className={styles.cardActions}>
          <button type="button" className={`${styles.button} ${styles.primary}`}>
            Make a claim
          </button>
          <button type="button" className={`${styles.button} ${styles.secondary}`}>
            Manage my policy
          </button>
        </div>
      </div>

      <footer className={styles.cardFooter}>
        <a className={styles.cardLink} href="#" onClick={(event) => event.preventDefault()}>
          View PDS
        </a>
        <a className={styles.cardLink} href="#" onClick={(event) => event.preventDefault()}>
          Certificate of Insurance
        </a>
      </footer>
    </article>
  );
}
