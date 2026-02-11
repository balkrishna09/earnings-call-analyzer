'use client';

import { useState } from 'react';
import FileUpload from '@/components/FileUpload';
import AnalysisReport from '@/components/AnalysisReport';
import styles from './page.module.css';

export default function Home() {
  const [state, setState] = useState('idle'); // idle | uploading | processing | results | error
  const [filename, setFilename] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState('');

  const handleFileSelect = async (file) => {
    setState('uploading');
    setFilename(file.name);
    setError('');
    setProgress('Uploading and extracting text...');

    try {
      // Step 1: Upload and extract text
      const formData = new FormData();
      formData.append('file', file);

      const uploadResponse = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || 'Upload failed');
      }

      const { text } = await uploadResponse.json();

      // Step 2: Analyze text
      setState('processing');
      setProgress('Analyzing transcript with AI...');

      const analyzeResponse = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json();
        throw new Error(errorData.error || 'Analysis failed');
      }

      const analysisData = await analyzeResponse.json();
      setAnalysis(analysisData);
      setState('results');
    } catch (err) {
      console.error('Error:', err);
      setError(err.message);
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setFilename('');
    setAnalysis(null);
    setError('');
    setProgress('');
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>Earnings Call Analyzer</h1>
          <p className={styles.subtitle}>
            AI-powered research tool for extracting structured insights from earnings call transcripts
          </p>
        </header>

        {state === 'idle' && (
          <FileUpload onFileSelect={handleFileSelect} disabled={false} />
        )}

        {(state === 'uploading' || state === 'processing') && (
          <div className={styles.loading}>
            <div className={styles.spinner}></div>
            <p className={styles.loadingText}>{progress}</p>
          </div>
        )}

        {state === 'error' && (
          <div className={styles.error}>
            <svg className={styles.errorIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3>Error</h3>
            <p>{error}</p>
            <button onClick={handleReset} className={styles.button}>
              Try Again
            </button>
          </div>
        )}

        {state === 'results' && analysis && (
          <>
            {analysis._demoMode && (
              <div className={styles.demoBanner}>
                <svg className={styles.demoIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <div>
                  <strong>Demo Mode</strong>
                  <p>API quota exceeded. Showing sample analysis. The structure and UI are fully functional - connect your API key for live analysis.</p>
                </div>
              </div>
            )}
            <AnalysisReport analysis={analysis} filename={filename} />
            <div className={styles.actions}>
              <button onClick={handleReset} className={styles.button}>
                Analyze Another Transcript
              </button>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
