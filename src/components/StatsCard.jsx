import { TrendingUp, Target, Award } from 'lucide-react';

export default function StatsCard({ stats }) {
  const defaultStats = {
    weeklyAverage: 2200,
    streak: 5,
    totalThisWeek: 15400
  };

  const currentStats = stats || defaultStats;

  return (
    <div className="card">
      <h4 className="font-semibold text-text-primary mb-4">Your Progress</h4>
      
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="p-3 bg-primary/10 rounded-full w-fit mx-auto mb-2">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <div className="text-lg font-semibold text-text-primary">
            {currentStats.weeklyAverage}ml
          </div>
          <div className="text-xs text-text-secondary">Weekly Avg</div>
        </div>
        
        <div className="text-center">
          <div className="p-3 bg-accent/10 rounded-full w-fit mx-auto mb-2">
            <Award className="w-5 h-5 text-accent" />
          </div>
          <div className="text-lg font-semibold text-text-primary">
            {currentStats.streak} days
          </div>
          <div className="text-xs text-text-secondary">Streak</div>
        </div>
        
        <div className="text-center">
          <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-2">
            <Target className="w-5 h-5 text-blue-600" />
          </div>
          <div className="text-lg font-semibold text-text-primary">
            {(currentStats.totalThisWeek / 1000).toFixed(1)}L
          </div>
          <div className="text-xs text-text-secondary">This Week</div>
        </div>
      </div>
    </div>
  );
}
