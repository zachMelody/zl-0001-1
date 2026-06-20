import React from 'react';
import { Gauge } from 'lucide-react';
import { MIN_STREAM_SPEED, MAX_STREAM_SPEED } from '../../utils/constants';

interface SpeedControlProps {
  speed: number;
  onSpeedChange: (speed: number) => void;
  disabled?: boolean;
}

const SpeedControl: React.FC<SpeedControlProps> = ({ speed, onSpeedChange, disabled }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);
    onSpeedChange(value);
  };

  const speedLabel = speed <= 10 ? '快' : speed <= 25 ? '中' : '慢';

  return (
    <div className="flex items-center gap-3 px-4 py-2 bg-gray-800/50 rounded-lg">
      <Gauge className="w-4 h-4 text-gray-400" />
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-400 whitespace-nowrap">速度:</span>
        <input
          type="range"
          min={MIN_STREAM_SPEED}
          max={MAX_STREAM_SPEED}
          value={speed}
          onChange={handleChange}
          disabled={disabled}
          className="w-24 h-1.5 bg-gray-700 rounded-lg appearance-none cursor-pointer
                     disabled:opacity-50 disabled:cursor-not-allowed
                     [&::-webkit-slider-thumb]:appearance-none
                     [&::-webkit-slider-thumb]:w-3.5
                     [&::-webkit-slider-thumb]:h-3.5
                     [&::-webkit-slider-thumb]:bg-green-500
                     [&::-webkit-slider-thumb]:rounded-full
                     [&::-webkit-slider-thumb]:cursor-pointer
                     [&::-webkit-slider-thumb]:hover:bg-green-400
                     [&::-webkit-slider-thumb]:transition-colors"
        />
        <span className="text-xs font-medium text-green-400 w-8">{speedLabel}</span>
      </div>
    </div>
  );
};

export default SpeedControl;
