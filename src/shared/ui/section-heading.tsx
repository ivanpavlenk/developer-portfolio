type SectionHeadingProps = {
  id: string;
  title: string;
};

export function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <div className="flex items-center gap-6 sm:gap-10">
      <h2
        id={id}
        className="min-w-0 text-content-heading uppercase font-bold tracking-tight text-text"
      >
        {title}
      </h2>
      <div className="relative h-px min-w-6 flex-1 bg-secondary/45" aria-hidden="true">
        <span className="absolute top-1/2 right-0 h-6 w-[3px] -translate-y-1/2 bg-secondary" />
      </div>
    </div>
  );
}
