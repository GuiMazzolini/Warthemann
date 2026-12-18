import type { PortableTextBlock } from '@portabletext/types';
import { defineQuery } from 'next-sanity';
import { client } from '../../sanity/client';

export type PostKind = 'buch' | 'beitrag';
export type AgeGroup = 'kinder' | 'jugend' | 'erwachsene';

export type PostImage = {
  _type: 'image';
  _key: string;
  url: string;
  alt: string;
};

export type PostContent = PortableTextBlock | PostImage;

export type Post = {
  title: string;
  slug: string;
  date: string;
  kind: PostKind;
  age: string;
  group: AgeGroup;
  author: string;
  publisher: string;
  price: string;
  coverUrl: string | null;
  body: PostContent[];
};

function paragraph(key: string, text: string): PortableTextBlock {
  return {
    _type: 'block',
    _key: key,
    style: 'normal',
    markDefs: [],
    children: [{ _type: 'span', _key: `${key}-span`, text, marks: [] }],
  };
}

function picture(key: string, url: string, alt: string): PostImage {
  return { _type: 'image', _key: key, url, alt };
}

const localPosts: Post[] = [
  {
    title: 'Beispiel: So kann ein Beitrag aussehen',
    slug: 'beispiel-beitrag',
    date: '2026-11-28',
    kind: 'beitrag',
    age: '',
    group: 'erwachsene',
    author: '',
    publisher: '',
    price: '',
    coverUrl: null,
    body: [
      paragraph(
        'beispiel-1',
        'Dies ist nur ein Beispiel, kein Text von Andrea. Ein Beitrag ist eine normale Seite: Datum, Überschrift und der Text darunter.',
      ),
      paragraph(
        'beispiel-2',
        'Ein Foto kann mitten im Text stehen. Im Studio setzt sie den Cursor zwischen zwei Absätze und fügt das Bild dort ein.',
      ),
      picture('beispiel-bild-1', '/angebote/kitas-right.jpg', 'Ein Buch auf einem Holztisch'),
      paragraph(
        'beispiel-3',
        'Danach geht der Text weiter. Sie kann über ein Angebot schreiben, zum Beispiel eine Fortbildung oder einen Lesekreis, und so viele Fotos einfügen, wie sie möchte.',
      ),
      picture('beispiel-bild-2', '/angebote/sekundarstufe-left.jpg', 'Ein langes Bücherregal'),
    ],
  },
];

const postsQuery = defineQuery(`*[_type == "beitrag" && defined(slug.current)] | order(date desc) {
  title,
  "slug": slug.current,
  date,
  kind,
  age,
  group,
  author,
  publisher,
  price,
  "coverUrl": cover.asset->url,
  "previewUrl": coalesce(cover.asset->url, body[_type == "image"][0].asset->url),
  body
}`);

const postQuery = defineQuery(`*[_type == "beitrag" && slug.current == $slug][0] {
  title,
  "slug": slug.current,
  date,
  kind,
  age,
  group,
  author,
  publisher,
  price,
  "coverUrl": cover.asset->url,
  body
}`);

function asPost(value: Post): Post {
  return {
    ...value,
    age: value.age ?? '',
    group: value.group ?? 'erwachsene',
    author: value.author ?? '',
    publisher: value.publisher ?? '',
    price: value.price ?? '',
    coverUrl: value.coverUrl ?? null,
    body: value.body ?? [],
  };
}

export async function getPosts() {
  if (!client) return localPosts;
  const posts = await client.fetch<Post[]>(postsQuery);
  return posts.map(asPost);
}

export async function getPost(slug: string) {
  if (!client) return localPosts.find((post) => post.slug === slug) ?? null;
  const post = await client.fetch<Post | null>(postQuery, { slug });
  return post ? asPost(post) : null;
}

export function formatDate(iso: string) {
  const date = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function excerpt(body: PostContent[]) {
  for (const block of body) {
    if (block._type !== 'block' || !('children' in block) || !Array.isArray(block.children)) continue;
    const text = block.children
      .map((child) => (child && typeof child === 'object' && 'text' in child && typeof child.text === 'string' ? child.text : ''))
      .join('');
    if (!text) continue;
    if (text.length <= 160) return text;
    return `${text.slice(0, 160).replace(/\s+\S*$/, '')}…`;
  }
  return '';
}

export function previewImage(post: Post & { previewUrl?: string | null }) {
  if (post.previewUrl) return post.previewUrl;
  if (post.coverUrl) return post.coverUrl;
  for (const block of post.body) {
    if (block._type !== 'image') continue;
    if ('url' in block && typeof block.url === 'string') return block.url;
  }
  return null;
}
