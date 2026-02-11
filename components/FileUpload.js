'use client';

import styles from './FileUpload.module.css';

export default function FileUpload({ onFileSelect, disabled }) {
    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            onFileSelect(file);
        }
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();

        const file = e.dataTransfer.files?.[0];
        if (file) {
            onFileSelect(file);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    return (
        <div className={styles.container}>
            <div
                className={styles.dropzone}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
            >
                <input
                    type="file"
                    id="file-input"
                    className={styles.input}
                    accept=".pdf,.txt"
                    onChange={handleFileChange}
                    disabled={disabled}
                />
                <label htmlFor="file-input" className={styles.label}>
                    <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    <span className={styles.title}>Upload Earnings Call Transcript</span>
                    <span className={styles.subtitle}>Drag and drop or click to browse</span>
                    <span className={styles.formats}>Supports PDF and TXT files (max 10 MB)</span>
                </label>
            </div>
        </div>
    );
}
