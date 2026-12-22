import site from '@/site.config';

export const metadata = {
  title: "Contact | Brasswick Roasting Co., Tacoma coffee roaster",
  description: "Write to Brasswick about an order, a subscription box, a wholesale tasting for your café or a gift, or find the Saturday tasting bar at 1620 Foundry Row.",
};

export default function Page() {
  return (
<main id="main">
  <section className="page-hero">
    <div className="wrap">
      <p className="kicker">Contact</p>
      <h1>Write to the roastery. Ruth answers the same day.</h1>
      <p className="lead">A question about an order or a box, a tasting for your café, a gift for someone who drinks it black: send it here. The form lands in the same inbox as our email, and somebody who roasts, packs, or buys the coffee reads it.</p>
    </div>
  </section>

  <section className="section section--flush" aria-labelledby="write-title">
    <div className="wrap split split--top">
      <form className="cupform contact-form" aria-labelledby="write-title" data-slapform-success="Got it. Your note is on the bench, and Ruth will write back today, even if it is a roast day." action={site.slapform_form_id ? `https://api.slapform.com/${site.slapform_form_id}` : undefined} method="POST" data-slapform="">
<input className="slap-honey" type="text" name="slap_honey" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <div className="cupform__head"><span>Order of business</span><span>Brasswick / 1620 Foundry Row</span></div>
        <h2 className="cupform__coffee" id="write-title">Leave a note on the bench</h2>
        <div className="field">
          <label htmlFor="contact-name">Your name</label>{' '}
          <input id="contact-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="contact-email">Your email</label>{' '}
          <input id="contact-email" name="email" type="email" autoComplete="email" required placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="contact-message">Your message</label>{' '}
          <textarea id="contact-message" name="message" rows="6" required placeholder="We pull about 300 shots a day on a two-group machine. What would you put in the hopper?"></textarea>
        </div>
        <button className="btn btn--primary btn--lg" type="submit">Send the note</button>
        <p className="contact-form__status" role="status"></p>
      </form>

      <div className="split__copy">
        <p className="kicker">The tasting bar</p>
        <h2>Or come down to the foundry on a Saturday.</h2>
        <p>The front bay of the roastery opens every Saturday from 9 AM to 2 PM. Nadia pours whatever came off Mabel on Monday, and you can buy any bag on the bench to take home.</p>
        <dl className="visit">
          <div><dt>Address</dt><dd>1620 Foundry Row, Tacoma, WA 98421. The brass door at the end of the loading dock.</dd></div>
          <div><dt>Tasting bar</dt><dd>Saturdays, 9 AM to 2 PM</dd></div>
          <div><dt>Phone</dt><dd>(253) 555-0162, weekdays 8 to 4</dd></div>
          <div><dt>Email</dt><dd><a href="mailto:support@dreamrdesign.com">support@dreamrdesign.com</a></dd></div>
        </dl>
      </div>
    </div>
  </section>

  <section className="section section--kraft" aria-labelledby="desks-title">
    <div className="wrap">
      <div className="section-head">
        <p className="kicker">Who reads what</p>
        <h2 id="desks-title">Every note goes to the person who can fix it.</h2>
        <p>Say what it is about in the first line and Ruth will pass it to the right bench before lunch.</p>
      </div>
      <ul className="team">
        <li className="member"><span className="avatar avatar--mint" aria-hidden="true">RE</span><h3>Ruth Ellingboe</h3><p className="member__role">Orders, boxes and gifts</p><p>Skips, swaps, the wrong grind, a bag that went to the old address, a gift card that needs a new name on it.</p><p className="member__drinks">Answers: the same day.</p></li>
        <li className="member"><span className="avatar avatar--sun" aria-hidden="true">OT</span><h3>Owen Tran</h3><p className="member__role">Wholesale and training</p><p>Tastings at your bar, sample boxes for cafés outside Puget Sound, grinder trouble at any hour.</p><p className="member__drinks">Answers: within one business day.</p></li>
        <li className="member"><span className="avatar" aria-hidden="true">TM</span><h3>Teo Marchetti</h3><p className="member__role">Green buying</p><p>Farmers, importers, and anyone curious about a price on a roast log. Expect a slower reply in harvest season.</p><p className="member__drinks">Answers: within a week.</p></li>
      </ul>
    </div>
  </section>

  <section className="cta" aria-labelledby="cta-title">
    <div className="wrap cta__inner">
      <h2 id="cta-title">Rather just taste it?</h2>
      <p>Four coffees are on the bench this month, from $18 a bag. Order by Sunday night and yours is on Tuesday's truck.</p>
      <div className="actions">
        <a className="btn btn--light btn--lg" href="/shop/">Shop the bench</a>{' '}
        <a className="btn btn--outline-light btn--lg" href="/blog/">Read the journal</a>
      </div>
    </div>
  </section>
</main>
  );
}
