import { useState } from 'react';
import PixelIcon from '../../components/PixelIcon';
import { mockPlaces, type Place } from '../../lib/mockPlaces';
import PlaceCard from './PlaceCard';
import PlaceDetailSheet from './PlaceDetailSheet';

export default function EatsPage() {
  const [selected, setSelected] = useState<Place | null>(null);

  return (
    <section aria-labelledby="eats-title">
      <div className="retro-card relative isolate mb-6 overflow-hidden bg-sky sm:p-8">
        <div className="sprite absolute inset-y-0 right-0 -z-10 w-[45%] max-w-[22rem] bg-[image:var(--scene)] bg-size-[auto_100%] bg-right-bottom bg-no-repeat mask-l-from-40% mask-l-to-100%" />
        <div className="flex items-center gap-2 font-pixel text-[10px] uppercase">
          <PixelIcon name="pin" /> IIIT Allahabad
        </div>
        <h2
          id="eats-title"
          className="mt-3 max-w-[11em] text-sm min-[380px]:text-base md:max-w-none lg:text-xl"
        >
          Campus &amp; Jhalwa Eats
        </h2>
      </div>
      <h3 className="section-title mt-0">All places ({mockPlaces.length})</h3>
      <ul className="grid gap-4 md:grid-cols-2 md:gap-5">
        {mockPlaces.map((place) => (
          <li key={place.slug}>
            <PlaceCard place={place} onSelect={() => setSelected(place)} />
          </li>
        ))}
      </ul>
      {selected && <PlaceDetailSheet place={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
