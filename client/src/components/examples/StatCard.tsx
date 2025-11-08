import StatCard from '../StatCard';
import { Heart } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="p-8 bg-background">
      <StatCard
        title="Average Heart Rate"
        value="72 bpm"
        icon={Heart}
        iconColor="text-red-500"
        testId="stat-heart-rate"
      />
    </div>
  );
}
