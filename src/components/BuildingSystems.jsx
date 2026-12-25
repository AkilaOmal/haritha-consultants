import './BuildingSystems.css';

const buildingSvg = `
<svg viewBox="0 -36 500 656" role="img" aria-label="Cross-section of a four-storey building with a plant room, showing its ventilation, heating and cooling, power and lighting, water and drainage systems">
<circle cx="62" cy="92" r="27" fill="var(--sun)"></circle>
<g fill="var(--far)"><rect x="0" y="330" width="42" height="190"></rect><rect x="42" y="282" width="40" height="240"></rect><rect x="90" y="352" width="40" height="170"></rect><rect x="468" y="238" width="32" height="282"></rect></g>
<rect x="0" y="516" width="500" height="104" fill="var(--soil)"></rect>
<g><path d="M66 516V440" stroke="var(--fig)" stroke-width="7"></path><path d="M66 474 82 456M66 482 50 464" stroke="var(--fig)" stroke-width="4"></path><circle cx="66" cy="416" r="36" fill="var(--leaf)"></circle><circle cx="42" cy="440" r="24" fill="var(--leaf)"></circle><circle cx="92" cy="438" r="25" fill="var(--leaf)"></circle><path d="M66 452a36 36 0 0 0 36-36 25 25 0 0 1-10 47 25 25 0 0 1-26-11Z" fill="var(--leaf2)"></path></g>
<g fill="var(--cut)"><circle cx="112" cy="478" r="5.5"></circle><path d="M106 488q6-5 12 0l1 14h-3l-1 14h-6l-1-14h-3Z"></path></g>
<rect x="146" y="180" width="306" height="412" fill="var(--room)"></rect>
<rect x="336" y="180" width="116" height="330" fill="var(--wet)"></rect>
<rect x="146" y="522" width="306" height="70" fill="var(--shaft)"></rect>
<g stroke="var(--cut)" stroke-width="1.5" fill="var(--glass)"><rect x="140" y="180" width="6" height="330"></rect></g>
<g fill="var(--cut)"><rect x="134" y="168" width="332" height="12"></rect><rect x="134" y="157" width="6" height="12"></rect><rect x="460" y="157" width="6" height="12"></rect><rect x="140" y="255" width="320" height="10"></rect><rect x="140" y="340" width="320" height="10"></rect><rect x="140" y="425" width="320" height="10"></rect><rect x="138" y="510" width="322" height="12"></rect><rect x="452" y="168" width="8" height="436"></rect><rect x="138" y="510" width="8" height="94"></rect><rect x="138" y="592" width="322" height="12"></rect><path d="M0 516H138M460 516H500" stroke="var(--cut)" stroke-width="2.5"></path></g>
<rect x="293" y="168" width="40" height="424" fill="var(--shaft)"></rect>
<g fill="var(--cut)"><rect x="290" y="180" width="3" height="330"></rect><rect x="333" y="180" width="3" height="330"></rect></g>
<g fill="none" stroke-width="3.5"><path d="M441 146V562Q441 572 451 573L500 577" stroke="var(--drain)" stroke-width="6"></path><path d="M320 163V556H250" stroke="var(--heat)"></path><path d="M325.5 166V566H250" stroke="var(--heat2)"></path><path d="M330 166V532H178V542" stroke="var(--power)" stroke-width="3"></path><path d="M500 542H420" stroke="var(--water)"></path><path d="M356 582H343V218" stroke="var(--water)"></path></g>
<g id="hc-storey">
<path d="M146 203 222 255H180L146 232Z" fill="var(--sun)" opacity=".28"></path>
<path d="M206 203H230L250 255H186Z" fill="var(--power)" opacity=".15"></path>
<g fill="none" stroke-width="2.2"><path d="M330 197H230M285 197V238" stroke="var(--power)"></path><path d="M320 248H171" stroke="var(--heat)"></path><path d="M325 252H171" stroke="var(--heat2)"></path><path d="M343 218H424V228M370 218V225" stroke="var(--water)"></path><path d="M370 236V250L441 253M412 249L441 252" stroke="var(--drain)" stroke-width="3"></path></g>
<path d="M146 200H290" stroke="var(--cut)" stroke-width="1.5"></path>
<path d="M306 184H162V193H176V199H188V193H246V199H258V193H306Z" fill="var(--vent)"></path>
<path d="M300 188.5H168" stroke="#fff" stroke-width="1.6" class="hc-flow" opacity=".9"></path>
<path d="M316 184H390V191H386V195H374V191H316Z" fill="var(--vent2)"></path>
<rect x="206" y="198" width="24" height="5" rx="1" fill="var(--power)"></rect>
<rect x="282" y="236" width="6" height="7" rx="1" fill="var(--power)"></rect>
<g><rect x="150" y="233" width="21" height="17" rx="2" fill="var(--heat)"></rect><path d="M154.5 236V247M158.5 236V247M162.5 236V247M166.5 236V247" stroke="#fff" stroke-width="1.3" opacity=".8"></path></g>
</g>
<use href="#hc-storey" y="85"></use><use href="#hc-storey" y="170"></use><use href="#hc-storey" y="255"></use>
<g fill="var(--fig)">
<path d="M196 255V240Q196 235 201 235H242Q247 235 247 240V255H241V250H202V255Z"></path><circle cx="226" cy="220" r="5"></circle>
<path d="M206 316H252V319H249V340H246V319H212V340H209V316Z"></path><circle cx="262" cy="307" r="5"></circle>
<path d="M208 402H250V405H231V425H227V405H208Z"></path><circle cx="202" cy="392" r="5"></circle>
<circle cx="214" cy="470" r="5.5"></circle><path d="M208 480q6-5 12 0l1 14h-3l-1 16h-6l-1-16h-3Z"></path>
</g>
<rect x="296" y="156" width="10" height="355" fill="var(--vent)"></rect><path d="M301 160V508" stroke="#fff" stroke-width="1.6" class="hc-flow" opacity=".9"></path>
<rect x="309" y="156" width="7" height="355" fill="var(--vent2)"></rect>
<g fill="none" stroke-width="3"><path d="M170 163H321" stroke="var(--heat)"></path><path d="M206 166.5H327" stroke="var(--heat2)"></path><path d="M330 166H424" stroke="var(--power)" stroke-width="2.5"></path></g>
<g fill="var(--card)" stroke="var(--cut)" stroke-width="2"><rect x="150" y="124" width="36" height="37" rx="3"></rect><rect x="192" y="124" width="36" height="37" rx="3"></rect><rect x="258" y="120" width="112" height="37" rx="3"></rect><circle cx="168" cy="142" r="12"></circle><circle cx="210" cy="142" r="12"></circle><circle cx="343" cy="138.5" r="11"></circle></g>
<g stroke="var(--cut)" stroke-width="2"><rect x="160" y="542" width="38" height="46" rx="2" fill="var(--card)"></rect><path d="M160 557H198M179 557V588" fill="none"></path><rect x="164" y="546" width="30" height="7" fill="var(--power)" stroke="none"></rect><rect x="218" y="538" width="32" height="50" rx="10" fill="var(--heat)"></rect><rect x="368" y="536" width="52" height="52" rx="2" fill="var(--card)"></rect></g>
<path d="M343 500V222" stroke="#fff" stroke-width="1.4" class="hc-flow" opacity=".85"></path>
</svg>`;

