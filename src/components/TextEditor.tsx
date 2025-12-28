import React, { useState } from 'react';
import { FONT_OPTIONS, COLOR_OPTIONS } from '../types';

interface TextEditorProps {
  onAdd: (text: string, style: { fontSize: number; fontFamily: string; color: string; fontWeight: string }) => void;
  onClose: () => void;
}

const TextEditor: React.FC<TextEditorProps> = ({ onAdd, onClose }) => {
  const [text, setText] = useState('');
  const [fontSize, setFontSize] = useState(32);
  const [fontFamily, setFontFamily] = useState('Quicksand, sans-serif');
  const [color, setColor] = useState('#000000');
  const [fontWeight, setFontWeight] = useState('normal');

  const handleSubmit = () => {
    if (text.trim()) {
      onAdd(text, { fontSize, fontFamily, color, fontWeight });
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-lg w-full mx-4 cute-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-semibold text-gray-800 font-cute">Add Text 💬</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type your inspiring text..."
          className="w-full p-4 border-2 border-pink-200 rounded-xl focus:border-pink-400 focus:outline-none resize-none h-24 mb-4"
          style={{ fontFamily, fontSize: Math.min(fontSize, 24), color, fontWeight }}
        />

        <div className="space-y-4">
          {/* Font Family */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Font Style</label>
            <div className="flex flex-wrap gap-2">
              {FONT_OPTIONS.map((font) => (
                <button
                  key={font.name}
                  onClick={() => setFontFamily(font.value)}
                  className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                    fontFamily === font.value
                      ? 'bg-pink-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-pink-100'
                  }`}
                  style={{ fontFamily: font.value }}
                >
                  {font.name}
                </button>
              ))}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Size: {fontSize}px
            </label>
            <input
              type="range"
              min="16"
              max="72"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="w-full accent-pink-500"
            />
          </div>

          {/* Font Weight */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Weight</label>
            <div className="flex gap-2">
              {['normal', 'bold'].map((weight) => (
                <button
                  key={weight}
                  onClick={() => setFontWeight(weight)}
                  className={`px-4 py-1.5 rounded-full text-sm transition-all capitalize ${
                    fontWeight === weight
                      ? 'bg-pink-500 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-pink-100'
                  }`}
                  style={{ fontWeight: weight }}
                >
                  {weight}
                </button>
              ))}
            </div>
          </div>

          {/* Colors */}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">Color</label>
            <div className="flex flex-wrap gap-2">
              {COLOR_OPTIONS.map((c) => (
                <button
                  key={c}
                  onClick={() => setColor(c)}
                  className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                    color === c ? 'ring-2 ring-offset-2 ring-pink-400' : ''
                  }`}
                  style={{ backgroundColor: c, border: c === '#FFFFFF' ? '1px solid #e5e7eb' : 'none' }}
                />
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!text.trim()}
          className="w-full mt-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Add to Board ✨
        </button>
      </div>
    </div>
  );
};

export default TextEditor;
