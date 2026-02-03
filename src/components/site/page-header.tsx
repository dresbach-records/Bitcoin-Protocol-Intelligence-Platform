interface PageHeaderProps {
  title: string;
  subtitle: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="space-y-4 text-center">
      <h1 className="text-4xl font-bold tracking-tighter text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mx-auto max-w-3xl text-lg text-muted-foreground md:text-xl">
        {subtitle}
      </p>
    </div>
  );
}
