import styles from './GuidanceSection.module.css';

export default function GuidanceSection({ forwardGuidance, capacityUtilization, growthInitiatives }) {
    return (
        <div className={styles.container}>
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Forward Guidance</h3>
                <div className={styles.guidanceGrid}>
                    <div className={styles.guidanceItem}>
                        <span className={styles.guidanceLabel}>Revenue</span>
                        <span className={styles.guidanceValue}>{forwardGuidance.revenue}</span>
                    </div>
                    <div className={styles.guidanceItem}>
                        <span className={styles.guidanceLabel}>Margin</span>
                        <span className={styles.guidanceValue}>{forwardGuidance.margin}</span>
                    </div>
                    <div className={styles.guidanceItem}>
                        <span className={styles.guidanceLabel}>CapEx</span>
                        <span className={styles.guidanceValue}>{forwardGuidance.capex}</span>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Capacity Utilization</h3>
                <p className={styles.capacityText}>{capacityUtilization}</p>
            </div>

            <div className={styles.section}>
                <h3 className={styles.sectionTitle}>Growth Initiatives</h3>
                <div className={styles.initiativesGrid}>
                    {growthInitiatives.map((initiative, idx) => (
                        <div key={idx} className={styles.initiativeCard}>
                            <div className={styles.initiativeNumber}>{idx + 1}</div>
                            <p className={styles.initiativeText}>{initiative}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
