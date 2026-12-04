import cloud from './assets/cloud.webp';
import flagEu from './assets/flag-eu.svg';
import flagDk from './assets/flag-dk.svg';
import flagGl from './assets/flag-gl.svg';
import flagFo from './assets/flag-fo.svg';

export default function App() {
  return (
    <div className="landscape">
      <div className="landscape__field" aria-hidden="true" />

      <div className="page">
        <header className="page__header">
          <h1>Holbæk Datacenter</h1>
        </header>

        <main className="page__content">
          <section className="page-section page-section--yellow">
            <img
              className="section-cloud section-cloud--left"
              src={cloud}
              alt=""
            />
            <h2>Lær Linux og SSH gratis</h2>
            <p>Følg guiden herunder, log ind via SSH, og prøv dine første kommandoer i Linux-terminalen.</p>
          </section>

          <section className="page-section page-section--white">
            <h2>Sådan logger du ind med SSH</h2>
            <ol>
              <li>Åbn PowerShell, Kommandoprompt eller Terminal.</li>
              <li>Vælg én af kommandoerne herunder, og tryk Enter.</li>
              <li>
                Skriv <code>hej</code> som adgangskode, og tryk Enter.
                Terminalen viser ingen tegn, mens du skriver adgangskoden.
              </li>


              
            </ol>

            <pre>
              <code>{`ssh admin@xn--holbk-datacenter-xob.dk -p 2220
ssh admin@xn--holbk-datacenter-xob.dk -p 2221
ssh admin@xn--holbk-datacenter-xob.dk -p 2222
ssh admin@xn--holbk-datacenter-xob.dk -p 2223`}</code>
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




 <section className="page-section page-section--white">
            <h2>Prøv nogle k8s kubernete</h2>
            <h3>K8s = Kubernetes</h3>
            <p>
              Kopiér blokken til terminalen for at se pods, noder, services.
            </p>
            <pre><code>{String.raw`printf '\nK8s = Kubernetes\n'

kubectl get pods
kubectl get nodes
kubectl config current-context
kubectl get nodes -o wide --show-labels
kubectl get pods -A -o wide --sort-by=.spec.nodeName
kubectl get deploy,sts,ds -A -o wide
kubectl get svc,ingress -A -o wide

kubectl get events -A --field-selector=type=Warning \
  --sort-by=.metadata.creationTimestamp | tail -n 25

kubectl top nodes && kubectl top pods -A --sort-by=memory`}</code></pre>
          </section>





          <a






            className="paypal-link"
            href="https://www.paypal.com/donate/?hosted_button_id=TF9HEK4E9WQZQ"
            target="_blank"
            rel="noopener noreferrer"
          >
            Støt Holbæk Datacenter
          </a>
          <div className="page-flags">
  <img src={flagEu} alt="EU" />
  <img src={flagDk} alt="Danmark" />
  <img src={flagGl} alt="Grønland" />
  <img src={flagFo} alt="Færøerne" />
</div>
        </main>
      </div>
    </div>
  );
}