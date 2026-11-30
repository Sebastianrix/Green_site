import cloud from './assets/cloud.webp';

export default function App() {
  return (
    <div className="landscape">
      <div className="landscape__field" aria-hidden="true" />

      <div className="page">
        <header className="page__header">
          <h1>holbæk-datacenter.dk</h1>
        </header>

        <main className="page__content">
          <section className="page-section page-section--yellow">
            <img
              className="section-cloud section-cloud--left"
              src={cloud}
              alt=""
            />
            <h2>Holbæk Datacenter er åbent</h2>
            <p>Det er gratis at logge ind og prøve Linux.</p>
          </section>

          <section className="page-section page-section--white">
            <h2>Sådan logger du ind</h2>
            <ol>
              <li>Åbn PowerShell, Kommandoprompt eller Terminal.</li>
              <li>Vælg én af kommandoerne herunder, og tryk Enter.</li>
              <li>
                Skriv <code>hej</code> som adgangskode, og tryk Enter.
                Terminalen viser ingen tegn, mens du skriver adgangskoden.
              </li>
            </ol>

            <pre>
              <code>{`ssh admin@holbæk-datacenter.dk -p 2220
ssh admin@holbæk-datacenter.dk -p 2221
ssh admin@holbæk-datacenter.dk -p 2222
ssh admin@holbæk-datacenter.dk -p 2223`}</code>
            </pre>
          </section>

          <section className="page-section page-section--yellow">
            <img
              className="section-cloud section-cloud--right"
              src={cloud}
              alt=""
            />
            <h2>Når du er logget ind</h2>
            <p>
              Terminalen viser en ny kommandolinje, ofte med{' '}
              <code>admin@</code> efterfulgt af serverens navn. Nu kan du
              prøve kommandoerne herunder.
            </p>
          </section>

          <section className="page-section page-section--white">
            <h2>Prøv nogle kommandoer</h2>
            <ul>
              <li><code>dir</code> viser indholdet af den aktuelle mappe.</li>
              <li><code>cd ..</code> går én mappe op.</li>
              <li>
                <code>cd mappenavn</code> åbner en undermappe. Skift{' '}
                <code>mappenavn</code> ud med navnet på mappen.
              </li>
              <li>
                <code>cmatrix</code> viser Matrix-effekten. Tryk{' '}
                <kbd>Ctrl+C</kbd> for at stoppe den.
              </li>
              <li>
                <code>{'wall "Helløj verden"'}</code> sender en besked til
                de andre, der er logget ind på samme server.
              </li>
            </ul>
          </section>

          <a
            className="paypal-link"
            href="https://www.paypal.com/donate/?hosted_button_id=TF9HEK4E9WQZQ"
            target="_blank"
            rel="noopener noreferrer"
          >
            Støt Holbæk Datacenter
          </a>
        </main>
      </div>
    </div>
  );
}