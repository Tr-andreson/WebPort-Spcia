import React, { useState, useEffect, useRef, useCallback } from 'react';

// const DEFAULT_IMAGES = [
//   { id: 1, url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80', title: 'Yosemite Valley' },
//   { id: 2, url: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80', title: 'Highland Peaks' },
//   { id: 3, url: 'https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?w=600&q=80', title: 'Misty Forest' },
//   { id: 4, url: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=600&q=80', title: 'Golden Fog' },
//   { id: 5, url: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80', title: 'Alpine Lake' },
//   { id: 6, url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=600&q=80', title: 'Hidden Waterfall' },
// ];

const DEFAULT_IMAGES = [
  { id: 1, url: './slider1/0.jpeg', title: 'Yosemite Valley' },
  { id: 2, url: './slider1/1.jpeg', title: 'Yosemite Valley' },
  { id: 3, url: './slider1/2.jpeg', title: 'Yosemite Valley' },
  // { id: 4, url: './slider1/3.jpeg', title: 'Yosemite Valley' },
  { id: 5, url: './slider1/4.jpeg', title: 'Yosemite Valley' },
  { id: 6, url: './slider1/5.jpeg', title: 'Yosemite Valley' },
  { id: 7, url: './slider1/6.jpeg', title: 'Yosemite Valley' },
];



export default function CurvedCarousel({
  items = DEFAULT_IMAGES,
  autoScrollSpeed = 0.05,
  cardWidth = 280,
  cardHeight = 380,
}) {
  const [radius, setRadius] = useState(650);
  const [activeCardWidth, setActiveCardWidth] = useState(cardWidth);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef(null);
  const carouselRef = useRef(null);
  const rotationRef = useRef(0);
  const dragStartX = useRef(0);
  const dragStartRotation = useRef(0);
  const animationFrameRef = useRef(null);
  const isHovered = useRef(false);

  const cameraZOffset = radius * 0.52;

  const displayItems =
    items.length < 10
      ? [...items, ...items, ...(items.length < 5 ? items : [])]
      : items;
  const totalItems = displayItems.length;
  const angleStep = 360 / totalItems;

  // Apply transform directly to DOM without triggering React re-renders
  const applyTransform = useCallback(
    (deg, smooth = false) => {
      const el = carouselRef.current;
      if (!el) return;
      el.style.transition = smooth ? 'transform 0.25s ease-out' : 'none';
      el.style.transform = `translateZ(${cameraZOffset}px) rotateY(${deg}deg)`;
    },
    [cameraZOffset]
  );

  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return;
    const containerWidth = containerRef.current.offsetWidth;

    const responsiveWidth =
      containerWidth < 640
        ? Math.max(180, Math.min(cardWidth, containerWidth * 0.55))
        : cardWidth;

    setActiveCardWidth(responsiveWidth);

    const calculatedRadius = Math.round(
      ((responsiveWidth * 1.12) / 2) / Math.tan(Math.PI / totalItems)
    );

    setRadius(Math.max(calculatedRadius, 300));
  }, [cardWidth, totalItems]);

  useEffect(() => {
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [updateDimensions]);

  useEffect(() => {
    applyTransform(rotationRef.current, false);
  }, [applyTransform]);

  // Frame loop mutates rotationRef and DOM style directly
  useEffect(() => {
    const animate = () => {
      if (!isDragging && !isHovered.current && autoScrollSpeed !== 0) {
        rotationRef.current = (rotationRef.current + autoScrollSpeed) % 360;
        applyTransform(rotationRef.current, false);
      }
      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameRef.current);
  }, [isDragging, autoScrollSpeed, applyTransform]);

  const handlePointerDown = (e) => {
    setIsDragging(true);
    dragStartX.current = e.clientX;
    dragStartRotation.current = rotationRef.current;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    const deltaX = e.clientX - dragStartX.current;
    rotationRef.current = dragStartRotation.current - deltaX * 0.2;
    applyTransform(rotationRef.current, false);
  };

  const handlePointerUp = (e) => {
    setIsDragging(false);
    e.currentTarget.releasePointerCapture(e.pointerId);
  };

  const stepCarousel = (direction) => {
    rotationRef.current = (rotationRef.current + direction * angleStep) % 360;
    applyTransform(rotationRef.current, true);
  };

  return (
    <div style={styles.wrapper} ref={containerRef}>
      <button
        onClick={() => stepCarousel(-1)}
        style={{ ...styles.navButton, left: '20px' }}
        aria-label="Previous slide"
      >
        ‹
      </button>
      <button
        onClick={() => stepCarousel(1)}
        style={{ ...styles.navButton, right: '20px' }}
        aria-label="Next slide"
      >
        ›
      </button>

      <div
        style={{
          ...styles.scene,
          height: `${cardHeight + 60}px`,
          cursor: isDragging ? 'grabbing' : 'grab',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onMouseEnter={() => (isHovered.current = true)}
        onMouseLeave={() => (isHovered.current = false)}
      >
        <div
          ref={carouselRef}
          style={{
            ...styles.carousel,
            width: `${activeCardWidth}px`,
            height: `${cardHeight}px`,
            willChange: 'transform',
          }}
        >
          {displayItems.map((item, index) => {
            const itemAngle = index * angleStep;

            return (
              <div
                key={`${item.id}-${index}`}
                style={{
                  ...styles.card,
                  transform: `rotateY(${itemAngle}deg) translateZ(-${radius}px)`,
                }}
              >
                <img
                  src={item.url}
                  alt={item.title || `Slide ${index + 1}`}
                  style={styles.image}
                  draggable={false}
                  loading="lazy"
                  decoding="async"
                />
                {item.title && (
                  <div style={styles.caption}>
                    <span style={styles.captionText}>{item.title}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    position: 'relative',
    width: '100%',
    maxWidth: '100vw',
    overflow: 'hidden',
    backgroundColor: 'transparent',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    userSelect: 'none',
    touchAction: 'pan-y',
  },
  scene: {
    width: '100%',
    perspective: '900px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  carousel: {
    position: 'relative',
    transformStyle: 'preserve-3d',
  },
  card: {
    position: 'absolute',
    inset: 0,
    borderRadius: '16px',
    overflow: 'hidden',
    boxShadow: '0 10px 28px rgba(0, 0, 0, 0.18)',
    backgroundColor: 'transparent',
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
    pointerEvents: 'none',
  },
  caption: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: '24px 16px 14px',
    background: 'linear-gradient(to top, rgba(0, 0, 0, 0.72), transparent)',
  },
  captionText: {
    color: '#ffffff',
    fontSize: '15px',
    fontWeight: '600',
    fontFamily: 'system-ui, -apple-system, sans-serif',
  },
  navButton: {
    position: 'absolute',
    zIndex: 10,
    width: '42px',
    height: '42px',
    borderRadius: '50%',
    border: '1px solid rgba(128, 128, 128, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    color: '#111111',
    fontSize: '24px',
    lineHeight: 1,
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    backdropFilter: 'blur(6px)',
    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
  },
};
