import type { PortableTextBlock } from '@portabletext/types';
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
  {
    title: 'Die Prinzessin, die auszog, den Prinzen zu retten',
    slug: 'die-prinzessin-die-auszog-den-prinzen-zu-retten',
    date: '2024-03-01',
    kind: 'buch',
    age: 'Ab 8 Jahren',
    group: 'kinder',
    author: 'Eva Rottmann',
    publisher: 'Jacoby und Stuart',
    price: '12€',
    coverUrl: '/Rotmann.jpg',
    body: [
      paragraph(
        'prinzessin-1',
        '„Es war einmal eine Prinzessin. Die wohnte in einem Schloss. Wo auch sonst. Wir sind ja hier in einem Märchen. Gewisse Dinge sind in einem Märchen IMMER gleich. Das Schloss steht IMMER auf einem grünen Hügel…“ So beginnt diese feine Geschichte von Eva Rottmann, in der sie die Märchenverhältnisse etwas auf den Kopf stellt! Als nämlich gerade der Prinz seiner Braut gestanden hat, dass er Angst vor „der Sache mit dem Drachen“ hat, steht auch dieser schon etwas wacklig und altersschwach im Thronsaal. Da auch seine Augen nicht mehr so gut sind, verwechselt er die mutige Prinzessin mit dem ängstlichen, kreischenden Prinzen und entführt diesen.',
      ),
      paragraph(
        'prinzessin-2',
        'Es muss nicht IMMER alles so bleiben, wie es mal war! Verhältnisse können sich ändern, das zeigt Eva Rottmann mit einer gehörigen Portion Humor, sehr passend illustriert von Claire Lenkova.',
      ),
    ],
  },
  {
    title: 'Wie ein leuchtender Stern',
    slug: 'wie-ein-leuchtender-stern',
    date: '2024-02-01',
    kind: 'buch',
    age: 'Junge Erwachsene',
    group: 'jugend',
    author: 'Tahereh Mafi',
    publisher: 'Sauerländer Verlag',
    price: '16€',
    coverUrl: '/mafi.jpg',
    body: [
      paragraph(
        'stern-1',
        'Eine Kleinstadt in den USA: Shadi erlebt als Muslima viele Formen der Diskriminierung. Als auch noch ihr geliebter Bruder bei einem Unfall stirbt, werden die Zustände in ihrer Familie ebenfalls für Shadi unerträglich. Und auch die Beziehung zu ihrer besten Freundin ist getrübt, da diese eifersüchtig ist und befürchtet, dass Shadi in ihren Bruder Ali verliebt ist.',
      ),
      paragraph(
        'stern-2',
        'Eine mitreißende Liebesgeschichte, ein aufwühlender Roman über Ausgrenzung und Trauer, Freundschaft und Familie!',
      ),
    ],
  },
  {
    title: 'Dinge, die so nicht bleiben können',
    slug: 'dinge-die-so-nicht-bleiben-koennen',
    date: '2024-01-01',
    kind: 'buch',
    age: 'Junge Erwachsene',
    group: 'jugend',
    author: 'Michael Gerard Bauer',
    publisher: 'Hanser Verlag',
    price: '15€',
    coverUrl: '/bauer.jpg',
    body: [
      paragraph(
        'dinge-1',
        'Tag der offenen Tür an einer Uni. Sebastian lernt dort die äußerst schlagfertige und auch etwas schräge Frida kennen. Ein Feuerwerk an witzigen Dialogen und Situationskomik fängt uns als Leser:in ein, um uns dann mit Sebastian, Frida und Tolly auf die Frage zusteuern zu lassen, wieviel meiner Geschichte, meiner Geheimnisse gebe ich preis?',
      ),
      paragraph(
        'dinge-2',
        'Humor und Tiefgang, eine seltene Mischung im Jugendbuch, wie gut, dass es den australischen Autor Michael Gerard Bauer gibt. Auch sehr empfehlenswert von ihm ist „Nennt mich nicht Ismael“ zum Thema Mobbing.',
      ),
    ],
  },
];

const postsQuery = `*[_type == "beitrag" && defined(slug.current)] | order(date desc) {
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
}`;

const postQuery = `*[_type == "beitrag" && slug.current == $slug][0] {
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
}`;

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
