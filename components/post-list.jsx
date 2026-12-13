export default function PostList({ posts, paginator }) {
  return (
<main id="main">
  <section className="page-hero">
    <div className="wrap">
      <p className="kicker">The journal</p>
      <h1>Notes from the bench, written between batches.</h1>
      <p className="lead">What we paid, how we roasted it, and what we learned behind other people's espresso machines. A new entry every six weeks or so, on a Monday, after Mabel cools down.</p>
    </div>
  </section>

  <section className="section section--flush" aria-label="Latest posts">
    <div className="wrap">
      <div className="post-grid">
        {posts.map((post) => (
          <article key={post.slug} className="post-card">
            <img className="post-card__img" src={post.cover} alt={post.alt} width="1200" height="720" loading="lazy" />
            <div className="post-card__body">
              <p className="post-card__tag">Journal</p>
              <h2><a href={post.url}>{post.title}</a></h2>
              <p>{post.description}</p>
              <p className="post-meta"><span>Brasswick</span><span>{post.date}</span></p>
            </div>
          </article>
        ))}
      </div>

      <nav className="pagination" aria-label="Blog pages">
        {paginator.prev && (<><a className="pagination__step" href={paginator.prev}><span aria-hidden="true">&larr;</span> Newer</a></>)}{' '}
        {paginator.next && (<><a className="pagination__step pagination__step--older" href={paginator.next}>Older <span aria-hidden="true">&rarr;</span></a></>)}
      </nav>
    </div>
  </section>

  <section className="cta" aria-labelledby="cta-title">
    <div className="wrap cta__inner">
      <h2 id="cta-title">Taste what we write about.</h2>
      <p>Every coffee in the journal is on the bench this month. Your first bag ships Tuesday.</p>
      <div className="actions">
        <a className="btn btn--light btn--lg" href="/shop/">Shop the bench</a>{' '}
        <a className="btn btn--outline-light btn--lg" href="/contact/">Write to us</a>
      </div>
    </div>
  </section>
</main>
  );
}
