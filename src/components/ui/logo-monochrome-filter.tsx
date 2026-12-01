export function LogoMonochromeFilter(): React.JSX.Element {
  const tableValues = "1 1 1 1 1 1 1 1 1 0";

  return (
    <svg
      aria-hidden="true"
      className="logo-filter-definition"
      focusable="false"
    >
      <filter colorInterpolationFilters="sRGB" id="logo-monochrome">
        <feColorMatrix
          type="matrix"
          values="0.333 0.333 0.333 0 0
                  0.333 0.333 0.333 0 0
                  0.333 0.333 0.333 0 0
                  0 0 0 1 0"
        />
        <feComponentTransfer>
          <feFuncR tableValues={tableValues} type="discrete" />
          <feFuncG tableValues={tableValues} type="discrete" />
          <feFuncB tableValues={tableValues} type="discrete" />
        </feComponentTransfer>
      </filter>
    </svg>
  );
}
