import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Navigation from '@/components/Navigation';
import HeroSection from '@/components/HeroSection';
import TripForm from '@/components/TripForm';
import ItineraryPage from '@/components/ItineraryPage';
import FloatingAssistant from '@/components/FloatingAssistant';
import { generateMockItinerary, type ItineraryData } from '@/data/mockItineraries';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, Users, Map, Wifi } from 'lucide-react';

type AppState = 'landing' | 'planning' | 'itinerary';

interface TripFormData {
  destination: string;
  startDate: string;
  endDate: string;
  groupSize: number;
  interests: string[];
  budget: number;
}

const features = [
  {
    icon: Plane,
    title: 'AI Itineraries',
    description: 'Smart travel plans crafted by AI based on your preferences and budget'
  },
  {
    icon: Users,
    title: 'Group Planning',
    description: 'Collaborate with friends, share costs, and make group decisions together'
  },
  {
    icon: Map,
    title: 'Interactive Maps',
    description: 'Visualize your route with animated maps and location details'
  },
  {
    icon: Wifi,
    title: 'Offline Mode',
    description: 'Access your itinerary anywhere, even without internet connection'
  }
];

const Index = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [currentItinerary, setCurrentItinerary] = useState<ItineraryData | null>(null);

  const handleStartPlanning = () => {
    setAppState('planning');
  };

  const handleFormSubmit = (formData: TripFormData) => {
    const generatedItinerary = generateMockItinerary(formData);
    setCurrentItinerary(generatedItinerary);
    setAppState('itinerary');
  };

  const handleBackToLanding = () => {
    setAppState('landing');
    setCurrentItinerary(null);
  };

  const handleClosePlanning = () => {
    setAppState('landing');
  };

  if (appState === 'itinerary' && currentItinerary) {
    return (
      <>
        <ItineraryPage 
          itinerary={currentItinerary}
          onBack={handleBackToLanding}
        />
        <FloatingAssistant />
      </>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection onStartPlanning={handleStartPlanning} />
      
      {/* Features Section */}
      <section className="py-20 px-6 bg-background">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Why Choose Our 
              <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
                Travel Planner?
              </span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the future of travel planning with AI-powered itineraries, 
              collaborative features, and seamless offline access.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="travel-card-hover glass-card border-white/20 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div
                      className="w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-ocean flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trip Planning Form Modal */}
      {appState === 'planning' && (
        <TripForm
          onSubmit={handleFormSubmit}
          onClose={handleClosePlanning}
        />
      )}

      {/* Floating Assistant */}
      <FloatingAssistant />
    </div>
  );
};

export default Index;
