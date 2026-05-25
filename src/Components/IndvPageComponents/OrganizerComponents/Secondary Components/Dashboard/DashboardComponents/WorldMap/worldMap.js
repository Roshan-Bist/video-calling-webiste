import React from 'react';
import { Map } from 'pigeon-maps';

const WorldMap = () => {
  const initialCoordinates = [51.5074, -0.1278]; // Initial coordinates (London, UK)

  return (
    <div style={{ height: '400px' }}>
      <Map center={initialCoordinates} zoom={12} height={600} />
    </div>
  );
};

export default WorldMap;
