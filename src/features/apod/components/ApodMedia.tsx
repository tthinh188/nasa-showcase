import type { ApodResponse } from "../types";

type ApodMediaProps = {
  apod: ApodResponse;
  onImageClick: () => void;
};

export function ApodMedia({ apod, onImageClick }: ApodMediaProps) {
  if (apod.media_type === 'video') {
    return (
      <iframe
        src={apod.url}
        title={apod.title}
        className="aspect-video w-full"
        allowFullScreen
      />
    );
  }

  return (
    <button onClick={onImageClick} className="group relative block w-full">
      <img
        src={apod.url}
        alt={apod.title}
        className="max-h-[680px] w-full object-cover transition duration-500 group-hover:scale-[1.02]"
      />

      <span className="absolute bottom-5 right-5 rounded-full bg-black/60 px-4 py-2 text-sm font-bold backdrop-blur">
        Click to expand
      </span>
    </button>
  );
}