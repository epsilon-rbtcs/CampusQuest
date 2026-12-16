import { useEffect, useRef } from 'react';
import PixelIcon from '../../components/PixelIcon';
import RetroButton from '../../components/RetroButton';
import { type Place, priceRange } from '../../lib/mockPlaces';
import { PlaceBadges } from './PlaceCard';

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function DailyHours({ place }: { place: Place }) {
  return (
    <dl className="mt-3 text-sm tabular-nums">
      {days.map((day, index) => {
        const hour = place.hours.find((row) => row.dayOfWeek === index);
        return (
          <div key={day} className="flex flex-wrap justify-between gap-x-2 py-0.5">
            <dt className="text-muted">{day}</dt>
            <dd className="font-medium">
              {!hour ? (
                'Not listed'
              ) : hour.isClosed ? (
                'Closed'
              ) : (
                <>
                  {hour.openTime} – {hour.closeTime}
                  {hour.crossesMidnight && ' (+1 day)'}
                </>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export default function PlaceDetailSheet({
  place,
  onClose,
}: {
  place: Place;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="place-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-[min(32rem,94vw)] max-w-none overflow-y-auto overscroll-contain bg-card p-0 text-ink backdrop:bg-slate-950/55 motion-safe:transition-transform motion-safe:duration-250 starting:translate-x-full"
    >
      <div className="min-h-full border-l-4 border-pixel [overflow-wrap:anywhere]">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-2 border-b-2 border-pixel bg-card px-4 py-2 sm:px-7">
          <PlaceBadges place={place} />
          <button
            type="button"
            aria-label="Close details"
            onClick={() => dialog.current?.close()}
            className="size-11 shrink-0 cursor-pointer font-pixel text-lg hover:bg-surface"
          >
            ×
          </button>
        </div>
        <div className="space-y-5 p-4 sm:p-7">
          <div>
            <h2 id="place-title" className="text-base">
              {place.name}
            </h2>
            <p className="mt-2 text-muted">{place.description}</p>
            <p className="mt-3 flex items-start gap-2 text-sm font-bold">
              <span className="text-gold-xp">
                <PixelIcon name="pin" />
              </span>
              {place.address || place.zone}
            </p>
          </div>
          <section className="border-t-2 border-dashed border-pixel/30 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3>{place.category === 'food' ? 'Menu' : 'Items'}</h3>
              <span className="text-sm font-bold text-gold-xp">{priceRange(place)}</span>
            </div>
            {place.items.length ? (
              <ul className="mt-3 space-y-1.5">
                {place.items.map((item) => (
                  <li key={item.id} className="flex items-baseline gap-2">
                    {item.name}
                    <span className="grow border-b-2 border-dotted border-muted/40" />
                    <span className="shrink-0 font-bold">Rs. {item.priceInr}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-muted">No items listed.</p>
            )}
          </section>
          <section className="border-t-2 border-dashed border-pixel/30 pt-4">
            <h3>Daily hours</h3>
            <DailyHours place={place} />
          </section>
          <section className="border-t-2 border-dashed border-pixel/30 pt-4">
            <h3>Campus Lore</h3>
            <p className="my-2 text-sm text-muted">No stories yet. Contributions coming soon.</p>
            <div className="grid grid-cols-2 gap-2">
              <RetroButton disabled>Add Lore</RetroButton>
              <RetroButton disabled>Add Photo</RetroButton>
            </div>
          </section>
          <div className="grid grid-cols-2 gap-2">
            <RetroButton disabled>Show on Map</RetroButton>
            <RetroButton disabled>Visit in Game</RetroButton>
          </div>
        </div>
      </div>
    </dialog>
  );
}
