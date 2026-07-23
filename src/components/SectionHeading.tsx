import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  title: string;
  highlight: string;
  highlightColor: string;
  gradient: string;
  subtitle?: string;
  className?: string;
  dividerClassName?: string;
}

const SectionHeading = ({
  title,
  highlight,
  highlightColor,
  gradient,
  subtitle,
  className,
  dividerClassName,
}: SectionHeadingProps) => {
  return (
    <div className={cn('text-center mb-16', className)}>
      <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
        {title} <span className={highlightColor}>{highlight}</span>
      </h2>
      <div
        className={cn(
          'w-24 h-1 bg-gradient-to-r mx-auto rounded-full',
          gradient,
          dividerClassName,
        )}
      ></div>
      {subtitle && (
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">{subtitle}</p>
      )}
    </div>
  );
};

export default SectionHeading;
