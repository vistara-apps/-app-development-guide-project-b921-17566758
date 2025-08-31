import { useState } from 'react';
import Header from './components/Header';
import HydrationProgressCircle from './components/HydrationProgressCircle';
import WaterIntakeCard from './components/WaterIntakeCard';
import AICoachCard from './components/AICoachCard';
import WeatherCard from './components/WeatherCard';
import StatsCard from './components/StatsCard';
import DailyGoalCard from './components/DailyGoalCard';

function App() {
  const [hydrationData, setHydrationData] = useState({
    current: 1625,
    goal: 2500,
    progress: 65
  });

  const [isAIListening, setIsAIListening] = useState(false);

  const handleAddWater = (amount) => {
    setHydrationData(prev => {
      const newCurrent = prev.current + amount;
      const newProgress = Math.round((newCurrent / prev.goal) * 100);
      return {
        ...prev,
        current: Math.min(newCurrent, prev.goal),
        progress: Math.min(newProgress, 100)
      };
    });

    // Simulate AI response
    if (Math.random() > 0.7) {
      setIsAIListening(true);
      setTimeout(() => setIsAIListening(false), 2000);
    }
  };

  const handleSubtractWater = (amount) => {
    setHydrationData(prev => {
      const newCurrent = Math.max(prev.current - amount, 0);
      const newProgress = Math.round((newCurrent / prev.goal) * 100);
      return {
        ...prev,
        current: newCurrent,
        progress: newProgress
      };
    });
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-1 space-y-6">
            <DailyGoalCard />
            <WeatherCard />
            <StatsCard />
          </div>
          
          {/* Center Column */}
          <div className="lg:col-span-1 space-y-6">
            <div className="card text-center">
              <h2 className="text-heading mb-6">Today's Progress</h2>
              <HydrationProgressCircle
                progress={hydrationData.progress}
                goal={hydrationData.goal}
                current={hydrationData.current}
              />
              
              <div className="mt-6 flex justify-center gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent">
                    {hydrationData.goal - hydrationData.current}ml
                  </div>
                  <div className="text-sm text-text-secondary">to go</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">
                    {Math.max(0, Math.ceil((hydrationData.goal - hydrationData.current) / 250))}
                  </div>
                  <div className="text-sm text-text-secondary">glasses left</div>
                </div>
              </div>
            </div>
            
            <WaterIntakeCard 
              onAddWater={handleAddWater}
              onSubtractWater={handleSubtractWater}
            />
          </div>
          
          {/* Right Column */}
          <div className="lg:col-span-1 space-y-6">
            <AICoachCard isListening={isAIListening} />
            
            <div className="card">
              <h4 className="font-semibold text-text-primary mb-4">Recent Activity</h4>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-text-secondary">Added 250ml</span>
                  <span className="text-sm text-text-secondary">2 min ago</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-text-secondary">Added 500ml</span>
                  <span className="text-sm text-text-secondary">1 hour ago</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-text-secondary">Goal adjusted +300ml</span>
                  <span className="text-sm text-text-secondary">3 hours ago</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-text-secondary">Added 750ml</span>
                  <span className="text-sm text-text-secondary">5 hours ago</span>
                </div>
              </div>
            </div>
            
            <div className="card">
              <h4 className="font-semibold text-text-primary mb-4">Quick Actions</h4>
              <div className="space-y-2">
                <button className="w-full btn-secondary text-left">
                  Set custom reminder
                </button>
                <button className="w-full btn-secondary text-left">
                  Update activity level
                </button>
                <button className="w-full btn-secondary text-left">
                  View weekly report
                </button>
                <button className="w-full btn-primary text-center">
                  Upgrade to Premium
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
