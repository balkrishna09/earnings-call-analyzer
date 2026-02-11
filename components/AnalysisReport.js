import SentimentBadge from './SentimentBadge';
import KeyPointsCard from './KeyPointsCard';
import GuidanceSection from './GuidanceSection';
import styles from './AnalysisReport.module.css';

export default function AnalysisReport({ analysis, filename }) {
    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h2 className={styles.title}>Analysis Report</h2>
                <span className={styles.filename}>{filename}</span>
            </div>

            <SentimentBadge
                sentiment={analysis.sentiment}
                confidence={analysis.confidence}
            />

            <KeyPointsCard
                positives={analysis.keyPositives}
                concerns={analysis.keyConcerns}
            />

            <GuidanceSection
                forwardGuidance={analysis.forwardGuidance}
                capacityUtilization={analysis.capacityUtilization}
                growthInitiatives={analysis.growthInitiatives}
            />
        </div>
    );
}
