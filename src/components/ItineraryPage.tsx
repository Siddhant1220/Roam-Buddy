import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import DayCard from './DayCard';
import MapView from './MapView';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Users, 
  Clock,
  Share2,
  Download,
  Heart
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

interface ItineraryData {
  tripTitle: string;
  destination: string;
  startDate: string;
  endDate: string;
  totalBudget: number;
  currency: string;
  days: DayData[];
  generatedBy: {
    model: string;
    timestamp: string;
  };
}

interface ItineraryPageProps {
  itinerary: ItineraryData;
  onBack: () => void;
}

const ItineraryPage: React.FC<ItineraryPageProps> = ({ itinerary, onBack }) => {
  const [expandedDay, setExpandedDay] = useState<number | null>(null);
  const [selectedPlaces, setSelectedPlaces] = useState<Place[]>([]);
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);

  const handleDayToggle = (dayIndex: number) => {
    setExpandedDay(expandedDay === dayIndex ? null : dayIndex);
  };

  const handleViewOnMap = (places: Place[]) => {
    setSelectedPlaces(places);
  };

  const totalDays = itinerary.days.length;
  const totalDistance = itinerary.days.reduce((sum, day) => sum + day.travelDistanceKm, 0);

  const formatDateRange = (startDate: string, endDate: string) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent-light/20 to-background">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-white/10"
      >
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                onClick={onBack}
                className="p-2"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">{itinerary.tripTitle}</h1>
                <p className="text-muted-foreground flex items-center gap-2">
                  <MapPin size={16} />
                  {itinerary.destination} • {formatDateRange(itinerary.startDate, itinerary.endDate)}
                </p>
              </div>
            </div>
            
            <div className="flex items-center space-x-2">
              <Button variant="outline" size="sm">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Trip Overview Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="container mx-auto px-4 py-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="glass-card border-white/20">
            <CardContent className="p-4 text-center">
              <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{totalDays}</div>
              <div className="text-sm text-muted-foreground">Days</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-white/20">
            <CardContent className="p-4 text-center">
              <MapPin className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{itinerary.days.reduce((sum, day) => sum + day.places.length, 0)}</div>
              <div className="text-sm text-muted-foreground">Places</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-white/20">
            <CardContent className="p-4 text-center">
              <DollarSign className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">${itinerary.totalBudget}</div>
              <div className="text-sm text-muted-foreground">Budget</div>
            </CardContent>
          </Card>
          
          <Card className="glass-card border-white/20">
            <CardContent className="p-4 text-center">
              <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
              <div className="text-2xl font-bold">{Math.round(totalDistance)}km</div>
              <div className="text-sm text-muted-foreground">Travel</div>
            </CardContent>
          </Card>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 pb-8">
        <Tabs defaultValue="timeline" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="timeline">Timeline View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>
          
          <TabsContent value="timeline" className="space-y-0">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Day Cards */}
              <div className="lg:col-span-2 space-y-4">
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {itinerary.days.map((day, index) => (
                    <motion.div
                      key={day.dayIndex}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <DayCard
                        day={day}
                        isExpanded={expandedDay === day.dayIndex}
                        onToggle={() => handleDayToggle(day.dayIndex)}
                        onViewOnMap={handleViewOnMap}
                      />
                    </motion.div>
                  ))}
                </motion.div>
              </div>
              
              {/* Map Sidebar */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="sticky top-24"
                >
                  <Card className="glass-card border-white/20">
                    <CardHeader>
                      <CardTitle className="text-lg">Interactive Map</CardTitle>
                    </CardHeader>
                    <CardContent className="p-0">
                      <MapView
                        places={selectedPlaces}
                        onToggleFullscreen={() => setIsMapFullscreen(!isMapFullscreen)}
                      />
                    </CardContent>
                  </Card>
                  
                  {selectedPlaces.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mt-4"
                    >
                      <Card className="glass-card border-white/20">
                        <CardContent className="p-4">
                          <h4 className="font-semibold mb-2">Selected Route</h4>
                          <div className="space-y-2">
                            {selectedPlaces.map((place, index) => (
                              <div key={place.id} className="flex items-center gap-2 text-sm">
                                <Badge variant="outline" className="w-6 h-6 p-0 flex items-center justify-center text-xs">
                                  {index + 1}
                                </Badge>
                                <span className="truncate">{place.name}</span>
                                <span className="text-muted-foreground ml-auto">{place.arrivalTime}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )}
                </motion.div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="map" className="space-y-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="glass-card border-white/20 min-h-[600px]">
                <CardContent className="p-0">
                  <MapView
                    places={itinerary.days.flatMap(day => day.places)}
                    isFullscreen={isMapFullscreen}
                    onToggleFullscreen={() => setIsMapFullscreen(!isMapFullscreen)}
                  />
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Fullscreen Map */}
      {isMapFullscreen && (
        <MapView
          places={selectedPlaces.length > 0 ? selectedPlaces : itinerary.days.flatMap(day => day.places)}
          isFullscreen={true}
          onToggleFullscreen={() => setIsMapFullscreen(false)}
        />
      )}
    </div>
  );
};

export default ItineraryPage;