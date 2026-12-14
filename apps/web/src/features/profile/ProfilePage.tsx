import type { UserRole } from '../../components/Navbar';
import RetroCard from '../../components/RetroCard';

export default function ProfilePage({ role }: { role: UserRole }) {
  return (
    <RetroCard>
      <h2>Explorer Profile</h2>
      <p>
        Track earned <strong className="text-gold-xp">XP</strong>, discovered campus pins and saved
        food spots.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t-2 border-dashed border-pixel pt-5">
        Active role
        <span className="font-pixel text-xs text-open-green capitalize">{role}</span>
      </div>
    </RetroCard>
  );
}
