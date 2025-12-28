import { useState, useRef, useCallback } from 'react';
import type { BoardElement } from './types';
import DraggableElement from './components/DraggableElement';
import Toolbar from './components/Toolbar';
import EmojiPicker from './components/EmojiPicker';
import TextEditor from './components/TextEditor';
import ExportModal from './components/ExportModal';
import BackgroundPicker from './components/BackgroundPicker';

function App() {
  const [elements, setElements] = useState<BoardElement[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [showTextEditor, setShowTextEditor] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);
  const [showBackgroundPicker, setShowBackgroundPicker] = useState(false);
  const [background, setBackground] = useState('linear-gradient(135deg, #FFE4E6 0%, #E9D5FF 100%)');
  
  const boardRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const generateId = () => Math.random().toString(36).substr(2, 9);

  const handleAddImage = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = (event) => {
        const newElement: BoardElement = {
          id: generateId(),
          type: 'image',
          x: 50 + Math.random() * 100,
          y: 50 + Math.random() * 100,
          width: 200,
          height: 200,
          rotation: 0,
          content: event.target?.result as string,
        };
        setElements((prev) => [...prev, newElement]);
      };
      reader.readAsDataURL(file);
    });

    e.target.value = '';
  };

  const handleAddEmoji = (emoji: string) => {
    const newElement: BoardElement = {
      id: generateId(),
      type: 'emoji',
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 200,
      width: 80,
      height: 80,
      rotation: 0,
      content: emoji,
    };
    setElements((prev) => [...prev, newElement]);
  };

  const handleAddText = (text: string, style: { fontSize: number; fontFamily: string; color: string; fontWeight: string }) => {
    const newElement: BoardElement = {
      id: generateId(),
      type: 'text',
      x: 100 + Math.random() * 200,
      y: 100 + Math.random() * 200,
      width: 250,
      height: 100,
      rotation: 0,
      content: text,
      style,
    };
    setElements((prev) => [...prev, newElement]);
  };

  const handleUpdateElement = useCallback((id: string, updates: Partial<BoardElement>) => {
    setElements((prev) =>
      prev.map((el) => (el.id === id ? { ...el, ...updates } : el))
    );
  }, []);

  const handleDeleteElement = useCallback((id: string) => {
    setElements((prev) => prev.filter((el) => el.id !== id));
    setSelectedId(null);
  }, []);

  const handleClearBoard = () => {
    if (window.confirm('Are you sure you want to clear the entire board?')) {
      setElements([]);
      setSelectedId(null);
    }
  };

  const handleBoardClick = () => {
    setSelectedId(null);
  };

  const getBackgroundStyle = () => {
    if (background.startsWith('linear-gradient') || background.startsWith('radial-gradient')) {
      return {
        background: background,
        backgroundSize: background.includes('radial') ? '20px 20px' : 'cover',
      };
    }
    return { backgroundColor: background };
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-pink-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-3xl">✨</span>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent font-display">
                Vision Board
              </h1>
            </div>
            <p className="text-gray-500 text-sm hidden sm:block">
              Create your dream collage 💖
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Toolbar */}
          <div className="lg:w-48 flex-shrink-0">
            <div className="lg:sticky lg:top-24">
              <Toolbar
                onAddImage={handleAddImage}
                onAddText={() => setShowTextEditor(true)}
                onAddEmoji={() => setShowEmojiPicker(true)}
                onExport={() => setShowExportModal(true)}
                onClearBoard={handleClearBoard}
                onChangeBackground={() => setShowBackgroundPicker(true)}
                elementCount={elements.length}
              />
            </div>
          </div>

          {/* Vision Board Canvas */}
          <div className="flex-1">
            <div
              ref={boardRef}
              className="relative w-full rounded-2xl cute-shadow overflow-hidden"
              style={{
                aspectRatio: '4/3',
                minHeight: '500px',
                ...getBackgroundStyle(),
              }}
              onClick={handleBoardClick}
            >
              {elements.length === 0 && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
                  <span className="text-6xl mb-4">🎨</span>
                  <p className="text-lg font-medium">Your vision board is empty</p>
                  <p className="text-sm">Add images, text, or emojis to get started!</p>
                </div>
              )}

              {elements.map((element) => (
                <DraggableElement
                  key={element.id}
                  element={element}
                  isSelected={selectedId === element.id}
                  onSelect={() => setSelectedId(element.id)}
                  onUpdate={(updates) => handleUpdateElement(element.id, updates)}
                  onDelete={() => handleDeleteElement(element.id)}
                  boardRef={boardRef}
                />
              ))}
            </div>

            {/* Tips */}
            <div className="mt-4 p-4 bg-white/60 rounded-xl">
              <p className="text-sm text-gray-600 text-center">
                💡 <strong>Tips:</strong> Click to select • Drag to move • Use corner handles to resize • Use top handle to rotate
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleFileChange}
      />

      {/* Modals */}
      {showEmojiPicker && (
        <EmojiPicker
          onSelect={handleAddEmoji}
          onClose={() => setShowEmojiPicker(false)}
        />
      )}

      {showTextEditor && (
        <TextEditor
          onAdd={handleAddText}
          onClose={() => setShowTextEditor(false)}
        />
      )}

      {showExportModal && (
        <ExportModal
          boardRef={boardRef}
          onClose={() => setShowExportModal(false)}
        />
      )}

      {showBackgroundPicker && (
        <BackgroundPicker
          currentBackground={background}
          onSelect={(bg) => {
            setBackground(bg);
            setShowBackgroundPicker(false);
          }}
          onClose={() => setShowBackgroundPicker(false)}
        />
      )}
    </div>
  );
}

export default App;
