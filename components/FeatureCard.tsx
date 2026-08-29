import { Card, IconTile } from '@/components/ui/Card';
import { iconMap, type IconName } from '@/components/icons';

type FeatureCardProps = {
  icon: IconName;
  title: string;
  description: string;
};

export function FeatureCard({ icon, title, description }: FeatureCardProps) {
  const Icon = iconMap[icon];

  return (
    <Card padding="lg" interactive className="flex h-full flex-col gap-4">
      <IconTile>
        <Icon className="h-5 w-5" />
      </IconTile>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg">{title}</h3>
        <p className="text-pretty text-[0.9375rem] leading-relaxed text-ink-soft">{description}</p>
      </div>
    </Card>
  );
}
