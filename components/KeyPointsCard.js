import styles from './KeyPointsCard.module.css';

export default function KeyPointsCard({ positives, concerns }) {
    return (
        <div className={styles.container}>
            <div className={styles.column}>
                <div className={styles.header}>
                    <svg className={styles.iconPositive} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <h3>Key Positives</h3>
                </div>
                <ul className={styles.list}>
                    {positives.map((point, idx) => (
                        <li key={idx} className={styles.itemPositive}>{point}</li>
                    ))}
                </ul>
            </div>

            <div className={styles.divider}></div>

            <div className={styles.column}>
                <div className={styles.header}>
                    <svg className={styles.iconConcern} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <h3>Key Concerns</h3>
                </div>
                <ul className={styles.list}>
                    {concerns.map((point, idx) => (
                        <li key={idx} className={styles.itemConcern}>{point}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
