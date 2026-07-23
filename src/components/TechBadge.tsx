export type TechBadgeColor = 'purple' | 'green' | 'blue';

const colorClasses: Record<TechBadgeColor, string> = {
  purple: 'bg-purple-600/20 text-purple-300 border-purple-500/30',
  green: 'bg-green-600/20 text-green-300 border-green-500/30',
  blue: 'bg-blue-600/20 text-blue-300 border-blue-500/30',
};

interface TechBadgeListProps {
  technologies: string[];
  color: TechBadgeColor;
}

const TechBadgeList = ({ technologies, color }: TechBadgeListProps) => {
  return (
    <>
      {technologies.map((tech, index) => (
        <span
          key={index}
          className={`px-3 py-1 rounded-full text-sm border ${colorClasses[color]}`}
        >
          {tech}
        </span>
      ))}
    </>
  );
};

export default TechBadgeList;
