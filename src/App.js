  import logo from './logo.svg';
  import './App.css';
  import React, {useState} from 'react';
  import { Box, CssBaseline, AppBar, Toolbar, Typography, CircularProgress } from '@mui/material';
  import DataTableView from './components/DataTableView';
  import MapView from './components/MapView';
  import { useMockData } from './hooks/useMockData';


  function App() {

    const { data, loading } = useMockData();
    const [selectedId, setSelectedId] = useState(null);

    const styles = {
      container: {
        display: 'flex',
        height: 'calc(100vh - 64px)',
        padding: '10px',
        gap: '10px',
      },
      pane: {
        flex: 1,
        height: '100%',
        minWidth: 0,
      }
    };



    return (
      <>
        <CssBaseline />
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6">Geo-Spatial Dashboard</Typography>
          </Toolbar>
        </AppBar>

        <Box style={styles.container}>
          {loading ? (
            <Box style={{ display: 'flex', width: '100%', justifyContent: 'center', alignItems: 'center' }}>
              <CircularProgress />
            </Box>
          ) : (
            <>
              <Box style={styles.pane}>
                <MapView 
                  data={data} 
                  selectedId={selectedId} 
                  onMarkerClick={setSelectedId} 
                />
              </Box>

              <Box style={styles.pane}>
                <DataTableView 
                  data={data} 
                  loading={loading} 
                  selectedId={selectedId}
                  onRowClick={setSelectedId} 
                />
              </Box>
            </>
          )}
        </Box>
      </>
    );
  }
  export default App;
