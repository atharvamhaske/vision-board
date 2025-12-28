import React from 'react';
import { CUTE_EMOJIS } from '../types';

interface EmojiPickerProps {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}

const EmojiPicker: React.FC<EmojiPickerProps> = ({ onSelect, onClose }) => {
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 cute-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800 font-cute">Pick an Emoji ✨</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>
        
        <div className="grid grid-cols-8 gap-2 max-h-64 overflow-y-auto">
          {CUTE_EMOJIS.map((emoji, index) => (
            <button
              key={index}
              className="text-2xl p-2 hover:bg-pink-50 rounded-lg transition-colors hover:scale-110 transform"
              onClick={() => {
                onSelect(emoji);
                onClose();
              }}
            >
              {emoji}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmojiPicker;
