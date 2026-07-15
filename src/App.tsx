import { MapView } from './components/MapView';

export default function App() {
  return (
    <main className="app">
      <section className="content">
        <h1>React + Leaflet Map Sample</h1>
        <p>
          地図表示、マーカー、ポップアップ、クリック地点の追加、現在地取得を試すサンプルです。
        </p>
      </section>

      <MapView />
    </main>
  );
}