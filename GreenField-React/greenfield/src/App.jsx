import cloud from './assets/cloud.webp';

const cloudPlacements = ['upper-left', 'upper-right', 'lower-left', 'lower-right'];

export default function App() {
  return (
    <div className="landscape">
      <div className="landscape__field" aria-hidden="true" />
      <div className="page">
        <div className="page__art" aria-hidden="true">
          {cloudPlacements.map((placement) => (
            <img
              key={placement}
              className={`cloud cloud--${placement}`}
              src={cloud}
              alt=""
              width="267"
              height="129"
            />
          ))}
        </div>
        <header className="page__header">
          <h1>GreenField</h1>
        </header>
        <main className="page__content" />
      </div>
    </div>
  );
}
