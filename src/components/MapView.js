import React, { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Paper } from '@mui/material';

// Sub-component to handle map movement
const MapController = ({ selectedItem }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedItem) {
      map.flyTo([selectedItem.latitude, selectedItem.longitude], 12, {
        animate: true,
      });
    }
  }, [selectedItem, map]);

  return null;
};

const MapView = ({ data, selectedId, onMarkerClick }) => {
  const selectedItem = data.find(item => item.id === selectedId);

  return (
    <Paper elevation={3} style={{ height: '100%', width: '100%', overflow: 'hidden' }}>
      <MapContainer 
        center={[37.0902, -95.7129]} 
        zoom={4} 
        style={{ height: '100%', width: '100%' }}
        // PERFORMANCE MAGIC: This tells Leaflet to use a single Canvas 
        // element to draw all dots, instead of creating 5000 DOM nodes.
        preferCanvas={true}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController selectedItem={selectedItem} />

        {data.map((item) => {
          // Check if this is the selected one to make it distinct
          const isSelected = selectedId === item.id;
          
          return (
            <CircleMarker 
              key={item.id} 
              center={[item.latitude, item.longitude]}
              // Make dots clickable with a bigger radius
              radius={isSelected ? 8 : 4} 
              eventHandlers={{
                click: () => onMarkerClick(item.id),
              }}
              // CSS-like styling for the dots
              pathOptions={{ 
                color: isSelected ? '#ff0000' : '#1976d2', // Red if selected, Blue otherwise
                fillColor: isSelected ? '#ff0000' : '#1976d2',
                fillOpacity: 0.7,
                weight: 1 
              }}
            >
              <Popup>
                <strong>{item.projectName}</strong><br/>
                Status: {item.status}
              </Popup>
            </CircleMarker>
          );
        })}
      </MapContainer>
    </Paper>
  );
};

export default MapView;