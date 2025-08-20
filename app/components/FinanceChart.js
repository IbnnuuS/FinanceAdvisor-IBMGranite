"use client";
import React from 'react';
import { Chart, registerables } from 'chart.js';
import { useEffect, useRef } from 'react';

Chart.register(...registerables);

export default function FinanceChart({ data }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!data || !chartRef.current) return;
    const ctx = chartRef.current.getContext('2d');
    if (window.myChart) window.myChart.destroy();
    window.myChart = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Makanan', 'Transportasi', 'Hiburan', 'Lain-lain', 'Tabungan', 'Investasi'],
        datasets: [
          {
            label: 'Pengeluaran & Tabungan',
            data: [
              data.makanan || 0,
              data.transportasi || 0,
              data.hiburan || 0,
              data.lain || 0,
              data.tabungan || 0,
              data.investasi || 0,
            ],
            backgroundColor: [
              '#007bff', '#28a745', '#ffc107', '#dc3545', '#17a2b8', '#6f42c1'
            ],
          },
        ],
      },
      options: {
        responsive: true,
        plugins: {
          legend: { display: false },
        },
      },
    });
    // Cleanup
    return () => {
      if (window.myChart) window.myChart.destroy();
    };
  }, [data]);

  return (
    <div className="mt-4">
      <h5>Grafik Pengeluaran & Tabungan</h5>
      <canvas ref={chartRef} height={200}></canvas>
    </div>
  );
}
