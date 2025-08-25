import { motion, PanInfo, useAnimation } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { X, Maximize2, Minimize2 } from "lucide-react";
import ResponsiveImage from "../images/ResponsiveImage";

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  imageUrl: string;
  altText?: string;
}

export function ImageModal({
  isOpen,
  onClose,
  imageUrl,
  altText = "",
}: ImageModalProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const controls = useAnimation();
  const imgRef = useRef<HTMLDivElement>(null);
  // Reset zoom and position when modal opens/closes
  useEffect(() => {
    if (isOpen) {
      setScale(1);
      setPosition({ x: 0, y: 0 });
      controls.start("visible");
    } else {
      controls.start("hidden");
    }
  }, [isOpen, controls]);

  const handleDragEnd = (
    event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (scale <= 1) {
      // Snap back to center if not zoomed
      controls.start({
        x: 0,
        y: 0,
        transition: { type: "spring", stiffness: 300, damping: 30 },
      });
    }
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();

    // Calculate new scale (limit between 1 and 5)
    const newScale = Math.min(Math.max(1, scale - e.deltaY * 0.01), 5);
    setScale(newScale);

    // Adjust position to zoom toward cursor
    if (imgRef.current) {
      const rect = imgRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newX = x - (x - position.x) * (newScale / scale);
      const newY = y - (y - position.y) * (newScale / scale);

      setPosition({ x: newX, y: newY });
    }
  };

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
    controls.start({
      x: 0,
      y: 0,
      transition: { type: "spring", stiffness: 300, damping: 30 },
    });
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    resetZoom();
  };

  const variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  return (
    <motion.div
      className="fixed inset-0 z-[99999] flex items-center justify-center"
      initial="hidden"
      animate={controls}
      variants={variants}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Backdrop */}
      <motion.div
        className="fixed inset-0 bg-black/80 backdrop-blur-lg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      />

      {/* Modal Content */}
      <motion.div
        className={`relative ${isFullscreen ? "w-full h-full" : "max-w-[90vw] max-h-[90vh]"}`}
        initial={{ scale: 0.95 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0.95 }}
        transition={{ type: "spring", damping: 25 }}
      >
        {/* Image Container */}
        <motion.div
          ref={imgRef}
          className="relative w-full h-full overflow-hidden"
          style={{
            cursor: scale > 1 ? (isDragging ? "grabbing" : "grab") : "default",
          }}
          drag={scale > 1}
          dragConstraints={{
            left: -1000,
            right: 1000,
            top: -1000,
            bottom: 1000,
          }}
          dragElastic={0.1}
          onDragStart={() => setIsDragging(true)}
          onDragEnd={handleDragEnd}
          onWheel={handleWheel}
          animate={{
            scale,
            x: position.x,
            y: position.y,
          }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        >
          <ResponsiveImage
            url={imageUrl}
            className="select-none pointer-events-none"
            unoptimized={true}
          />
        </motion.div>

        {/* Controls */}
        <div className="absolute top-4 right-4 flex gap-2">
          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-full bg-gray-800/80 text-white hover:bg-gray-700/90 transition-colors"
            aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
          >
            {isFullscreen ? (
              <Minimize2 className="w-5 h-5" />
            ) : (
              <Maximize2 className="w-5 h-5" />
            )}
          </button>

          {scale > 1 && (
            <button
              onClick={resetZoom}
              className="p-2 rounded-full bg-gray-800/80 text-white hover:bg-gray-700/90 transition-colors"
              aria-label="Reset zoom"
            >
              <span className="text-sm font-medium">1:1</span>
            </button>
          )}

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-800/80 text-white hover:bg-gray-700/90 transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Zoom Indicator */}
        {scale > 1 && (
          <motion.div
            className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-gray-800/80 text-white text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {Math.round(scale * 100)}%
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
}

// Example usage with your useModal hook:
/*
export function ImageModalExample() {
  const { isOpen, openModal, closeModal } = useModal();
  const [selectedImage, setSelectedImage] = useState("");

  return (
    <div>
      <button onClick={() => {
        setSelectedImage("your-image-url.jpg");
        openModal();
      }}>
        Open Image
      </button>

      <ImageModal
        isOpen={isOpen}
        onClose={closeModal}
        imageUrl={selectedImage}
        altText="Example image"
      />
    </div>
  );
}
*/
