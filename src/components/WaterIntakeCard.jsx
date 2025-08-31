import { Plus, Minus } from 'lucide-react';

export default function WaterIntakeCard({ onAddWater, onSubtractWater }) {
  const quickAmounts = [250, 500, 750];

  return (
    <div className="card">
      <h3 className="text-heading mb-4">Log Water Intake</h3>
      
      {/* Quick add buttons */}
      <div className="flex gap-2 mb-4">
        {quickAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => onAddWater(amount)}
            className="flex-1 bg-primary/10 hover:bg-primary/20 text-primary px-4 py-3 rounded-md transition-all duration-250 font-medium"
          >
            +{amount}ml
          </button>
        ))}
      </div>

      {/* Manual input */}
      <div className="flex gap-2">
        <input
          type="number"
          placeholder="Custom amount (ml)"
          className="input-field flex-1"
          id="custom-amount"
        />
        <button
          onClick={() => {
            const input = document.getElementById('custom-amount');
            const amount = parseInt(input.value);
            if (amount > 0) {
              onAddWater(amount);
              input.value = '';
            }
          }}
          className="btn-primary px-4"
        >
          Add
        </button>
      </div>
    </div>
  );
}
