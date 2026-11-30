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
            <h2>Et sted at lærer at bygge sit eget data-center</h2>
            <p>
              Start med terminal, connect til en server, og bliv fmiliær med
              de commands du skal bruge for at kunne finde rundt.
            </p>
          </section>

           <section className="page-section page-section--white">
  <h2>Dit første SSH-login</h2>
  <ol>
    <li>Åbn PowerShell / eller Kommandoprompt.</li>
    <li>Find brugernavn og hostname i din adgangsvejledning.</li>
    <li>
      Kør <code>ssh brugernavn@hostname</code> med dine egne oplysninger.
    </li>
  </ol>
</section>

<section className="page-section page-section--yellow">
  <img
    className="section-cloud section-cloud--right"
    src={cloud}
    alt=""
  />
  <h2>Hvordan ser et vellykket login ud?</h2>
  <p>
    Når du er connected, viser terminalen en prompt fra den fjerne
    maskine. Prompten indeholder ofte dit brugernavn og serverens navn.
  </p>
</section>

<section className="page-section page-section--white">
  <h2>Prøv tre commands</h2>
  <ul>
    <li><code>whoami</code> viser hvilken konto du bruger.</li>
    <li><code>pwd</code> viser din nuværende mappe.</li>
    <li><code>ls</code> viser hvad der er i den mappe.</li>
  </ul>
  
</section>

<a
  className="paypal-link"
  href="https://www.paypal.com/donate/?hosted_button_id=TF9HEK4E9WQZQ"
  target="_blank"
  rel="noopener noreferrer"
>
  Støt holbaek-datacenter.dk
</a>
        </main>
      </div>
    </div>
  );
}