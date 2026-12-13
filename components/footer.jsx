export default function Footer({ site, year }) {
  return (
<>
<footer className="site-footer">
  <div className="wrap site-footer__grid">
    <div className="site-footer__about">
      <a className="brand brand--footer" href="/" aria-label="Brasswick Roasting Co., home">
        <svg className="brand__mark" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="2.5" /><g transform="rotate(-35 20 20)"><ellipse cx="20" cy="20" rx="8" ry="11.5" fill="currentColor" /><path className="brand__crease" d="M20 8.8c-3.2 4-3.2 7.2 0 11.2s3.2 7.2 0 11.2" fill="none" strokeWidth="2" strokeLinecap="round" /></g></svg>{' '}
        <span className="brand__word">Brasswick<small>Roasting Co.</small></span>
      </a>
      <p>Direct-trade specialty coffee, roasted every Monday on a 1962 drum roaster named Mabel, in an old brass foundry on the Tacoma tideflats.</p>
    </div>
    <div>
      <h2 className="site-footer__title">Coffee</h2>
      <ul><li><a href="/shop/">The four coffees</a></li><li><a href="/shop/#boxes">Subscription boxes</a></li><li><a href="/shop/#brew">Pick by how you brew</a></li><li><a href="/shop/#faq">Shipping and gifts</a></li><li><a href="/#roast-log">Roast logs</a></li></ul>
    </div>
    <div>
      <h2 className="site-footer__title">Company</h2>
      <ul><li><a href="/about/">Our story</a></li><li><a href="/about/#team">The crew</a></li><li><a href="/#wholesale">Wholesale</a></li><li><a href="/blog/">Blog</a></li><li><a href="/contact/">Contact</a></li></ul>
    </div>
    <div>
      <h2 className="site-footer__title">Tasting bar</h2>
      <p>1620 Foundry Row<br />Tacoma, WA 98421<br />Saturdays, 9 AM to 2 PM</p>
    </div>
  </div>
  <div className="wrap site-footer__base">
    <p>&copy; {year} Brasswick Roasting Co. All rights reserved.</p>
    <p>Roasted in Tacoma. Shipped to all fifty states.</p>
  </div>
  <p className="theme-credit">Free theme by <a href="https://dreamr-design.github.io/dreamr-web" rel="noopener">Dreamr</a>. Built with <a href="https://chatsy.ai" rel="noopener">Chatsy AI chat</a> and <a href="https://slapform.com" rel="noopener">Slapform forms</a>.</p>
</footer>
{site.chatsy_agent_id && (<>
<script src="https://cdn.jsdelivr.net/npm/chatsy@latest/dist/chatsy.min.js" data-agent-id={site.chatsy_agent_id} data-button-background-color="#b0233f" data-button-text-color="#FFFFFF"></script>
</>)}{' '}
{site.slapform_form_id && (<>
<script src="https://cdn.jsdelivr.net/npm/slapform@latest/dist/slapform.min.js" defer></script>
</>)}

</>
  );
}
