import canteen from '../../../../../assets/sprites/night-canteen.png';
import chai from '../../../../../assets/sprites/kulhad-chai.png';
import library from '../../../../../assets/sprites/library-book.png';
import campus from '../../../../../assets/sprites/cc3-building.png';
import bench from '../../../../../assets/sprites/campus-bench.png';
import signpost from '../../../../../assets/sprites/campus-signpost.png';
import PixelIcon from '../../components/PixelIcon';
import { type Place, priceRange } from '../../lib/mockPlaces';

const placeIcons: Record<string, string> = {
  'jhalwa-chauraha-chai-corner': chai,
  'iiita-health-centre': campus,
};

const categories = {
  food: { icon: canteen, color: 'bg-amber-400/20' },
  essentials: { icon: signpost, color: 'bg-emerald-400/20' },
  study: { icon: library, color: 'bg-blue-400/20' },
  hangout: { icon: bench, color: 'bg-rose-400/20' },
  campus: { icon: campus, color: 'bg-violet-400/20' },
};

export function PlaceBadges({ place }: { place: Place }) {
  return (
    <span className="flex flex-wrap items-center gap-3">
      <span
        className={`px-2 py-1 text-xs font-bold uppercase tracking-wide ${categories[place.category].color}`}
      >
        {place.category}
      </span>
      <span
        className={`flex items-center gap-1.5 text-sm font-bold ${place.isOpen ? 'text-open-green' : 'text-closed-red'}`}
      >
        <span className="size-2 bg-current" />
        {place.isOpen ? 'Open' : 'Closed'}
      </span>
    </span>
  );
}

export default function PlaceCard({ place, onSelect }: { place: Place; onSelect: () => void }) {
  const { icon, color } = categories[place.category];
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={onSelect}
      className="retro-card group flex size-full cursor-pointer items-center gap-3 text-left hover:border-[var(--focus)] motion-safe:transition-transform motion-safe:hover:-translate-y-0.5 sm:gap-5 sm:p-5"
    >
      <span className={`grid size-14 shrink-0 place-items-center sm:size-20 ${color}`}>
        <img className="sprite w-12 sm:w-16" src={placeIcons[place.slug] ?? icon} alt="" />
      </span>
      <span className="flex-1">
        <PlaceBadges place={place} />
        <span className="my-1.5 block text-lg leading-tight font-bold">{place.name}</span>
        <span className="flex flex-wrap gap-x-3 text-sm text-muted">
          <span>{place.zone}</span>
          <span className="font-bold text-gold-xp">{priceRange(place)}</span>
        </span>
      </span>
      <span className="hidden text-muted group-hover:text-ink sm:block">
        <PixelIcon name="arrow" />
      </span>
    </button>
  );
}
