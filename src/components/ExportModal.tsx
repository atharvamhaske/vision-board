import React, { useState } from 'react';
import { toPng, toJpeg } from 'html-to-image';
import { saveAs } from 'file-saver';
import { EXPORT_FORMATS } from '../types';
import type { ExportFormat } from '../types';

interface ExportModalProps {
  boardRef: React.RefObject<HTMLDivElement | null>;
  onClose: () => void;
}

const ExportModal: React.FC<ExportModalProps> = ({ boardRef, onClose }) => {
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat>(EXPORT_FORMATS[0]);
  const [isExporting, setIsExporting] = useState(false);
  const [quality, setQuality] = useState<'png' | 'jpeg'>('png');

  const handleExport = async () => {
    if (!boardRef.current) return;
    
    setIsExporting(true);
    
    try {
      const board = boardRef.current;
      const originalWidth = board.offsetWidth;
      const originalHeight = board.offsetHeight;
      
      // Calculate scale factor
      const scaleX = selectedFormat.width / originalWidth;
      const scaleY = selectedFormat.height / originalHeight;
      const scale = Math.max(scaleX, scaleY);
      
      const options = {
        width: selectedFormat.width,
        height: selectedFormat.height,
        style: {
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          width: `${originalWidth}px`,
          height: `${originalHeight}px`,
        },
        quality: 1,
        pixelRatio: 1,
      };

      let dataUrl: string;
      
      if (quality === 'png') {
        dataUrl = await toPng(board, options);
      } else {
        dataUrl = await toJpeg(board, { ...options, quality: 0.95 });
      }
      
      const fileName = `vision-board-${selectedFormat.name}-${Date.now()}.${quality}`;
      saveAs(dataUrl, fileName);
      
      onClose();
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-2xl p-6 max-w-md w-full mx-4 cute-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-semibold text-gray-800 font-cute">Export Your Vision ✨</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Format Selection */}
        <div className="space-y-3 mb-6">
          <label className="block text-sm font-medium text-gray-600">Choose Format</label>
          {EXPORT_FORMATS.map((format) => (
            <button
              key={format.name}
              onClick={() => setSelectedFormat(format)}
              className={`w-full p-4 rounded-xl text-left transition-all ${
                selectedFormat.name === format.name
                  ? 'bg-gradient-to-r from-pink-100 to-purple-100 border-2 border-pink-400'
                  : 'bg-gray-50 border-2 border-transparent hover:border-pink-200'
              }`}
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-800">{format.label}</p>
                  <p className="text-sm text-gray-500">{format.description}</p>
                </div>
                {selectedFormat.name === format.name && (
                  <span className="text-pink-500 text-xl">✓</span>
                )}
              </div>
            </button>
          ))}
        </div>

        {/* Quality Selection */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-600 mb-2">File Type</label>
          <div className="flex gap-3">
            <button
              onClick={() => setQuality('png')}
              className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                quality === 'png'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-pink-100'
              }`}
            >
              PNG (Best Quality)
            </button>
            <button
              onClick={() => setQuality('jpeg')}
              className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                quality === 'jpeg'
                  ? 'bg-pink-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-pink-100'
              }`}
            >
              JPEG (Smaller Size)
            </button>
          </div>
        </div>

        <button
          onClick={handleExport}
          disabled={isExporting}
          className="w-full py-3 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-xl font-semibold hover:from-pink-600 hover:to-purple-600 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isExporting ? (
            <>
              <span className="animate-spin">⏳</span>
              Exporting...
            </>
          ) : (
            <>
              Download 📥
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default ExportModal;
