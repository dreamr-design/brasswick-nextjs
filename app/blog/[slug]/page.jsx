import { allPosts, getPost } from '@/lib/posts';

export const dynamicParams = false;

export function generateStaticParams() {
  return allPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { title, description } = getPost((await params).slug);
  return { title, description };
}

export default async function Post({ params }) {
  const post = getPost((await params).slug);
  return (
<main id="main">
  <article className="post">
    <header className="page-hero post-hero">
      <div className="wrap post-wrap">
        <p className="kicker">The journal</p>
        <h1>{post.title}</h1>
        <p className="lead">{post.description}</p>
        <p className="post-meta"><span>Brasswick Roasting Co.</span><span>{post.date}</span></p>
      </div>
    </header>

    <div className="wrap post-wrap">
      <img className="post-lead" src={post.cover} alt={post.alt} width="1200" height="720" />

      <div className="post-body" dangerouslySetInnerHTML={{ __html: post.content }} />

      <p className="post-back"><a href="/blog/"><span aria-hidden="true">&larr;</span> Back to the journal</a></p>
    </div>
  </article>
</main>
  );
}
