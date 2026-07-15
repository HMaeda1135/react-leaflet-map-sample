import { useState } from 'react';
import { useMap } from 'react-leaflet';

type CurrentLocationButtonProps = {
    onLocationFound: (position: [number, number]) => void;
};

export function CurrentLocationButton({
    onLocationFound,
}: CurrentLocationButtonProps) {
    const map = useMap();
    const [isLoading, setIsLoading] = useState(false);

    const handleClick = () => {
        if (!navigator.geolocation) {
            alert('このブラウザでは現在地取得がサポートされていません。');
            return;
        }

        setIsLoading(true);

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const currentPosition: [number, number] = [
                    position.coords.latitude,
                    position.coords.longitude,
                ];

                onLocationFound(currentPosition);
                map.flyTo(currentPosition, 15);
                setIsLoading(false);
            },
            () => {
                alert('現在地を取得できませんでした。');
                setIsLoading(false);
            },
        );
    };

    return (
        <button type="button" className="location-button" onClick={handleClick}>
            {isLoading ? '取得中...' : '現在地へ移動'}
        </button>
    );
}