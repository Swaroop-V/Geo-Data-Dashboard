import React, { useEffect, useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { Paper, Typography } from '@mui/material';

const columns = [
  { field: 'id', headerName: 'ID', width: 70 },
  { field: 'projectName', headerName: 'Project Name', width: 200 },
  { field: 'status', headerName: 'Status', width: 130 },
  { field: 'lastUpdated', headerName: 'Last Updated', width: 130 },
  { field: 'latitude', headerName: 'Lat', width: 100 },
  { field: 'longitude', headerName: 'Lng', width: 100 },
];

const DataTableView = ({ data, loading, onRowClick, selectedId }) => {
  // We manage pagination manually to enable the "Jump to Page" feature
  const [paginationModel, setPaginationModel] = useState({
    page: 0,
    pageSize: 100, // Max allowed by Free version
  });

  // --- SMART AUTO-PAGER ---
  // When a map marker is clicked (selectedId changes):
  // 1. Find which page that row lives on.
  // 2. Switch the table to that page automatically.
  // 3. Scroll to the row.
  useEffect(() => {
    if (selectedId !== null && data && data.length > 0) {
      const index = data.findIndex((item) => item.id === selectedId);
      if (index !== -1) {
        const targetPage = Math.floor(index / paginationModel.pageSize);
        
        // Only update if we are not already on that page
        if (targetPage !== paginationModel.page) {
          setPaginationModel((prev) => ({ ...prev, page: targetPage }));
        }

        // Wait a tiny bit for the page to switch, then scroll
        setTimeout(() => {
          const rowElement = document.querySelector(`[data-id="${selectedId}"]`);
          if (rowElement) {
            rowElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }
        }, 100);
      }
    }
  }, [selectedId, data, paginationModel.pageSize]); // Removed paginationModel.page to avoid loops

  return (
    <Paper elevation={3} style={{ height: '100%', width: '100%', padding: '10px', boxSizing: 'border-box' }}>
      <Typography variant="h6" gutterBottom>Project Data</Typography>
      
      <DataGrid
        rows={data || []}
        columns={columns}
        loading={loading}
        
        // --- PAGINATION (Free Version Compatible) ---
        paginationModel={paginationModel}
        onPaginationModelChange={setPaginationModel}
        pageSizeOptions={[10, 25, 50, 100]}
        
        // --- HIGHLIGHTING ---
        getRowClassName={(params) => 
          params.id === selectedId ? 'highlighted-row' : ''
        }
        
        // Click Handling
        onRowClick={(params) => onRowClick(params.row.id)}
        
        // Styling
        sx={{
          border: 0,
          '& .highlighted-row': {
            backgroundColor: '#ffe600 !important', // Bright Yellow
            transition: 'background-color 0.3s',
          },
          '& .highlighted-row:hover': {
             backgroundColor: '#ffcc00 !important',
          }
        }}
      />
    </Paper>
  );
};

export default DataTableView;