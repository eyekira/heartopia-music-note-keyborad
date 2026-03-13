'use client';

interface ImagePreviewProps {
  previewUrl: string | null;
}

export function ImagePreview({ previewUrl }: ImagePreviewProps) {
  if (!previewUrl) {
    return <p className="text-sm text-slate-400">No image selected yet.</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border border-slate-700 bg-slate-900 p-2">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={previewUrl} alt="Uploaded numbered notation preview" className="max-h-72 w-full object-contain" />
    </div>
  );
}
