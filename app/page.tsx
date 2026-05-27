"use client";

import dynamic from 'next/dynamic';

const GrapesEditor = dynamic(
  () => import('@/components/GrapesEditor'),
  { 
    ssr: false,
    loading: () => (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading Visual Builder...</p>
      </div>
    )
  }
);

export default function EditorPage() {
  return (
    <main>
      <GrapesEditor />
    </main>
  );
}