import React from 'react';

interface ToolbarProps {
  onAddImage: () => void;
  onAddText: () => void;
  onAddEmoji: () => void;
  onExport: () => void;
  onClearBoard: () => void;
  onChangeBackground: () => void;
  elementCount: number;
}

const Toolbar: React.FC<ToolbarProps> = ({
  onAddImage,
  onAddText,
  onAddEmoji,
  onExport,
  onClearBoard,
  onChangeBackground,
  elementCount,
}) => {
  return (
    <div className="glass-effect rounded-2xl p-4 cute-shadow">
      <div className="flex flex-col gap-3">
        <h2 className="text-lg font-semibold text-gray-800 font-cute text-center mb-2">
          Toolbox 🎨
        </h2>
        
        <button
          onClick={onAddImage}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-xl hover:from-pink-500 hover:to-pink-600 transition-all hover:scale-105 transform"
        >
          <span className="text-xl">🖼️</span>
          <span className="font-medium">Add Image</span>
        </button>

        <button
          onClick={onAddText}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-xl hover:from-purple-500 hover:to-purple-600 transition-all hover:scale-105 transform"
        >
          <span className="text-xl">✏️</span>
          <span className="font-medium">Add Text</span>
        </button>

        <button
          onClick={onAddEmoji}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-yellow-400 to-orange-400 text-white rounded-xl hover:from-yellow-500 hover:to-orange-500 transition-all hover:scale-105 transform"
        >
          <span className="text-xl">😊</span>
          <span className="font-medium">Add Emoji</span>
        </button>

        <button
          onClick={onChangeBackground}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-teal-400 to-cyan-400 text-white rounded-xl hover:from-teal-500 hover:to-cyan-500 transition-all hover:scale-105 transform"
        >
          <span className="text-xl">🎨</span>
          <span className="font-medium">Background</span>
        </button>

        <div className="border-t border-gray-200 my-2"></div>

        <button
          onClick={onExport}
          disabled={elementCount === 0}
          className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-xl hover:from-green-500 hover:to-emerald-600 transition-all hover:scale-105 transform disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
        >
          <span className="text-xl">📥</span>
          <span className="font-medium">Export</span>
        </button>

        <button
          onClick={onClearBoard}
          disabled={elementCount === 0}
          className="flex items-center gap-3 px-4 py-3 bg-gray-100 text-gray-600 rounded-xl hover:bg-red-50 hover:text-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span className="text-xl">🗑️</span>
          <span className="font-medium">Clear All</span>
        </button>

        <div className="text-center text-sm text-gray-500 mt-2">
          {elementCount} item{elementCount !== 1 ? 's' : ''} on board
        </div>
      </div>
    </div>
  );
};

export default Toolbar;