export default function BuildingSystems() {
  return (
    <section className="building-systems" aria-labelledby="building-systems-title">
      <div className="container building-systems-grid">
        <div className="building-systems-copy">
          <span className="eyebrow">Integrated building services</span>
          <h2 id="building-systems-title">One coordinated MEP design</h2>
          <p>
            Our team coordinates ventilation, heating and cooling, power and lighting,
            water and drainage across every part of the building.
          </p>
          <div className="building-system-offices">
            <span>Our offices</span>
            <strong>London, UK</strong>
            <strong>Sri Lanka</strong>
          </div>
        </div>

        <figure className="building-system-figure">
          <div className="building-system-frame" dangerouslySetInnerHTML={{ __html: buildingSvg }} />
          <figcaption>
            <ul className="building-system-key" aria-label="Building systems key">
              <li><span className="key-swatch ventilation" />Ventilation</li>
              <li><span className="key-swatch heating" />Heating and cooling</li>
              <li><span className="key-swatch water" />Water</li>
              <li><span className="key-swatch power" />Power and lighting</li>
              <li><span className="key-swatch drainage" />Drainage</li>
            </ul>
          </figcaption>
        </figure>
        <ul className="building-system-points">
          <li>
            <div className="building-system-tiles riba" aria-hidden="true">
              <span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
            </div>
            <strong>RIBA Stages 1 to 5</strong>
            <p>Design support from project brief to construction</p>
          </li>
          <li>
            <div className="building-system-tiles" aria-hidden="true">
              <span>F</span><span>L</span><span>O</span>
            </div>
            <strong>Building Regulations</strong>
            <p>Design to comply with Part F (ventilation), Part L (energy efficiency) and Part O (overheating)</p>
          </li>
          <li>
            <div className="building-system-tiles performance" aria-hidden="true">
              <span aria-hidden="true">ϟ</span>
              <span aria-hidden="true">♨</span>
              <span aria-hidden="true">☼</span>
            </div>
            <strong>Building performance</strong>
            <p>Energy, overheating and daylight assessments</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
