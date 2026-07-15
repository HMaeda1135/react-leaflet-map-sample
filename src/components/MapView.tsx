import { useState } from 'react';
import { MapContainer, Marker, Popup, TileLayer, useMapEvents } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import { locations } from '../data/locations';
import { CurrentLocationButton } from './CurrentLocationButton';

type AddedMarker = {
    id: number;
    position: [number, number];
};

function ClickMarker({
    onAddMarker,
}: {
    onAddMarker: (position: [number, number]) => void;
}) {
    useMapEvents({
        click(event) {
            onAddMarker([event.latlng.lat, event.latlng.lng]);
        },
    });

    return null;
}

export function MapView() {
    const initialPosition: LatLngExpression = [35.681236, 139.767125];

    const [addedMarkers, setAddedMarkers] = useState<AddedMarker[]>([]);
    const [currentPosition, setCurrentPosition] = useState<[number, number] | null>(
        null,
    );

    const handleAddMarker = (position: [number, number]) => {
        setAddedMarkers((markers) => [
            ...markers,
            {
                id: Date.now(),
                position,
            },
        ]);
    };

    return (
        <div className="map-wrapper">
            <MapContainer
                center={initialPosition}
                zoom={14}
                scrollWheelZoom
                className="map-container"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
                />

                {locations.map((location) => (
                    <Marker key={location.id} position={location.position}>
                        <Popup>
                            <strong>{location.name}</strong>
                            <div>{location.description}</div>
                        </Popup>
                    </Marker>
                ))}

                {addedMarkers.map((marker) => (
                    <Marker key={marker.id} position={marker.position}>
                        <Popup>
                            <strong>追加した地点</strong>
                            <div>緯度: {marker.position[0].toFixed(5)}</div>
                            <div>経度: {marker.position[1].toFixed(5)}</div>
                        </Popup>
                    </Marker>
                ))}

                {currentPosition && (
                    <Marker position={currentPosition}>
                        <Popup>現在地</Popup>
                    </Marker>
                )}

                <ClickMarker onAddMarker={handleAddMarker} />
                <CurrentLocationButton onLocationFound={setCurrentPosition} />
            </MapContainer>
        </div>
    );
}