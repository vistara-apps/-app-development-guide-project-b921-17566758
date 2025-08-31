import { Calendar, Target, Zap } from 'lucide-react';

export default function DailyGoalCard({ goal = 2500, activityLevel = 'moderate' }) {
  const getActivityIcon = (level) => {
    switch (level) {
      case 'active':
        return <Zap className="w-5 h-5 text-yellow-500" />;
      case 'moderate':
        return <Target className="w-5 h-5 text-blue-500" />;
      default:
        return <Calendar className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <div className="card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-heading">Today's Goal</h3>
        {getActivityIcon(activityLevel)}
      </div>
      
      <div className="text-center">
        <div className="text-4xl font-bold text-primary mb-2">
          {goal.toLocaleString()}ml
        </div>
        <p className="text-text-secondary">
          Based on your {activityLevel} activity level and current weather
        </p>
      </div>
      
      <div className="mt-4 p-3 bg-primary/5 rounded-md">
        <div className="flex items-center gap-2 text-sm">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <span className="text-text-secondary">
            Adjusted for today's conditions
          </span>
        </div>
      </div>
    </div>
  );
}
