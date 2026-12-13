export const metadata = {
  title: "About the roastery | Brasswick Roasting Co., Tacoma",
  description: "How two friends, a one-kilo roaster and a 1962 drum named Mabel became Brasswick: our story, the crew, how we buy, and twelve years of roasting in Tacoma.",
};

export default function Page() {
  return (
<main id="main">
  <section className="page-hero">
    <div className="wrap about-hero">
      <div>
        <p className="kicker">About Brasswick</p>
        <h1>We started with a one-kilo roaster and a lot of burnt coffee.</h1>
        <p className="lead">Twelve years later there are eleven of us, one very old drum roaster, and twelve farms we buy from every harvest. The burnt coffee is mostly behind us.</p>
      </div>
      <figure className="drum">
        <svg viewBox="0 0 420 330" role="img" aria-labelledby="drum-title">
          <title id="drum-title">Line drawing of Mabel, a vintage drum roaster painted cherry red, with a brass hopper on top, a chimney behind, a control box on the left, and a round cooling tray full of beans on the right.</title>
          <g className="d-line">
            <line x1="8" y1="316" x2="412" y2="316" />
            <rect className="d-paper" x="196" y="14" width="26" height="100" rx="3" />
            <rect className="d-dark" x="190" y="8" width="38" height="12" rx="3" />
            <rect className="d-paper" x="18" y="140" width="54" height="86" rx="5" />
            <circle className="d-crema" cx="45" cy="163" r="10" /><line x1="45" y1="163" x2="51" y2="157" />
            <circle className="d-crema" cx="45" cy="197" r="10" /><line x1="45" y1="197" x2="39" y2="190" />
            <path d="M72 182h26" />
            <rect className="d-dark" x="92" y="206" width="148" height="104" rx="6" />
            <path className="d-grille" d="M110 262h112M110 274h112M110 286h112" />
            <rect className="d-crema" x="136" y="226" width="60" height="18" rx="3" />
            <text className="d-plate" x="166" y="239">MABEL</text>
            <path d="M100 310v6M232 310v6" />
            <path className="d-crema" d="M112 36h108l-27 50h-54z" />
            <rect className="d-crema" x="150" y="86" width="32" height="16" />
            <circle className="d-cherry" cx="166" cy="160" r="66" />
            <circle className="d-ring" cx="166" cy="160" r="52" />
            <g className="d-crema">
              <circle cx="166" cy="100" r="4" /><circle cx="208" cy="118" r="4" /><circle cx="226" cy="160" r="4" /><circle cx="208" cy="202" r="4" /><circle cx="166" cy="220" r="4" /><circle cx="124" cy="202" r="4" /><circle cx="106" cy="160" r="4" /><circle cx="124" cy="118" r="4" />
            </g>
            <circle className="d-paper" cx="166" cy="160" r="30" />
            <circle className="d-dark" cx="166" cy="160" r="15" />
            <g className="d-bean"><ellipse cx="161" cy="156" rx="4" ry="5.5" transform="rotate(-30 161 156)" /><ellipse cx="171" cy="164" rx="4" ry="5.5" transform="rotate(20 171 164)" /></g>
            <rect className="d-paper" x="84" y="153" width="26" height="12" rx="3" />
            <path className="d-crema" d="M212 196l12-6 70 50-18 10z" />
            <path className="d-paper" d="M262 252v18c0 9 31 16 70 16s70-7 70-16v-18" />
            <ellipse className="d-dark" cx="332" cy="252" rx="70" ry="16" />
            <g className="d-bean"><ellipse cx="300" cy="251" rx="4" ry="2.6" /><ellipse cx="318" cy="256" rx="4" ry="2.6" /><ellipse cx="340" cy="249" rx="4" ry="2.6" /><ellipse cx="358" cy="256" rx="4" ry="2.6" /><ellipse cx="375" cy="250" rx="4" ry="2.6" /><ellipse cx="326" cy="244" rx="4" ry="2.6" /><ellipse cx="290" cy="258" rx="4" ry="2.6" /></g>
            <path d="M332 252v-44M332 224l40 22M332 224l-38 24" />
            <rect className="d-paper" x="316" y="192" width="32" height="18" rx="3" />
            <path d="M276 282l-6 34M388 282l6 34M332 286v30" />
          </g>
        </svg>
        <figcaption>Mabel: a 1962 fifteen-kilo drum roaster, rebuilt in 2016. Still the only roaster we own.</figcaption>
      </figure>
    </div>
  </section>

  <section className="section section--flush" aria-labelledby="story-title">
    <div className="wrap">
      <h2 id="story-title" className="story-title">From a garage in Hilltop to a foundry on the water.</h2>
      <div className="prose">
        <p>Nadia Okafor was a food chemist who could not stop taking notes on her morning coffee. Teo Marchetti had spent six years buying green coffee in Huila, Colombia, and came home knowing exactly which farms he wanted to work with, and no roaster willing to pay what they asked. In 2014 they split the cost of a one-kilo roaster and put it in Teo's garage.</p>
        <p>The first year was mostly smoke, but by the end of it three cafés in Tacoma's Hilltop neighborhood were pouring their coffee. In the second, the garage stopped being big enough. In 2016 they leased the back bay of the old Pacific Brass and Bell foundry on the tideflats, and bought a rusted 1962 drum roaster at an estate auction in Portland for less than the price of the truck that moved it.</p>
        <p>They named her Mabel, spent a winter rebuilding her, and have roasted every bag on her since. She is slow to heat and impossible to rush, which turns out to be the right temperament for light roasting.</p>
        <p>Today Brasswick buys from twelve farms in six countries, most of them for five harvests or more, and publishes what it paid for every lot. Subscriptions started in 2021. Wholesale grew one café at a time, mostly because owners told other owners.</p>
      </div>
    </div>
  </section>

  <section className="numbers" aria-labelledby="numbers-title">
    <div className="wrap">
      <h2 className="sr-only" id="numbers-title">Brasswick by the numbers</h2>
      <dl>
        <div><dt>Partner farms, most for five harvests or more</dt><dd>12</dd></div>
        <div><dt>Times the commodity price we paid, on average</dt><dd>2.4x</dd></div>
        <div><dt>Cafés, bakeries, and offices pouring our coffee</dt><dd>64</dd></div>
        <div><dt>Home subscribers across all fifty states</dt><dd>3,800</dd></div>
        <div><dt>Tonnes roasted on Mabel last year</dt><dd>41</dd></div>
      </dl>
    </div>
  </section>

  <section className="section section--kraft" id="values" aria-labelledby="values-title">
    <div className="wrap">
      <div className="section-head">
        <p className="kicker">How we work</p>
        <h2 id="values-title">Four things we will not bend on.</h2>
      </div>
      <ol className="values">
        <li><h3>Pay for the cup, not the commodity</h3><p>We price each lot on how it tastes, agree the price before harvest, and publish it on the roast log.</p></li>
        <li><h3>Roast light, on purpose</h3><p>Light roasting shows where a coffee grew. We only go darker when the coffee asks for it, like the Foundry Blend.</p></li>
        <li><h3>Put the date on the bag</h3><p>Every label carries a roast date and a batch number. If it is older than four weeks, we will not sell it.</p></li>
        <li><h3>Waste as little as we can</h3><p>Chaff goes to a Puyallup compost farm, burlap goes to gardeners, and our bags are home compostable.</p></li>
      </ol>
    </div>
  </section>

  <section className="section" aria-labelledby="timeline-title">
    <div className="wrap">
      <div className="section-head">
        <p className="kicker">Timeline</p>
        <h2 id="timeline-title">Twelve years, one batch at a time.</h2>
      </div>
      <ol className="timeline">
        <li><time dateTime="2014">2014</time><p>A one-kilo roaster in Teo's garage. Three Hilltop cafés sign on by the end of the year.</p></li>
        <li><time dateTime="2016">2016</time><p>We move into the old brass foundry and bring Mabel home from a Portland auction.</p></li>
        <li><time dateTime="2018">2018</time><p>Our first direct contract, with the Kiambu farmers' cooperative in Kenya. We still buy from them every year.</p></li>
        <li><time dateTime="2021">2021</time><p>Home subscriptions launch with 140 subscribers and Ruth packing every box by hand.</p></li>
        <li><time dateTime="2023">2023</time><p>Owen builds the wholesale training program. Fifty cafés by the end of the year.</p></li>
        <li><time dateTime="2026">2026</time><p>Twelve partner farms, sixty-four cafés, and a Saturday tasting bar in the front of the roastery.</p></li>
      </ol>
    </div>
  </section>

  <section className="section section--rule" id="team" aria-labelledby="team-title">
    <div className="wrap">
      <div className="section-head">
        <p className="kicker">The crew</p>
        <h2 id="team-title">The people behind the bag.</h2>
        <p>Eleven of us in total. These five are the ones you are most likely to hear from.</p>
      </div>
      <ul className="team">
        <li className="member"><span className="avatar avatar--coral" aria-hidden="true">NO</span><h3>Nadia Okafor</h3><p className="member__role">Head roaster, co-founder</p><p>Roasts every Monday batch and cups every one of them before it is bagged.</p><p className="member__drinks">Drinks: Kiambu, as a slow pour-over.</p></li>
        <li className="member"><span className="avatar" aria-hidden="true">TM</span><h3>Teo Marchetti</h3><p className="member__role">Green buyer, co-founder</p><p>Spends three months a year at origin, and the rest of it on video calls with farmers.</p><p className="member__drinks">Drinks: whatever just arrived.</p></li>
        <li className="member"><span className="avatar avatar--lilac" aria-hidden="true">PR</span><h3>Priya Ramanathan</h3><p className="member__role">Quality lead</p><p>Runs the cupping lab, writes the tasting notes, and has final say on what ships.</p><p className="member__drinks">Drinks: Hambela, iced.</p></li>
        <li className="member"><span className="avatar avatar--sun" aria-hidden="true">OT</span><h3>Owen Tran</h3><p className="member__role">Wholesale and training</p><p>Visits every café account, trains baristas, and fixes grinders at inconvenient hours.</p><p className="member__drinks">Drinks: Foundry, as a cortado.</p></li>
        <li className="member"><span className="avatar avatar--mint" aria-hidden="true">RE</span><h3>Ruth Ellingboe</h3><p className="member__role">Subscriptions</p><p>Packs and ships every Tuesday and answers every email the same day.</p><p className="member__drinks">Drinks: La Loma, with a splash of milk.</p></li>
      </ul>
    </div>
  </section>

  <section className="cta" aria-labelledby="cta-title">
    <div className="wrap cta__inner">
      <h2 id="cta-title">Come taste with us.</h2>
      <p>The tasting bar at 1620 Foundry Row is open Saturdays from 9 to 2. Or let the coffee come to you on Tuesday.</p>
      <div className="actions">
        <a className="btn btn--light btn--lg" href="/shop/">Shop the bench</a>{' '}
        <a className="btn btn--outline-light btn--lg" href="/#wholesale">Wholesale for cafés</a>
      </div>
    </div>
  </section>
</main>
  );
}
