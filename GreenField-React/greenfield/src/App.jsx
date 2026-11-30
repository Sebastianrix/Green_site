import cloud from './assets/cloud.webp';

const cloudPlacements = ['upper-left', 'upper-right', 'lower-left', 'lower-right'];

export default function App() {
  return (
    <div className="landscape">
      <div className="landscape__field" aria-hidden="true" />
      <main className="page">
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
        <div className="page__content">
          <h1>GreenField</h1>
        </div>
      </main>
    </div>
  );
}
