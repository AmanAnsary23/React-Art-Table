// src/App.tsx
import React from 'react';
import ArtTable from './Components/ArtTable';

export default function App() {
  return (
    <div style={{ maxWidth: 1200, margin: '0 auto' }}>
      <h1>Artworks — Internship Assignment</h1>
      <ArtTable />
    </div>
  );
}
