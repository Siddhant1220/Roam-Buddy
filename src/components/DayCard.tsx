import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Clock, 
  MapPin, 
  DollarSign, 
  Users, 
  ChevronDown, 
  ChevronRight,
  Navigation
} from 'lucide-react';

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

interface DayData {
  dayIndex: number;
  date: string;
  summary: string;
  places: Place[];
  dailyEstimatedCost: number;
  travelDistanceKm: number;
}

interface DayCardProps {
  day: DayData;
  isExpanded: boolean;
  onToggle: () => void;
  onViewOnMap: (places: Place[]) => void;
}

const categoryColors: Record<string, string> = {
  'restaurant': 'bg-orange-100 text-orange-800',
  'attraction': 'bg-blue-100 text-blue-800',
  'activity': 'bg-green-100 text-green-800',
  'accommodation': 'bg-purple-100 text-purple-800',
  'transport': 'bg-gray-100 text-gray-800',
  'default': 'bg-accent text-accent-foreground'
};

const DayCard: React.FC<DayCardProps> = ({ day, isExpanded, onToggle, onViewOnMap }) => {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0) {
      return `${hours}h ${mins > 0 ? `${mins}m` : ''}`;
    }
    return `${mins}m`;
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full"
    >
      <Card className="travel-card-hover glass-card border-white/20 overflow-hidden">
        {/* Card Header */}
        <motion.div
          className="p-6 cursor-pointer"
          onClick={onToggle}
          whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-gradient-ocean text-white font-bold text-lg">
                {day.dayIndex}
              </div>
              <div>
                <h3 className="text-xl font-semibold">{formatDate(day.date)}</h3>
                <p className="text-muted-foreground">{day.summary}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <div className="flex items-center text-sm text-muted-foreground mb-1">
                  <DollarSign size={14} className="mr-1" />
                  ${day.dailyEstimatedCost}
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Navigation size={14} className="mr-1" />
                  {day.travelDistanceKm}km
                </div>
              </div>
              
              <motion.div
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <ChevronDown className="text-muted-foreground" />
              </motion.div>
            </div>
          </div>
          
          {/* Quick stats on mobile */}
          <div className="flex items-center space-x-4 mt-4 sm:hidden">
            <Badge variant="outline" className="flex items-center gap-1">
              <DollarSign size={12} />
              ${day.dailyEstimatedCost}
            </Badge>
            <Badge variant="outline" className="flex items-center gap-1">
              <Navigation size={12} />
              {day.travelDistanceKm}km
            </Badge>
          </div>
        </motion.div>

        {/* Expandable Content */}
        <motion.div
          initial={false}
          animate={{ 
            height: isExpanded ? 'auto' : 0,
            opacity: isExpanded ? 1 : 0
          }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <div className="px-6 pb-6">
            <div className="border-t border-white/10 pt-4">
              {/* Places List */}
              <div className="space-y-4 mb-6">
                {day.places.map((place, index) => (
                  <motion.div
                    key={place.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                  >
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary text-sm font-medium">
                      {index + 1}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <h4 className="font-semibold">{place.name}</h4>
                        <Badge 
                          className={categoryColors[place.category] || categoryColors.default}
                          variant="secondary"
                        >
                          {place.category}
                        </Badge>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-2">
                        <div className="flex items-center gap-1">
                          <Clock size={14} />
                          {place.arrivalTime}
                        </div>
                        <div className="flex items-center gap-1">
                          <Users size={14} />
                          {formatDuration(place.durationMinutes)}
                        </div>
                        <div className="flex items-center gap-1">
                          <DollarSign size={14} />
                          ${place.estimatedCost}
                        </div>
                      </div>
                      
                      {place.notes && (
                        <p className="text-sm text-muted-foreground">{place.notes}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
              
              {/* View on Map Button */}
              <Button
                onClick={() => onViewOnMap(day.places)}
                className="w-full bg-gradient-sky hover:opacity-90 text-white"
              >
                <MapPin className="mr-2 h-4 w-4" />
                View Day {day.dayIndex} on Map
              </Button>
            </div>
          </div>
        </motion.div>
      </Card>
    </motion.div>
  );
};

export default DayCard;