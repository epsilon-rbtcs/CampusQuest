import RetroCard from '../../components/RetroCard';

export default function AdminPage() {
  return (
    <section className="space-y-8">
      <RetroCard>
        <span className="mb-3 block font-pixel text-xs text-closed-red">Moderator only</span>
        <h2>Moderator Console</h2>
        <p>Review community location submissions, verify campus updates and manage quests.</p>
      </RetroCard>
      <div className="grid gap-6 sm:grid-cols-2">
        <RetroCard variant="warning">
          <h3>Pending Spot Approvals</h3>
          <p>Review new locations submitted by students.</p>
        </RetroCard>
        <RetroCard variant="primary">
          <h3>Quest Management</h3>
          <p>Create and schedule campus challenges.</p>
        </RetroCard>
      </div>
    </section>
  );
}
