import React, { useState, useRef, useCallback } from 'react';
import type { BoardElement } from '../types';

interface DraggableElementProps {
  element: BoardElement;
  isSelected: boolean;
  onSelect: () => void;
  onUpdate: (updates: Partial<BoardElement>) => void;
  onDelete: () => void;
  boardRef: React.RefObject<HTMLDivElement | null>;
}

const DraggableElement: React.FC<DraggableElementProps> = ({
  element,
  isSelected,
  onSelect,
  onUpdate,
  onDelete,
  boardRef,
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isResizing, setIsResizing] = useState(false);
  const [isRotating, setIsRotating] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, elementX: 0, elementY: 0 });
  const resizeStart = useRef({ width: 0, height: 0, x: 0, y: 0 });
  const rotateStart = useRef({ angle: 0, startAngle: 0 });

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect();
    setIsDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      elementX: element.x,
      elementY: element.y,
    };
  }, [element.x, element.y, onSelect]);

  const handleResizeStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    setIsResizing(true);
    resizeStart.current = {
      width: element.width,
      height: element.height,
      x: e.clientX,
      y: e.clientY,
    };
  }, [element.width, element.height]);

  const handleRotateStart = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (!elementRef.current) return;
    
    setIsRotating(true);
    const rect = elementRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
    
    rotateStart.current = {
      angle: element.rotation,
      startAngle,
    };
  }, [element.rotation]);

  React.useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (isDragging && boardRef.current) {
        const boardRect = boardRef.current.getBoundingClientRect();
        const deltaX = e.clientX - dragStart.current.x;
        const deltaY = e.clientY - dragStart.current.y;
        
        let newX = dragStart.current.elementX + deltaX;
        let newY = dragStart.current.elementY + deltaY;
        
        // Constrain to board boundaries
        newX = Math.max(0, Math.min(newX, boardRect.width - element.width));
        newY = Math.max(0, Math.min(newY, boardRect.height - element.height));
        
        onUpdate({ x: newX, y: newY });
      }
      
      if (isResizing) {
        const deltaX = e.clientX - resizeStart.current.x;
        const deltaY = e.clientY - resizeStart.current.y;
        
        const newWidth = Math.max(50, resizeStart.current.width + deltaX);
        const newHeight = Math.max(50, resizeStart.current.height + deltaY);
        
        onUpdate({ width: newWidth, height: newHeight });
      }
      
      if (isRotating && elementRef.current) {
        const rect = elementRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        const currentAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX) * (180 / Math.PI);
        const deltaAngle = currentAngle - rotateStart.current.startAngle;
        
        onUpdate({ rotation: rotateStart.current.angle + deltaAngle });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      setIsResizing(false);
      setIsRotating(false);
    };

    if (isDragging || isResizing || isRotating) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, isResizing, isRotating, element.width, element.height, onUpdate, boardRef]);

  const renderContent = () => {
    switch (element.type) {
      case 'image':
        return (
          <img
            src={element.content}
            alt="Vision board item"
            className="w-full h-full object-cover rounded-lg"
            draggable={false}
          />
        );
      case 'text':
        return (
          <div
            className="w-full h-full flex items-center justify-center p-2 text-center break-words overflow-hidden"
            style={{
              fontSize: element.style?.fontSize || 24,
              fontFamily: element.style?.fontFamily || 'Quicksand, sans-serif',
              color: element.style?.color || '#000000',
              fontWeight: element.style?.fontWeight || 'normal',
            }}
          >
            {element.content}
          </div>
        );
      case 'emoji':
        return (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            {element.content}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div
      ref={elementRef}
      className={`draggable-element absolute cursor-move ${
        isSelected ? 'ring-2 ring-pink-400 ring-offset-2' : ''
      }`}
      style={{
        left: element.x,
        top: element.y,
        width: element.width,
        height: element.height,
        transform: `rotate(${element.rotation}deg)`,
        zIndex: isSelected ? 100 : 1,
      }}
      onMouseDown={handleMouseDown}
    >
      {renderContent()}
      
      {isSelected && (
        <>
          {/* Delete button */}
          <button
            className="absolute -top-3 -right-3 w-6 h-6 bg-red-500 text-white rounded-full text-xs flex items-center justify-center hover:bg-red-600 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
          >
            ✕
          </button>
          
          {/* Rotate handle */}
          <div
            className="rotate-handle"
            onMouseDown={handleRotateStart}
          >
            ↻
          </div>
          
          {/* Resize handles */}
          <div className="resize-handle se" onMouseDown={handleResizeStart} />
        </>
      )}
    </div>
  );
};

export default DraggableElement;
