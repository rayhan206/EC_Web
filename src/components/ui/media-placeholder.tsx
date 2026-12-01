import { ImageSquare } from "@phosphor-icons/react/dist/ssr";

type MediaPlaceholderProps = {
  label: string;
  guidance: string;
  className?: string;
};

export function MediaPlaceholder({
  label,
  guidance,
  className = "",
}: MediaPlaceholderProps): React.JSX.Element {
  return (
    <div
      aria-label={`${label}. Media placeholder awaiting approved content.`}
      className={`media-placeholder ${className}`}
      role="img"
    >
      <ImageSquare aria-hidden="true" size={27} weight="light" />
      <div>
        <p className="font-medium text-white/80">{label}</p>
        <p className="mt-2 text-xs tracking-[0.1em] text-white/40 uppercase">
          {guidance}
        </p>
      </div>
    </div>
  );
}
