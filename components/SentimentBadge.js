import styles from './SentimentBadge.module.css';

export default function SentimentBadge({ sentiment, confidence }) {
    const getSentimentColor = (sentiment) => {
        switch (sentiment) {
            case 'optimistic':
                return 'green';
            case 'cautious':
                return 'yellow';
            case 'neutral':
                return 'blue';
            case 'pessimistic':
                return 'red';
            default:
                return 'gray';
        }
    };

    const getConfidenceIcon = (confidence) => {
        switch (confidence) {
            case 'high':
                return '●●●';
            case 'medium':
                return '●●○';
            case 'low':
                return '●○○';
            default:
                return '○○○';
        }
    };

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h3>Management Sentiment</h3>
            </div>
            <div className={styles.content}>
                <div className={`${styles.badge} ${styles[getSentimentColor(sentiment)]}`}>
                    {sentiment.toUpperCase()}
                </div>
                <div className={styles.confidence}>
                    <span className={styles.confidenceLabel}>Confidence Level:</span>
                    <span className={styles.confidenceValue}>
                        {confidence.toUpperCase()} {getConfidenceIcon(confidence)}
                    </span>
                </div>
            </div>
        </div>
    );
}
