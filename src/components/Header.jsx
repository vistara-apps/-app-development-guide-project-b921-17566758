import { Settings, User, Bell } from 'lucide-react';

export default function Header({ user }) {
  const defaultUser = {
    name: 'Alex',
    avatar: null
  };

  const currentUser = user || defaultUser;

  return (
    <header className="bg-surface border-b border-gray-100 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-lg">H</span>
          </div>
          <div>
            <h1 className="font-semibold text-text-primary">HydroHero</h1>
            <p className="text-sm text-text-secondary">Welcome back, {currentUser.name}!</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors duration-250">
            <Bell className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors duration-250">
            <Settings className="w-5 h-5 text-text-secondary" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors duration-250">
            <User className="w-5 h-5 text-text-secondary" />
          </button>
        </div>
      </div>
    </header>
  );
}
