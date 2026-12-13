export const metadata = {
  title: "Your bag | Brasswick Roasting Co.",
  description: "What is going on Tuesday's truck: your coffees, the grind for each one, your subscription box and the total. Change anything until Sunday night.",
};

export default function Page() {
  return (
<main id="main">
  <section className="page-hero page-hero--short">
    <div className="wrap">
      <p className="kicker">Your bag / Packing list 0931</p>
      <h1>Three things for Monday's roast.</h1>
    </div>
  </section>

  <section className="section section--flush" aria-label="What is in your bag">
    <div className="wrap packing">
      <div className="slip">
        <div className="cupform__head"><span>Ruth's list</span><span>Tuesday, 2 PM truck</span></div>
        <ul className="slip__lines">
          <li className="line line--sky">
            <span className="line__art"><img src="/assets/img/products/kiambu-aa.svg" alt="Bag of Kiambu AA" width="480" height="600" /></span>
            <div>
              <h2 className="line__name"><a href="/product/">Kiambu AA</a></h2>
              <p className="line__meta">Whole bean / 340 g</p>
              <p className="line__qty">Qty 1</p>
            </div>
            <p className="line__price">$21</p>
          </li>
          <li className="line line--sun">
            <span className="line__art"><img src="/assets/img/products/foundry-blend.svg" alt="Bag of Foundry Blend" width="480" height="600" /></span>
            <div>
              <h2 className="line__name"><a href="/product/">Foundry Blend</a></h2>
              <p className="line__meta">Ground fine / 340 g</p>
              <p className="line__qty">Qty 1</p>
            </div>
            <p className="line__price">$18</p>
          </li>
          <li className="line line--mint">
            <span className="line__art"><img src="/assets/img/products/the-pair.svg" alt="The Pair, a box of two bags" width="480" height="600" /></span>
            <div>
              <h2 className="line__name"><a href="/product/">The Pair</a></h2>
              <p className="line__meta">Every 2 weeks / whole bean</p>
              <p className="line__qty">Qty 1, first box: Hambela Wamena and Finca La Loma</p>
            </div>
            <p className="line__price">$34</p>
          </li>
        </ul>
        <p className="slip__more"><a href="/shop/"><span aria-hidden="true">&larr;</span> Back to the bench</a></p>
      </div>

      <aside className="parcel" aria-labelledby="total-title">
        <div className="parcel__label">
          <div className="parcel__head"><span>From: Brasswick, Tacoma</span><span className="parcel__mark" aria-hidden="true">TUE</span></div>
          <h2 id="total-title">To: your kitchen</h2>
          <dl className="parcel__sum">
            <div><dt>Three items</dt><dd>$73</dd></div>
            <div><dt>Shipping</dt><dd>Free with a box</dd></div>
            <div className="parcel__total"><dt>Total</dt><dd>$73</dd></div>
          </dl>
          <button className="btn btn--primary btn--lg btn--block" type="button" data-checkout="">Check out, $73</button>
          <p className="parcel__status" role="status" data-checkout-status=""></p>
          <p className="parcel__note">Today covers your first box. The next one is $34, two weeks later, unless you skip it.</p>
          <span className="parcel__bars" aria-hidden="true"></span>
        </div>
      </aside>
    </div>
  </section>

  <section className="section section--kraft" aria-labelledby="route-title">
    <div className="wrap">
      <p className="kicker">What happens next</p>
      <h2 id="route-title">From green to your door in five days.</h2>
      <ol className="route">
        <li><b>Sunday</b><span>11:59 PM</span><p>The list locks. Until then, change the grind, swap a coffee or call the whole thing off.</p></li>
        <li><b>Monday</b><span>6:00 AM</span><p>Nadia roasts your batch and Priya cups it before lunch. Nothing dull gets a label.</p></li>
        <li><b>Tuesday</b><span>2:00 PM</span><p>Jonah weighs it, Lucia seals it, Ruth checks it against this list, and the truck leaves.</p></li>
        <li><b>Friday</b><span>At the latest</span><p>It lands around day three, still resting. Leave it shut until Saturday, day five, then open it.</p></li>
      </ol>
    </div>
  </section>
</main>
  );
}
