import React from 'react';

interface BackgroundPickerProps {
  currentBackground: string;
  onSelect: (background: string) => void;
  onClose: () => void;
}

const SOLID_COLORS = [
  '#FFFFFF', '#FFF1F2', '#FDF2F8', '#FCE7F3', '#FBCFE8',
  '#F5D0FE', '#E9D5FF', '#DDD6FE', '#C7D2FE', '#BFDBFE',
  '#BAE6FD', '#A5F3FC', '#99F6E4', '#A7F3D0', '#BBF7D0',
  '#D9F99D', '#FEF08A', '#FDE68A', '#FED7AA', '#FECACA',
];

const GRADIENTS = [
  'linear-gradient(135deg, #FFE4E6 0%, #E9D5FF 100%)',
  'linear-gradient(135deg, #FBCFE8 0%, #A5B4FC 100%)',
  'linear-gradient(135deg, #FDE68A 0%, #FECACA 100%)',
  'linear-gradient(135deg, #A7F3D0 0%, #BAE6FD 100%)',
  'linear-gradient(135deg, #DDD6FE 0%, #FBCFE8 100%)',
  'linear-gradient(135deg, #FED7AA 0%, #FDE68A 100%)',
  'linear-gradient(135deg, #99F6E4 0%, #A5F3FC 100%)',
  'linear-gradient(135deg, #FECACA 0%, #FED7AA 100%)',
  'linear-gradient(135deg, #C7D2FE 0%, #E9D5FF 100%)',
  'linear-gradient(135deg, #BBF7D0 0%, #A7F3D0 100%)',
  'linear-gradient(180deg, #FFE4E6 0%, #FFFFFF 100%)',
  'linear-gradient(180deg, #E9D5FF 0%, #FFFFFF 100%)',
];

const PATTERNS = [
  'radial-gradient(circle, #f9a8d4 1px, #FFF1F2 1px)',
  'radial-gradient(circle, #c4b5fd 1px, #F5F3FF 1px)',
  'radial-gradient(circle, #93c5fd 1px, #EFF6FF 1px)',
  'radial-gradient(circle, #86efac 1px, #F0FDF4 1px)',
];

const BackgroundPicker: React.FC<BackgroundPickerProps> = ({ currentBackground, onSelect, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-lg w-full mx-4 cute-shadow max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800 font-cute">Choose Background 🎨</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Solid Colors */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-600 mb-3">Solid Colors</h4>
          <div className="grid grid-cols-10 gap-2">
            {SOLID_COLORS.map((color) => (
              <button
                key={color}
                onClick={() => onSelect(color)}
                className={`w-8 h-8 rounded-lg transition-transform hover:scale-110 ${
                  currentBackground === color ? 'ring-2 ring-offset-2 ring-pink-400' : ''
                }`}
                style={{ 
                  backgroundColor: color,
                  border: color === '#FFFFFF' ? '1px solid #e5e7eb' : 'none'
                }}
              />
            ))}
          </div>
        </div>

        {/* Gradients */}
        <div className="mb-6">
          <h4 className="text-sm font-medium text-gray-600 mb-3">Gradients</h4>
          <div className="grid grid-cols-4 gap-3">
            {GRADIENTS.map((gradient, index) => (
              <button
                key={index}
                onClick={() => onSelect(gradient)}
                className={`h-16 rounded-xl transition-transform hover:scale-105 ${
                  currentBackground === gradient ? 'ring-2 ring-offset-2 ring-pink-400' : ''
                }`}
                style={{ background: gradient }}
              />
            ))}
          </div>
        </div>

        {/* Patterns */}
        <div>
          <h4 className="text-sm font-medium text-gray-600 mb-3">Patterns</h4>
          <div className="grid grid-cols-4 gap-3">
            {PATTERNS.map((pattern, index) => (
              <button
                key={index}
                onClick={() => onSelect(pattern)}
                className={`h-16 rounded-xl transition-transform hover:scale-105 ${
                  currentBackground === pattern ? 'ring-2 ring-offset-2 ring-pink-400' : ''
                }`}
                style={{ 
                  backgroundImage: pattern,
                  backgroundSize: pattern.includes('radial') ? '20px 20px' : 'cover'
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BackgroundPicker;
