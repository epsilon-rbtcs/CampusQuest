import RetroButton from '../../components/RetroButton';
import RetroCard from '../../components/RetroCard';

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

function CampusScene() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 180 108"
      shapeRendering="crispEdges"
      className="block w-full md:absolute md:right-0 md:bottom-0 md:-z-10 md:w-[53%]"
    >
      <defs>
        <g id="tree">
          <path fill="#233547" d="M-2 0v-8h-6v-3h-2v-9h2v-5h3v-4H5v4h3v5h2v9H8v3H2v8z" />
          <path fill="#218158" d="M-6-10v-3h-2v-7h2v-4h3v-3h6v3h3v4h2v7H6v3z" />
          <path fill="#7ac84e" d="M-8-15v-5h2v-4h3v-3h6v4h2v3H1v3h-5v2z" />
          <path fill="#c8ee68" d="M-6-20v-3h3v-3h4v3h-3v3z" />
          <path fill="#c77446" d="M-1-8h2v7h-2z" />
        </g>
        <path id="cloud" d="M0 0v-3h5v-4h6v-4h11v4h5v3h7v4z" />
        <g id="wing">
          <path fill="#25334b" d="M0 0h50v38H0z" />
          <path fill="#f6ce8a" d="M2 3h46v33H2z" />
          <path fill="#cc7950" d="M2 4h46v3H2zM2 19h46v2H2zM2 34h46v2H2z" />
          <path fill="#fff1bc" d="M2 17h46v2H2zM2 32h46v2H2z" />
          {[4, 15, 26, 37].map((x) => (
            <g key={x} transform={`translate(${x} 8)`}>
              <path fill="#4c3b48" d="M0 0h8v9H0zM0 15h8v9H0z" />
              <path
                className="windows"
                fill="#73b5ca"
                d="M1 1h2v6H1zM4 1h3v6H4zM1 16h2v6H1zM4 16h3v6H4z"
              />
            </g>
          ))}
          <path
            stroke="#25334b"
            strokeWidth="2"
            fill="#d54e3f"
            d="M-2 2v-4h3v-4h3v-4h42v4h3v4h3v4z"
          />
          <path fill="#ff9952" d="M4-9h42v3H4zM1-5h45v2H1z" />
        </g>
      </defs>
      <path
        className="sun"
        fill="#ffcf51"
        stroke="#fff1a2"
        strokeWidth="2"
        d="M134 7h10v2h4v4h2v10h-2v4h-4v2h-10v-2h-4v-4h-2V13h2V9h4z"
      />
      <g className="stars" fill="#fff5bf">
        <path d="M135 6h6v3h-4v9h4v4h9v-4h2v6h-4v4h-13v-3h-4v-4h-2v-9h3V9h3z" />
        {[
          [22, 28],
          [60, 12],
          [119, 9],
          [165, 36],
          [41, 6],
          [108, 28],
          [159, 5],
        ].map(([x, y]) => (
          <path key={x} transform={`translate(${x} ${y})`} d="M0-2h1v2h2v1H1v2H0V1h-2V0h2z" />
        ))}
      </g>
      <g className="clouds" fill="#fffdf3">
        <use href="#cloud" x="24" y="26" />
        <use href="#cloud" x="112" y="39" />
        <use href="#cloud" x="157" y="19" />
        <path d="M13 30h22v2H13zM51 30h10v2H51zM142 42h16v2h-16z" />
      </g>
      <g className="campus">
        <path
          fill="#66bba4"
          d="M0 108V81h9V68h9V58h10V48h14v5h10v8h77v-9h11v-5h10v-7h14v6h9v6h7v56z"
        />
        <path fill="#379678" d="M0 108V91h9V79h9V67h15V56h12v7h14v17h83V65h13V54h12v6h13v48z" />
        <path fill="#86cc55" d="M0 108v-9h10v-6h14V83h156v25z" />
        <use href="#wing" x="35" y="48" />
        <use href="#wing" x="107" y="48" />
        <path fill="#273147" d="M77 86V35h5v-6h6v-6h7V5h2v18h7v6h6v6h5v51z" />
        <path fill="#ff6247" d="M97 6h16v2h-4v2h-4v2h-8z" />
        <path fill="#e25e3d" d="M80 38v-2h4v-5h6v-6h12v6h6v5h4v2z" />
        <path fill="#fff0bb" d="M80 40h32v44H80z" />
        <path fill="#df915d" d="M80 40h32v3H80zM80 61h32v3H80zM80 65h4v19h-4zM108 65h4v19h-4z" />
        <path fill="#283349" d="M89 47h3v-3h8v3h3v9h-3v3h-8v-3h-3zM87 84V71h3v-4h12v4h3v13z" />
        <path fill="#fffbe1" d="M91 48h2v-2h6v2h2v7h-2v2h-6v-2h-2z" />
        <path fill="#263449" d="M95 47h2v4h3v2h-5z" />
        <path fill="#5989a6" d="M90 73h5v11h-5zM97 73h5v11h-5z" />
        <path fill="#fff3b8" d="M85 86h22v3h5v4h-11v4H87v4h-9v4h-7v3H42v-3h9v-4h11v-4h13v-4h8z" />
        <path fill="#c78555" d="M83 86h26v2H83zM80 90h32v2H80zM58 105h13v1H58zM84 96h6v1h-6z" />
        {[
          [30, 87],
          [47, 91],
          [67, 87],
          [125, 90],
          [146, 86],
          [166, 81],
          [13, 104],
          [158, 103],
          [177, 100],
        ].map(([x, y]) => (
          <use key={x} href="#tree" x={x} y={y} />
        ))}
        <path
          fill="#278257"
          d="M22 97h9v2h-9zM34 102h7v2h-7zM114 100h9v2h-9zM136 93h6v2h-6zM89 104h7v2h-7z"
        />
        <path
          fill="#ffec79"
          d="M37 95h3v3h-3zM54 92h3v3h-3zM131 103h3v3h-3zM145 97h3v3h-3zM105 101h3v3h-3z"
        />
      </g>
    </svg>
  );
}
