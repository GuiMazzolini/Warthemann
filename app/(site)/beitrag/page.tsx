import Link from 'next/link';
import { Suspense } from 'react';
import { connection } from 'next/server';
import { excerpt, formatDate, getPosts, previewImage } from './posts';

async function BeitragList() {
  await connection();
  const posts = await getPosts();

  if (posts.length === 0) {
    return <p className="mt-12 text-center text-stone-600">Noch keine Beiträge.</p>;
  }

  return (
    <ul className="-mx-6 mt-12 space-y-8">
      {posts.map((post) => {
        const image = previewImage(post);
        const text = excerpt(post.body);

        return (
          <li key={post.slug}>
            <Link
              href={`/beitrag/${post.slug}`}
              className="group/card flex flex-col bg-card text-stone-900 transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_32px_rgba(44,36,22,0.10)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:flex-row"
            >
              {image ? (
                <img src={image} alt="" className="h-44 w-full object-cover sm:h-auto sm:w-48 sm:shrink-0" />
              ) : null}
              <div className="px-6 py-8 sm:px-8">
                <p className="text-sm text-stone-600">
                  {formatDate(post.date)} · {post.kind === 'buch' ? 'Buchempfehlung' : 'Beitrag'}
                </p>
                <h2 className="mt-2 font-serif text-2xl">{post.title}</h2>
                {text ? <p className="mt-3 line-clamp-3 leading-relaxed text-stone-700">{text}</p> : null}
                <p className="mt-5 inline-flex items-center gap-2 font-serif text-[#8a4510]">
                  Weiterlesen
                  <span aria-hidden="true">→</span>
                </p>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function Beitraege() {
  return (
    <main className="relative z-10 mx-auto w-full max-w-4xl px-6 py-16">
      <h1 className="text-center font-serif text-4xl">Beiträge</h1>
      <Suspense fallback={<p className="mt-12 text-center text-sm text-stone-500">Beiträge werden geladen.</p>}>
        <BeitragList />
      </Suspense>
    </main>
  );
}
