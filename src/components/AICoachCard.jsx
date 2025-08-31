import { MessageCircle, Bot } from 'lucide-react';

export default function AICoachCard({ isListening = false }) {
  const tips = [
    "You're doing great! 💧 Keep up the hydration momentum.",
    "Try drinking a glass of water before each meal.",
    "The weather is warm today - increase your intake by 200ml.",
    "Great job staying consistent this week! 🎉"
  ];

  const currentTip = tips[Math.floor(Math.random() * tips.length)];

  return (
    <div className="card">
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-full ${isListening ? 'bg-accent animate-pulse-ring' : 'bg-primary/10'}`}>
          <Bot className={`w-5 h-5 ${isListening ? 'text-white' : 'text-primary'}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h4 className="font-semibold text-text-primary">HydroAI Coach</h4>
            {isListening && (
              <span className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full">
                Listening...
              </span>
            )}
          </div>
          
          <p className="text-body text-text-secondary mb-3">
            {currentTip}
          </p>
          
          <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors duration-250">
            <MessageCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Ask for tips</span>
          </button>
        </div>
      </div>
    </div>
  );
}
