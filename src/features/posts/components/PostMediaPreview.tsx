import type { CSSProperties } from 'react';
import { Image, Video } from 'lucide-react';
import type { ManagedPostMedia } from '@/features/posts/types';

type PostMediaPreviewProps = {
  media: ManagedPostMedia;
  variant?: 'thumbnail' | 'detail';
};

export function PostMediaPreview({ media, variant = 'thumbnail' }: PostMediaPreviewProps) {
  const isDetail = variant === 'detail';
  const previewUrl = isDetail ? media.url || media.thumbnailUrl : media.thumbnailUrl || media.url;
  const isVideo = media.type === 'video';
  const isImage = media.type === 'image' || !isVideo;
  const detailFrameStyle: CSSProperties = {
    aspectRatio: media.width && media.height ? `${media.width} / ${media.height}` : '1 / 1',
  };

  if (isDetail) {
    return (
      <figure className="overflow-hidden rounded-lg border border-stone-200 bg-stone-950">
        <div className="relative flex max-h-[560px] min-h-[280px] w-full items-center justify-center" style={detailFrameStyle}>
          {previewUrl ? (
            isVideo ? (
              <video
                className="h-full w-full object-contain"
                controls
                height={media.height ?? undefined}
                poster={media.thumbnailUrl ?? undefined}
                preload="metadata"
                src={media.url}
                width={media.width ?? undefined}
              />
            ) : (
              <img
                alt="Post media preview"
                className="h-full w-full object-contain"
                height={media.height ?? undefined}
                src={previewUrl}
                width={media.width ?? undefined}
              />
            )
          ) : (
            <div className="grid h-full w-full place-items-center text-stone-400">
              {isImage ? <Image size={28} /> : <Video size={28} />}
            </div>
          )}
          <span className="absolute bottom-3 left-3 rounded bg-stone-950/80 px-2.5 py-1 text-xs font-semibold text-white">
            {isVideo ? 'VID' : 'IMG'}
          </span>
        </div>
        <figcaption className="flex flex-wrap items-center justify-between gap-2 bg-white px-4 py-3 text-xs text-stone-500">
          <span className="font-mono text-stone-700">{media.id}</span>
          <span>{media.width && media.height ? `${media.width} x ${media.height}px` : 'Chưa có kích thước'}</span>
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="relative h-16 w-12 overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
      {previewUrl ? (
        isVideo && !media.thumbnailUrl ? (
          <video className="h-full w-full object-cover" muted playsInline preload="metadata" src={media.url} />
        ) : (
          <img alt="Post media preview" className="h-full w-full object-cover" loading="lazy" src={previewUrl} />
        )
      ) : (
        <div className="grid h-full w-full place-items-center text-stone-500">
          {isImage ? <Image size={18} /> : <Video size={18} />}
        </div>
      )}
      <span className="absolute bottom-1 left-1 rounded bg-stone-950/80 px-1.5 py-0.5 text-[10px] font-semibold text-white">
        {isVideo ? 'VID' : 'IMG'}
      </span>
    </div>
  );
}
