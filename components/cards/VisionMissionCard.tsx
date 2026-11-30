import { StatementCard } from "@/components/cards/StatementCard";
import { company } from "@/data/company";

type Props = { className?: string };

export function VisionCard({ className = "" }: Props) {
  return (
    <StatementCard
      number="01"
      label="Our Vision"
      text={company.vision}
      className={className}
    />
  );
}

export function MissionCard({ className = "" }: Props) {
  return (
    <StatementCard
      number="02"
      label="Our Mission"
      text={company.mission}
      className={className}
    />
  );
}
