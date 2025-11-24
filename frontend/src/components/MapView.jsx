import React from 'react';
import { MapContainer, TileLayer, Rectangle, useMapEvents, Popup, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import './MapView.css';

const gridIndexToBounds = (rowIndex, colIndex, startCoords, cellSize) => {
    const lat = startCoords.lat - (rowIndex * cellSize);
    const lon = startCoords.lng + (colIndex * cellSize);
    return [[lat, lon], [lat - cellSize, lon + cellSize]];
};

const MapClickHandler = ({ onMapClick }) => {
    useMapEvents({ click(e) { onMapClick(e.latlng); } });
    return null;
};

export default function MapView({ simulationGrid, onMapClick, gridOrigin, simulationStartPoint }) {
    const cellStateColors = { 1: "#48bb78", 2: "#f56565", 3: "#2d3748" };
    const CELL_SIZE_DEGREES = 0.005;

    return (
        <MapContainer center={[29.8543, 77.8880]} zoom={9} className="map-container-inner">
            <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            />
            <MapClickHandler onMapClick={onMapClick} />
            {simulationStartPoint && (
                <Marker position={simulationStartPoint}>
                    <Popup>Simulation started near this location.</Popup>
                </Marker>
            )}
            {simulationGrid && gridOrigin && simulationGrid.map((row, r_idx) =>
                row.map((cellState, c_idx) => {
                    if (cellState > 1) {
                        const bounds = gridIndexToBounds(r_idx, c_idx, gridOrigin, CELL_SIZE_DEGREES);
                        return (
                            <Rectangle
                                key={`${r_idx}-${c_idx}`}
                                bounds={bounds}
                                pathOptions={{
                                    color: cellStateColors[cellState],
                                    fillOpacity: 0.7,
                                    weight: 0
                                }}
                            />
                        );
                    }
                    return null;
                })
            )}
        </MapContainer>
    );
}

