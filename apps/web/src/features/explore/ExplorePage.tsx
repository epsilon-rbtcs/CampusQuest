import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';
import CampusScene from './CampusScene';

const guides = [
  {
    title: 'Campus Landmarks',
    desc: 'Find CC3, the library, SAC and academic blocks.',
    icon: 'star',
    variant: 'primary',
  },
  {
    title: 'Active Quests',
    desc: 'Take on weekly scavenger hunts with other students.',
    icon: 'trophy',
    variant: 'success',
  },
  {
    title: 'Student Tips',
    desc: 'Learn the shortcuts, Wi-Fi spots and hostel essentials.',
    icon: 'heart',
    variant: 'error',
  },
] as const;

export default function ExplorePage({ onOpenMap }: { onOpenMap: () => void }) {
  return (
    <section className="space-y-8">
      <RetroCard className="campus-scene relative isolate overflow-hidden p-0">
        <div className="p-6 sm:p-10 md:w-1/2 lg:py-14">
          <h2 className="max-w-[14em] text-balance">Explore Jhalwa &amp; IIITA</h2>
          <p className="mb-5 max-w-sm">
            Discover campus quests, hidden study corners and local student guides.
          </p>
          <RetroButton onClick={onOpenMap}>
            Open map <span aria-hidden="true">▶</span>
          </RetroButton>
        </div>
        <CampusScene />
      </RetroCard>
      <div className="grid gap-6 md:grid-cols-3">
        {guides.map(({ title, desc, icon, variant }) => (
          <RetroCard key={title} variant={variant}>
            <div className="mb-5 flex h-12">
              <i aria-hidden="true" className={`nes-icon is-medium ${icon}`} />
            </div>
            <h3>{title}</h3>
            <p>{desc}</p>
          </RetroCard>
        ))}
      </div>
    </section>
  );
}
