import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Navigation, Maximize2, Minimize2 } from 'lucide-react';

interface Place {
  id: string;
  name: string;
  lat: number;
  lng: number;
  arrivalTime: string;
  durationMinutes: number;
  estimatedCost: number;
  category: string;
  notes: string;
}

interface MapViewProps {
  places: Place[];
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

// Mock map component since we don't have Mapbox token for demo
const MockMapbox: React.FC<{ places: Place[]; className?: string }> = ({ places, className }) => {
  const [currentPlaceIndex, setCurrentPlaceIndex] = useState(0);

  useEffect(() => {
    if (places.length > 1) {
      const interval = setInterval(() => {
        setCurrentPlaceIndex((prev) => (prev + 1) % places.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [places.length]);

  if (places.length === 0) {
    return (
      <div className={`${className} bg-gradient-sky rounded-lg flex items-center justify-center`}>
        <div className="text-center text-white">
          <MapPin size={48} className="mx-auto mb-4 opacity-50" />
          <p className="text-lg">Select a day to view locations</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} bg-gradient-sky rounded-lg relative overflow-hidden`}>
      {/* Animated background pattern */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, white 2px, transparent 2px),
                           radial-gradient(circle at 80% 50%, white 2px, transparent 2px),
                           radial-gradient(circle at 40% 20%, white 1px, transparent 1px),
                           radial-gradient(circle at 60% 80%, white 1px, transparent 1px)`,
            backgroundSize: '100px 100px, 150px 150px, 80px 80px, 120px 120px',
          }}
          animate={{
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      </div>

      {/* Route line simulation */}
      <svg className="absolute inset-0 w-full h-full">
        <defs>
          <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="white" stopOpacity="0.8" />
            <stop offset="100%" stopColor="white" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {places.length > 1 && (
          <motion.path
            d={`M ${places.map((_, i) => `${(i + 1) * (100 / (places.length + 1))}% ${30 + Math.sin(i) * 20}%`).join(' L ')}`}
            stroke="url(#routeGradient)"
            strokeWidth="3"
            fill="none"
            strokeDasharray="10,5"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: 'easeInOut' }}
          />
        )}
      </svg>

      {/* Place markers */}
      <div className="absolute inset-0">
        {places.map((place, index) => (
          <motion.div
            key={place.id}
            className="absolute"
            style={{
              left: `${(index + 1) * (100 / (places.length + 1))}%`,
              top: `${30 + Math.sin(index) * 20}%`,
              transform: 'translate(-50%, -50%)',
            }}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: currentPlaceIndex === index ? 1.2 : 1, 
              opacity: 1 
            }}
            transition={{ 
              delay: index * 0.2,
              duration: 0.3,
              scale: { duration: 0.5 }
            }}
          >
            <div className={`relative ${currentPlaceIndex === index ? 'z-10' : 'z-0'}`}>
              <motion.div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold text-sm shadow-lg ${
                  currentPlaceIndex === index 
                    ? 'bg-white text-primary shadow-glow' 
                    : 'bg-primary/80'
                }`}
                animate={currentPlaceIndex === index ? { scale: [1, 1.1, 1] } : {}}
                transition={{ duration: 1, repeat: Infinity }}
              >
                {index + 1}
              </motion.div>
              
              {/* Place name tooltip */}
              <motion.div
                className={`absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-white/90 text-primary text-xs rounded whitespace-nowrap shadow-lg ${
                  currentPlaceIndex === index ? 'block' : 'hidden'
                }`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: currentPlaceIndex === index ? 1 : 0, y: 0 }}
              >
                {place.name}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-white/90 rotate-45"></div>
              </motion.div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Current place info */}
      {places.length > 0 && currentPlaceIndex < places.length && (
        <motion.div
          key={currentPlaceIndex}
          className="absolute bottom-4 left-4 right-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
        >
          <Card className="glass-card border-white/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-white">{places[currentPlaceIndex].name}</h4>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant="secondary" className="text-xs">
                      {places[currentPlaceIndex].category}
                    </Badge>
                    <span className="text-white/80 text-sm">
                      {places[currentPlaceIndex].arrivalTime}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white font-semibold">
                    ${places[currentPlaceIndex].estimatedCost}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      {/* Map legend */}
      <div className="absolute top-4 right-4">
        <Card className="glass-card border-white/30">
          <CardContent className="p-3">
            <div className="flex items-center gap-2 text-white text-sm">
              <Navigation size={16} />
              <span>{places.length} stops</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const MapView: React.FC<MapViewProps> = ({ places, isFullscreen = false, onToggleFullscreen }) => {
  return (
    <motion.div
      className={`relative ${isFullscreen ? 'fixed inset-0 z-50 bg-background' : 'h-full'}`}
      initial={false}
      animate={{ 
        scale: isFullscreen ? 1 : 1,
      }}
      transition={{ duration: 0.3 }}
    >
      {onToggleFullscreen && (
        <Button
          onClick={onToggleFullscreen}
          variant="ghost"
          size="sm"
          className={`absolute top-4 right-4 z-10 ${isFullscreen ? 'bg-background/80' : 'glass-card'}`}
        >
          {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
        </Button>
      )}
      
      <MockMapbox 
        places={places} 
        className={isFullscreen ? 'h-screen w-full' : 'h-full w-full min-h-[400px]'}
      />
    </motion.div>
  );
};

export default MapView;