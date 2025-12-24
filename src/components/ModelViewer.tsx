import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

interface Hotspot {
  id: string;
  name: string;
  description: string;
  position: string;
  normal: string;
}

interface ModelViewerProps {
  modelPath: string;
  hotspots: Hotspot[];
  alt?: string;
}

const ModelViewer = ({ modelPath, hotspots, alt = "3D Model" }: ModelViewerProps) => {
  const [selectedHotspot, setSelectedHotspot] = useState<Hotspot | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<Hotspot | null>(null);
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const modelViewerRef = useRef<any>(null);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      // Don't trigger if user is typing in an input
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
        return;
      }

      const key = event.key;
      
      // Number keys 1-9
      if (key >= '1' && key <= '9') {
        const index = parseInt(key) - 1;
        if (index < hotspots.length) {
          setSelectedHotspot(hotspots[index]);
          setCurrentIndex(index);
          event.preventDefault();
        }
      }
      // Arrow keys for navigation
      else if (key === 'ArrowRight' || key === 'ArrowDown') {
        const nextIndex = (currentIndex + 1) % hotspots.length;
        setCurrentIndex(nextIndex);
        setSelectedHotspot(hotspots[nextIndex]);
        event.preventDefault();
      }
      else if (key === 'ArrowLeft' || key === 'ArrowUp') {
        const prevIndex = (currentIndex - 1 + hotspots.length) % hotspots.length;
        setCurrentIndex(prevIndex);
        setSelectedHotspot(hotspots[prevIndex]);
        event.preventDefault();
      }
      // Escape to clear
      else if (key === 'Escape') {
        setSelectedHotspot(null);
        setCurrentIndex(0);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    
    return () => {
      window.removeEventListener('keydown', handleKeyPress);
    };
  }, [hotspots, currentIndex]);

  // Click handlers for hotspots
  useEffect(() => {
    const modelViewer = modelViewerRef.current;
    if (!modelViewer || hotspots.length === 0) return;

    const attachClickListeners = () => {
      const hotspotElements = modelViewer.querySelectorAll('button[slot], button[data-hotspot-id]');
      
      hotspotElements.forEach((el: any) => {
        const clickHandler = (e: MouseEvent) => {
          e.stopPropagation();
          const hotspotId = el.getAttribute('data-hotspot-id') || el.getAttribute('slot');
          const hotspot = hotspots.find(h => h.id === hotspotId);
          if (hotspot) {
            const index = hotspots.indexOf(hotspot);
            setCurrentIndex(index);
            setSelectedHotspot(hotspot);
          }
        };

        if (el._clickHandler) {
          el.removeEventListener('click', el._clickHandler);
        }
        el._clickHandler = clickHandler;
        el.addEventListener('click', clickHandler, { capture: true });
      });
    };

    const tryAttach = () => {
      attachClickListeners();
      const count = modelViewer.querySelectorAll('button[slot], button[data-hotspot-id]').length;
      if (count < hotspots.length) {
        setTimeout(tryAttach, 300);
      }
    };

    setTimeout(tryAttach, 300);

    const handleLoad = () => {
      setTimeout(tryAttach, 500);
    };

    modelViewer.addEventListener('load', handleLoad);
    modelViewer.addEventListener('model-loaded', handleLoad);

    return () => {
      modelViewer.removeEventListener('load', handleLoad);
      modelViewer.removeEventListener('model-loaded', handleLoad);
    };
  }, [hotspots]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 3D Model Viewer */}
      <div className="lg:col-span-2">
        <Card className="overflow-hidden rounded-2xl border border-border/50 shadow-xl bg-gradient-to-br from-card to-card/50">
          <model-viewer
            ref={modelViewerRef}
            src={modelPath}
            alt={alt}
            camera-controls
            auto-rotate
            shadow-intensity="1"
            style={{
              width: '100%',
              height: '500px',
              background: 'linear-gradient(135deg, hsl(var(--secondary)) 0%, hsl(var(--secondary)/0.5) 100%)',
            }}
          >
            {/* Render hotspots */}
            {hotspots.map((hotspot, index) => (
              <button
                key={`${hotspot.id}-${index}`}
                id={`hotspot-btn-${hotspot.id}`}
                className="hotspot"
                slot={hotspot.id}
                data-position={hotspot.position}
                data-normal={hotspot.normal}
                data-hotspot-id={hotspot.id}
                data-hotspot-name={hotspot.name}
                aria-label={hotspot.name}
                style={{
                  display: 'block',
                  pointerEvents: 'auto',
                  cursor: 'pointer'
                }}
              >
                <div className="hotspot-annotation">
                  <div className="hotspot-label">
                    <strong>{hotspot.name}</strong>
                    <p>{hotspot.description}</p>
                  </div>
                </div>
              </button>
            ))}

            {/* Loading indicator */}
            <div className="loading-indicator" slot="poster">
              <div className="flex items-center justify-center h-full">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
              </div>
            </div>
          </model-viewer>

          <style>{`
            .hotspot {
              display: block !important;
              width: 36px !important;
              height: 36px !important;
              min-width: 36px !important;
              min-height: 36px !important;
              border-radius: 50% !important;
              border: 3px solid hsl(var(--primary)) !important;
              background: hsl(var(--background)) !important;
              box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3), 0 0 0 4px hsl(var(--primary) / 0.2) !important;
              cursor: pointer !important;
              transition: all 0.2s ease !important;
              position: relative !important;
              pointer-events: auto !important;
              z-index: 1000 !important;
              touch-action: none !important;
              opacity: 1 !important;
              visibility: visible !important;
            }

            model-viewer {
              cursor: grab;
            }

            model-viewer:active {
              cursor: grabbing;
            }

            /* Make hotspots more interactive */
            .hotspot::before {
              content: '';
              position: absolute;
              top: 50%;
              left: 50%;
              transform: translate(-50%, -50%);
              width: 40px;
              height: 40px;
              border-radius: 50%;
              background: transparent;
              pointer-events: none;
            }

            .hotspot:hover {
              transform: scale(1.5);
              background: hsl(var(--primary));
              box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5), 0 0 0 8px hsl(var(--primary) / 0.4);
              z-index: 100;
            }

            .hotspot:active {
              transform: scale(1.3);
              background: hsl(var(--primary) / 0.9);
            }

            .hotspot-annotation {
              display: none;
              position: absolute;
              background: hsl(var(--popover));
              color: hsl(var(--popover-foreground));
              padding: 14px 16px;
              border-radius: 12px;
              border: 2px solid hsl(var(--primary) / 0.3);
              box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25), 0 0 0 1px hsl(var(--border));
              max-width: 280px;
              pointer-events: none;
              z-index: 1000;
              bottom: calc(100% + 12px);
              left: 50%;
              transform: translateX(-50%);
              white-space: normal;
              backdrop-filter: blur(8px);
            }

            .hotspot:hover .hotspot-annotation {
              display: block;
              animation: fadeIn 0.2s ease-out;
            }

            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateX(-50%) translateY(-4px);
              }
              to {
                opacity: 1;
                transform: translateX(-50%);
              }
            }

            .hotspot-label strong {
              display: block;
              margin-bottom: 6px;
              font-size: 15px;
              font-weight: 700;
              color: hsl(var(--foreground));
              line-height: 1.3;
            }

            .hotspot-label p {
              margin: 0;
              font-size: 13px;
              line-height: 1.5;
              color: hsl(var(--muted-foreground));
            }

            .loading-indicator {
              height: 500px;
              display: flex;
              align-items: center;
              justify-content: center;
            }
          `}</style>
        </Card>

        <div className="mt-4 p-5 bg-gradient-to-r from-primary/10 to-accent/10 rounded-xl border border-primary/20 backdrop-blur-sm">
          <p className="text-sm text-muted-foreground font-medium mb-3">
            <strong className="text-foreground">Controls:</strong> Click and drag to rotate • Scroll to zoom
          </p>
          <div className="bg-background/50 rounded-lg p-3 border border-primary/20">
            <p className="text-sm font-semibold text-foreground mb-2">⌨️ Keyboard Navigation:</p>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
              <div><strong className="text-primary">Press 1-9:</strong> Jump to pin</div>
              <div><strong className="text-primary">Arrow Keys:</strong> Navigate pins</div>
              <div><strong className="text-primary">Click hotspot:</strong> Select pin</div>
              <div><strong className="text-primary">ESC:</strong> Clear selection</div>
            </div>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            <strong>Available:</strong> {hotspots.length} pins/components • <strong>Current:</strong> {selectedHotspot ? `${currentIndex + 1}/${hotspots.length}` : 'None selected'}
          </p>
        </div>
      </div>

      {/* Info Sidebar */}
      <div className="lg:col-span-1">
        <Card className="p-6 sticky top-4 rounded-2xl border border-border/50 shadow-lg bg-gradient-to-br from-card to-card/50">
          <h3 className="text-2xl font-extrabold mb-6 text-foreground">
            {selectedHotspot ? (
              <span className="text-gradient">Selected Part</span>
            ) : hoveredHotspot ? (
              <span className="text-gradient">Hovering Over</span>
            ) : (
              <span>Interactive <span className="text-gradient">3D Model</span></span>
            )}
          </h3>
          
          {(selectedHotspot || hoveredHotspot) ? (
            <div className="space-y-6">
              <div className={`p-5 rounded-xl border transition-all duration-300 ${
                selectedHotspot 
                  ? "bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20" 
                  : "bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20"
              }`}>
                <div className={`inline-block px-4 py-1.5 rounded-full text-sm font-semibold mb-4 border ${
                  selectedHotspot
                    ? "bg-primary/20 text-primary border-primary/30"
                    : "bg-accent/20 text-accent border-accent/30"
                }`}>
                  {selectedHotspot ? "Selected" : "Hovering"}
                </div>
                <h4 className="text-2xl font-bold text-foreground mb-3">
                  {(selectedHotspot || hoveredHotspot)?.name}
                </h4>
                <p className="text-muted-foreground leading-relaxed">
                  {(selectedHotspot || hoveredHotspot)?.description}
                </p>
              </div>
              
              {selectedHotspot && (
                <button
                  onClick={() => setSelectedHotspot(null)}
                  className="w-full px-6 py-3 bg-gradient-to-r from-secondary to-secondary/80 hover:from-primary/10 hover:to-primary/5 text-foreground rounded-xl transition-all duration-300 font-semibold border border-border hover:border-primary/30 shadow-sm hover:shadow-md"
                >
                  Clear Selection
                </button>
              )}
              {!selectedHotspot && hoveredHotspot && (
                <p className="text-sm text-muted-foreground text-center italic">
                  Click to select and keep this information visible
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-muted-foreground leading-relaxed text-base">
                Explore the 3D model by clicking on the highlighted hotspots to learn about different components.
              </p>
              
              <div className="pt-6 border-t border-border/50">
                <h4 className="font-bold mb-4 text-foreground text-lg">Available Pins/Components:</h4>
                <div className="max-h-96 overflow-y-auto space-y-2">
                  {hotspots.map((hotspot, index) => (
                    <div
                      key={hotspot.id}
                      onClick={() => {
                        setCurrentIndex(index);
                        setSelectedHotspot(hotspot);
                      }}
                      className={`text-sm flex items-start gap-2 p-3 rounded-lg cursor-pointer transition-all duration-200 border ${
                        selectedHotspot?.id === hotspot.id
                          ? 'bg-primary/20 text-primary border-primary/30 font-semibold'
                          : 'text-muted-foreground hover:bg-primary/10 hover:text-primary border-transparent hover:border-primary/20'
                      }`}
                    >
                      <span className={`font-bold mt-0.5 ${selectedHotspot?.id === hotspot.id ? 'text-primary' : 'text-primary/60'}`}>
                        {index + 1}.
                      </span>
                      <span className="leading-relaxed font-medium flex-1">{hotspot.name}</span>
                      {selectedHotspot?.id === hotspot.id && (
                        <span className="text-primary text-xs">✓</span>
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mt-4 pt-4 border-t border-border/50">
                  💡 <strong>Tip:</strong> Press number keys (1-9) or use arrow keys to navigate quickly!
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default ModelViewer;
