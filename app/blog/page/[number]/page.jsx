import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const dynamicParams = false;

export const metadata = {
  title: "The Roast Log Journal | Brasswick Roasting Co. blog",
  description: "Notes from the roastery: what we pay farms, how to read a roast curve, when to open a bag, how to brew it, Mabel the 1962 drum roaster, and Tuesday packing.",
};

// A static export refuses a dynamic route with no pages, so a blog of one list page writes it here as page 1
export function generateStaticParams() {
  const pages = listPages();
  return (pages.length > 1 ? pages.slice(1) : pages).map((page) => ({ number: String(page.number) }));
}

export default async function BlogPage({ params }) {
  const { number } = await params;
  return <PostList {...listPages()[Number(number) - 1]} />;
}
