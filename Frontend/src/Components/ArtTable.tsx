
import React, { useEffect, useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { fetchArtworks } from '../api';
import type { Artwork } from '../types';

export default function ArtTable() {
  
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [loading, setLoading] = useState(false);

 
  const [pageIndex, setPageIndex] = useState(0); 
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRecords, setTotalRecords] = useState<number>(0);

  
  const [selectedMap, setSelectedMap] = useState<Record<number, Artwork>>({});

  
  useEffect(() => {
    const apiPage = pageIndex + 1; 
    loadPage(apiPage, rowsPerPage);
    
  }, [pageIndex, rowsPerPage]);

  async function loadPage(apiPage: number, limit: number) {
    try {
      setLoading(true);
      const res = await fetchArtworks(apiPage, limit);
      setArtworks(res.artworks);
     
      setTotalRecords(res.pagination?.total ?? 0);
    } catch (err) {
      console.error('Failed to fetch artworks', err);
    } finally {
      setLoading(false);
    }
  }

  
  const currentPageSelection = artworks.filter(a => selectedMap[a.id]);

  
  function onSelectionChange(e: { value: Artwork[] }) {
    const visible = artworks;
    const selectedOnPage = e.value || [];

    setSelectedMap(prev => {
    
      const next = { ...prev };

      
      visible.forEach(row => {
        const isSelectedNow = selectedOnPage.some(s => s.id === row.id);
        if (isSelectedNow) {
          
          next[row.id] = row;
        } else {
          
          if (row.id in next) delete next[row.id];
        }
      });

      return next;
    });
  }

  
  function onPage(event: { first: number; rows: number; page: number }) {
    setPageIndex(event.page);
    setRowsPerPage(event.rows);
    
  }

  function removeFromSelection(id: number) {
    setSelectedMap(prev => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  }

  function clearSelection() {
    setSelectedMap({});
  }

  return (
    <div className="p-mt-4">
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
          <DataTable
            value={artworks}
            paginator
            lazy
            rows={rowsPerPage}
            totalRecords={totalRecords}
            first={pageIndex * rowsPerPage}
            onPage={onPage}
            dataKey="id"
            loading={loading}
            selection={currentPageSelection}
            onSelectionChange={onSelectionChange}
          >
            <Column selectionMode="multiple" headerStyle={{ width: '3rem' }}></Column>
            <Column field="title" header="Title" sortable></Column>
            <Column field="place_of_origin" header="Origin"></Column>
            <Column field="artist_display" header="Artist"></Column>
            <Column field="inscriptions" header="Inscriptions"></Column>
            <Column field="date_start" header="Date Start"></Column>
            <Column field="date_end" header="Date End"></Column>
          </DataTable>
        </div>

        
        <div style={{
          width: 320, background: '#fff', padding: '1rem', borderRadius: 8, boxShadow: '0 2px 6px rgba(0,0,0,0.08)'
        }}>
          <h3 style={{ marginTop: 0 }}>Selected ({Object.keys(selectedMap).length})</h3>
          <div style={{ maxHeight: 400, overflow: 'auto' }}>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {Object.values(selectedMap).map(item => (
                <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.25rem 0', borderBottom: '1px solid #eee' }}>
                  <div style={{ flex: 1, paddingRight: 8 }}>
                    <div style={{ fontSize: 14 }}>{item.title ?? '—'}</div>
                    <div style={{ fontSize: 12, color: '#666' }}>{item.place_of_origin ?? ''}</div>
                  </div>
                  <button onClick={() => removeFromSelection(item.id)} style={{ background: 'transparent', border: 'none', cursor: 'pointer' }} aria-label={`remove-${item.id}`}>
                    ✕
                  </button>
                </li>
              ))}

              {Object.keys(selectedMap).length === 0 && <li style={{ color: '#777' }}>No items selected</li>}
            </ul>
          </div>

          {Object.keys(selectedMap).length > 0 && (
            <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
              <button onClick={clearSelection} style={{ padding: '0.5rem 0.75rem' }}>Clear All</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
