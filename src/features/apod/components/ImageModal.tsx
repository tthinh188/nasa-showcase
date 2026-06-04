import type { ApodResponse } from "../types";

type ImageModalProps = {
  apod: ApodResponse;
  onClose: () => void;
};

export function ImageModal({ apod, onClose }: ImageModalProps) {
  if (apod.media_type !== 'image') {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6">
      <button
        onClick={onClose}
        className="absolute right-6 top-6 rounded-full bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/20"
      >
        Close
      </button>

      <img
        src={apod.hdurl || apod.url}
        alt={apod.title}
        className="max-h-full max-w-full rounded-2xl object-contain"
      />
    </div>
  );
}