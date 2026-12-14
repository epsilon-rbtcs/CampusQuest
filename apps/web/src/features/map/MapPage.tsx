import compass from '../../../../../assets/sprites/quest-compass.png';
import RetroCard from '../../components/RetroCard';

export default function MapPage() {
  return (
    <section className="space-y-8">
      <RetroCard>
        <h2>Interactive Campus Map</h2>
        <p>Find IIIT Allahabad hostels, gates, ATMs and Jhalwa spots.</p>
      </RetroCard>
      <RetroCard className="grid min-h-72 place-items-center text-center" variant="primary">
        <div>
          <img src={compass} alt="" className="pixel-art mx-auto mb-5 size-16" />
          <h3>Map Canvas Ready</h3>
          <p>Map pins, walking routes and layer filters are coming soon.</p>
        </div>
      </RetroCard>
    </section>
  );
}
