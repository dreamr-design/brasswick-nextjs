import PostList from '@/components/post-list';
import { listPages } from '@/lib/posts';

export const metadata = {
  title: "The Roast Log Journal | Brasswick Roasting Co. blog",
  description: "Notes from the roastery: what we pay farms, how to read a roast curve, when to open a bag, how to brew it, Mabel the 1962 drum roaster, and Tuesday packing.",
};

export default function Blog() {
  return <PostList {...listPages()[0]} />;
}
