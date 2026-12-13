'use client';

import { useCurrent } from '@/components/current';

export default function Header() {
  const current = useCurrent();
  return (
<>
<a className="skip" href="#main">Skip to content</a>
<p className="announce"><span>Roasted Monday, shipped Tuesday</span><span className="announce__sep" aria-hidden="true">/</span><span>Free shipping on every subscription</span></p>

<header className="site-header">
  <div className="wrap site-header__inner">
    <a className="brand" href="/" aria-label="Brasswick Roasting Co., home">
      <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" /><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor" /><path className="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" strokeWidth="2" strokeLinecap="round" /></g></svg>{' '}
      <span className="brand__word">Brasswick<small>Roasting Co.</small></span>
    </a>{' '}
    <button className="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><span className="nav-toggle__bars" aria-hidden="true"></span><span className="nav-toggle__label">Menu</span></button>
    <nav className="site-nav" id="site-nav" aria-label="Main">
      <ul>
        <li><a href="/shop/" {...current("/shop/")}>Shop</a></li>
        <li><a href="/shop/#boxes">Subscriptions</a></li>
        <li><a href="/#wholesale">Wholesale</a></li>
        <li><a href="/about/" {...current("/about/")}>About</a></li>
        <li><a href="/blog/" {...current("/blog/")}>Blog</a></li>
        <li><a href="/contact/" {...current("/contact/")}>Contact</a></li>
      </ul>
    </nav>
    <a className="pouch" href="/cart/" {...current("/cart/")}>
      <span className="pouch__word">Your bag</span>{' '}
      <span className="pouch__art">
        <svg viewBox="0 0 36 44" aria-hidden="true"><path className="pouch__kraft" d="M6 9h24l2 33H4z" /><path className="pouch__kraft" d="M4 2h28l-1 8H5z" /><path className="pouch__tie" d="M1 5h34" /></svg>{' '}
        <span className="pouch__count" data-bag-count="">3</span>
      </span>{' '}
      <span className="sr-only">items</span>
    </a>
  </div>
</header>
</>
  );
}
