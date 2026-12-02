import { PortableText, type PortableTextComponents } from 'next-sanity';
import { Image } from 'next-sanity/image';
import { dataset, projectId } from '../../sanity/client';
import type { PostContent } from './posts';

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mt-6 leading-relaxed">{children}</p>,
  },
  types: {
    image: ({ value }) => {
      const alt = typeof value?.alt === 'string' ? value.alt : '';
      if (typeof value?.url === 'string') {
        return <img src={value.url} alt={alt} className="mx-auto mt-6 h-auto w-full max-w-md" />;
      }
      if (!value?.asset || !projectId) return null;
      return (
        <Image
          src={value}
          projectId={projectId}
          dataset={dataset}
          alt={typeof value.alt === 'string' ? value.alt : ''}
          width={900}
          className="mx-auto mt-6 h-auto w-full max-w-md"
        />
      );
    },
  },
};

export function PostBody({ value }: { value: PostContent[] }) {
  return <PortableText value={value} components={components} />;
}
