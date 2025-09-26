import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Star, DollarSign, Clock } from 'lucide-react';

const PlacesForYou = () => {
  const destinations = [
    {
      name: 'Santorini, Greece',
      image: '🏖️',
      rating: 4.9,
      price: '$1,200',
      duration: '7 days',
      description: 'Stunning sunsets, whitewashed buildings, and crystal-clear waters.',
      highlights: ['Oia Village', 'Red Beach', 'Wine Tasting', 'Caldera Views']
    },
    {
      name: 'Kyoto, Japan',
      image: '🏯',
      rating: 4.8,
      price: '$950',
      duration: '5 days',
      description: 'Ancient temples, traditional gardens, and authentic cultural experiences.',
      highlights: ['Fushimi Inari', 'Bamboo Grove', 'Tea Ceremony', 'Cherry Blossoms']
    },
    {
      name: 'Machu Picchu, Peru',
      image: '⛰️',
      rating: 4.9,
      price: '$800',
      duration: '6 days',
      description: 'Ancient Incan ruins set high in the Andes mountains.',
      highlights: ['Sacred Valley', 'Inca Trail', 'Llama Encounters', 'Local Markets']
    },
    {
      name: 'Bali, Indonesia',
      image: '🌴',
      rating: 4.7,
      price: '$600',
      duration: '8 days',
      description: 'Tropical paradise with beaches, temples, and rice terraces.',
      highlights: ['Ubud Rice Terraces', 'Beach Clubs', 'Temple Visits', 'Yoga Retreats']
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            We Choose Places
            <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
              For You
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover hand-picked destinations curated by our AI based on global travel trends, 
            seasonal highlights, and traveler preferences.
          </p>
        </motion.div>

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {destinations.map((destination, index) => (
            <motion.div
              key={destination.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="travel-card-hover glass-card border-white/20 h-full overflow-hidden">
                <CardContent className="p-0">
                  {/* Image Section */}
                  <div className="h-48 bg-gradient-sky flex items-center justify-center text-6xl">
                    {destination.image}
                  </div>
                  
                  {/* Content */}
                  <div className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-2xl font-semibold">{destination.name}</h3>
                      <div className="text-right">
                        <div className="flex items-center text-yellow-500 mb-1">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="ml-1 text-sm font-medium">{destination.rating}</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {destination.description}
                    </p>

                    {/* Highlights */}
                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {destination.highlights.map((highlight) => (
                          <span
                            key={highlight}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Footer */}
                    <div className="flex justify-between items-center pt-4 border-t">
                      <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          {destination.price}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {destination.duration}
                        </div>
                      </div>
                      <Button className="gradient-ocean text-white border-0">
                        View Details
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <Card className="glass-card border-white/20">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold mb-4">
                Don't see what you're looking for?
              </h2>
              <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
                Our AI can generate personalized recommendations based on your specific 
                preferences, budget, and travel dates.
              </p>
              <Button size="lg" className="gradient-sunset text-white border-0">
                Get Personalized Suggestions
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
};

export default PlacesForYou;