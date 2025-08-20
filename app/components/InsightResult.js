 "use client";
import React from 'react';

export default function InsightResult({ insight }) {
    if (!insight) return null;

    // Fungsi sederhana untuk mengganti **teks** menjadi <strong>teks</strong>
    function renderBold(text) {
        const parts = text.split(/(\*\*[^\*]+\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i}>{part.slice(2, -2)}</strong>;
            }
            return part;
        });
    }

    return (
        <div className="mt-4 p-3 border bg-white rounded">
            <h5>Insight AI</h5>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{renderBold(insight.text)}</pre>
            <div className="mt-2 text-muted" style={{ fontSize: '0.95em' }}>
                Jika hasil tidak memuaskan, Anda bisa menganalisis ulang dengan menekan tombol <strong>Analyze</strong>.
            </div>
        </div>
    );
}
