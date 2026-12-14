import chai from '../../../../../assets/sprites/kulhad-chai.png';
import samosa from '../../../../../assets/sprites/jhalwa-samosa.png';
import RetroCard from '../../components/RetroCard';

export default function EatsPage() {
  return (
    <section className="space-y-8">
      <RetroCard>
        <h2>Campus &amp; Jhalwa Eats</h2>
        <p>Canteens, late-night Maggi points and budget-friendly spots rated by students.</p>
      </RetroCard>
      <div className="grid gap-6 sm:grid-cols-2">
        {[
          { name: 'Night Canteen', tag: 'Open late · On campus', image: chai },
          { name: 'Jhalwa Food Lane', tag: 'Budget picks · 5 min walk', image: samosa },
        ].map((spot) => (
          <RetroCard key={spot.name} variant="success">
            <img src={spot.image} alt="" className="pixel-art mb-5 size-12" />
            <h3>{spot.name}</h3>
            <p>{spot.tag}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
