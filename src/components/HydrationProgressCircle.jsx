import { Droplets } from 'lucide-react';

export default function HydrationProgressCircle({ progress = 65, goal = 2500, current = 1625 }) {
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <div className="relative">
        <svg
          className="transform -rotate-90"
          width="200"
          height="200"
          viewBox="0 0 200 200"
        >
          {/* Background circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="hsl(210, 30%, 95%)"
            strokeWidth="8"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="100"
            cy="100"
            r={radius}
            stroke="hsl(210, 80%, 50%)"
            strokeWidth="8"
            fill="none"
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className="transition-all duration-500 ease-out"
          />
        </svg>
        
        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="flex items-center gap-2 mb-1">
            <Droplets className="w-6 h-6 text-primary" />
            <span className="text-2xl font-semibold text-text-primary">
              {current}ml
            </span>
          </div>
          <div className="text-sm text-text-secondary">
            of {goal}ml
          </div>
          <div className="text-lg font-semibold text-primary mt-1">
            {progress}%
          </div>
        </div>
      </div>
    </div>
  );
}
