import content from './content.json';

type Part = string | { href: string; text: string };
type Block = { tag: 'p' | 'h2'; parts: Part[] };

const blocks = content as Block[];

function Parts({ parts }: { parts: Part[] }) {
  return parts.map((part, index) =>
    typeof part === 'string' ? (
      <span key={index} className="whitespace-pre-line">
        {part}
      </span>
    ) : (
      <a key={index} href={part.href} className="underline">
        {part.text}
      </a>
    ),
  );
}

export default function Datenschutz() {
  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-16 text-left">
      <h1 className="mx-auto w-fit border-b border-[#d2a55e] pb-2 text-center font-serif text-4xl">
        Datenschutzerklärung
      </h1>
      <div className="mt-12 space-y-4 text-stone-700 leading-relaxed">
        {blocks.map((block, index) =>
          block.tag === 'h2' ? (
            <h2 key={index} className="mt-10 w-fit border-b border-[#c4a574] pb-1 font-serif text-2xl text-stone-900">
              <Parts parts={block.parts} />
            </h2>
          ) : (
            <p key={index}>
              <Parts parts={block.parts} />
            </p>
          ),
        )}
      </div>
    </main>
  );
}
