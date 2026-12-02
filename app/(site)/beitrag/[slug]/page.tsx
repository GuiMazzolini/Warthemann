import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { notFound } from 'next/navigation';
import { PostBody } from '../PostBody';
import { formatDate, getPost } from '../posts';

function BackLink() {
  return (
    <Link href="/beitrag" className="group mb-10 inline-flex items-center gap-3 font-serif text-lg text-[#f98909]">
      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f98909] text-white shadow-[0_0_0_4px_#fff,0_6px_16px_rgba(249,137,9,0.35)] transition duration-300 group-hover:-translate-x-1 motion-reduce:transition-none">
        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
          <path d="M12.5 4.5 L7 10 L12.5 15.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      Zurück
    </Link>
  );
}

async function BeitragPost({ params }: { params: Promise<{ slug: string }> }) {
  await connection();
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  if (post.kind === 'buch') {
    const facts = [post.age, post.author, post.publisher, post.price].filter(Boolean);
    return (
      <main className="relative z-10 mx-auto w-full max-w-4xl px-6 py-16">
        <BackLink />
        <p className="text-center text-sm text-stone-500">{formatDate(post.date)}</p>
        <h1 className="mx-auto mt-3 w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-4xl">
          {post.title}
        </h1>
        {facts.length > 0 ? (
          <p className="mt-4 text-center text-sm text-stone-600">{facts.join(' · ')}</p>
        ) : null}
        {post.coverUrl ? (
          <img src={post.coverUrl} alt="" className="mx-auto mt-10 h-auto w-auto max-h-[28rem] max-w-xs" />
        ) : null}
        <PostBody value={post.body} />
      </main>
    );
  }

  return (
    <main className="relative z-10 mx-auto w-full max-w-4xl px-6 py-16">
      <BackLink />
      <p className="text-center text-sm text-stone-500">{formatDate(post.date)}</p>
      <h1 className="mx-auto mt-3 w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-4xl">
        {post.title}
      </h1>
      {post.coverUrl ? (
        <img src={post.coverUrl} alt="" className="mx-auto mt-10 max-h-[28rem] w-auto" />
      ) : null}
      <PostBody value={post.body} />
    </main>
  );
}

export default function BeitragPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<p className="py-16 text-center text-sm text-stone-500">Beitrag wird geladen.</p>}>
      <BeitragPost params={params} />
    </Suspense>
  );
}
