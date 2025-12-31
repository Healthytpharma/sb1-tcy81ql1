import { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, RotateCcw, Users, Building2, Calendar } from 'lucide-react';

interface Poster {
  id: string;
  image_url: string;
  title: string;
  presenting_author: string;
  co_authors: string;
  institution: string;
  conference: string;
  year: number;
}

interface PosterModalProps {
  poster: Poster | null;
  onClose: () => void;
}

export function PosterModal({ poster, onClose }: PosterModalProps) {
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (poster) {
      setZoom(1);
      setPosition({ x: 0, y: 0 });
    }
  }, [poster]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!poster) return null;

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 0.5, 5));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 0.5, 0.5));
  };

  const handleReset = () => {
    setZoom(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom > 1) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging && zoom > 1) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-95 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
      >
        <X size={24} />
      </button>

      <div className="absolute top-4 left-4 z-50 flex gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleZoomIn();
          }}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
        >
          <ZoomIn size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleZoomOut();
          }}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
        >
          <ZoomOut size={20} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleReset();
          }}
          className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white p-2 rounded-full transition-colors"
        >
          <RotateCcw size={20} />
        </button>
      </div>

      <div
        className="absolute bottom-4 left-4 right-4 z-50 bg-white bg-opacity-95 backdrop-blur-sm rounded-xl p-4 max-w-2xl mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {poster.title && (
          <h3 className="text-xl font-bold text-gray-900 mb-3">
            {poster.title}
          </h3>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
          <div className="flex items-start gap-2">
            <Users size={18} className="text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900">{poster.presenting_author}</p>
              {poster.co_authors && (
                <p className="text-gray-600 text-xs mt-0.5">Co-authors: {poster.co_authors}</p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Building2 size={18} className="text-blue-600 flex-shrink-0" />
            <p className="text-gray-900">{poster.institution}</p>
          </div>

          <div className="flex items-center gap-2 md:col-span-2">
            <Calendar size={18} className="text-blue-600 flex-shrink-0" />
            <p className="text-gray-900">
              {poster.conference}, {poster.year}
            </p>
          </div>
        </div>
      </div>

      <div
        className="relative w-full h-full flex items-center justify-center overflow-hidden p-20"
        onClick={(e) => e.stopPropagation()}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        style={{ cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default' }}
      >
        <img
          src={poster.image_url}
          alt={poster.title || 'Research Poster'}
          className="max-w-full max-h-full object-contain select-none"
          style={{
            transform: `scale(${zoom}) translate(${position.x / zoom}px, ${position.y / zoom}px)`,
            transition: isDragging ? 'none' : 'transform 0.2s ease-out',
          }}
          draggable={false}
        />
      </div>
    </div>
  );
}
