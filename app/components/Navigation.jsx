const fontFamily =
  "var(--font-primary, 'Figma Sans VF', ui-sans-serif, system-ui, sans-serif)";

const labelStyle = {
  fontFamily,
  fontVariationSettings: '"wdth" 100',
};

const NAV_LINKS = ["Gallery", "Team", "News", "Careers"];

function NavButton({ children, variant = "accent", className = "", ...props }) {
  const isPrimary = variant === "primary";

  return (
    <button
      type="button"
      className={[
        "flex h-8 shrink-0 items-center justify-center border border-solid px-2 text-[16px] font-medium leading-[19.2px] tracking-[-0.2557px] text-pretty",
        isPrimary
          ? "w-[60px] border-transparent bg-black text-white"
          : "border-transparent bg-[#67ff7f] text-black outline-none focus:outline-none",
        className,
      ].join(" ")}
      style={labelStyle}
      {...props}
    >
      {children}
    </button>
  );
}

export default function Navigation() {
  return (
    <header
      className="pointer-events-auto fixed top-6 right-6 left-6 z-30 flex h-8 items-center justify-between"
      data-node-id="744:52010"
    >
      <div
        className="flex h-8 w-[166px] shrink-0 items-center overflow-hidden bg-black pl-4 pr-2"
        data-node-id="744:13217"
        data-name="Navigation - Figma Design Dept."
      >
        <p
          className="text-pretty text-[16px] font-medium leading-[19.2px] tracking-[-0.2557px] whitespace-nowrap text-white"
          data-node-id="744:13220"
          style={labelStyle}
        >
          Figma Design Dept.
        </p>
      </div>

      <nav
        className="flex shrink-0 items-center gap-2"
        data-node-id="744:51998"
        aria-label="Site"
      >
        {NAV_LINKS.map((label) => (
          <NavButton key={label} data-name="Button">
            {label}
          </NavButton>
        ))}
        <NavButton variant="primary" data-node-id="744:51999" data-name="Button">
          Apply
        </NavButton>
      </nav>
    </header>
  );
}