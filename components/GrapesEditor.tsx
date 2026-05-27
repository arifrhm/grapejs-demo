"use client";

import React, { useState, useEffect } from 'react';
import type { Editor } from 'grapesjs';
import StudioEditor from '@grapesjs/studio-sdk/react';
import '@grapesjs/studio-sdk/style';

export default function GrapesEditor() {
  const [editorInstance, setEditorInstance] = useState<Editor | null>(null);
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}/api/grapes-config/`)
      .then(res => res.json())
      .then(data => {
        setConfig(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to fetch editor config:', err);
        setLoading(false);
      });
  }, []);

  const onReady = (editor: Editor) => {
    console.log('GrapesJS Studio SDK is ready!', editor);
    setEditorInstance(editor);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Loading editor configuration...</p>
      </div>
    );
  }

  if (!config) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <p>Failed to load editor configuration.</p>
      </div>
    );
  }

  return (
    <div style={{ height: '100vh', width: '100vw' }}>
      <StudioEditor
        onReady={onReady}
        options={config}
      />
    </div>
  );
}