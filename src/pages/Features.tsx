import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin, Sparkles, Users, Calendar } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: MapPin,
      title: 'We Choose Places For You',
      description: 'Let our AI curate the perfect destinations based on your preferences and travel style.',
      path: '/features/places',
      gradient: 'gradient-ocean'
    },
    {
      icon: Sparkles,
      title: 'AI Destination Suggestion',
      description: 'Answer a few questions and get personalized destination recommendations with budget predictions.',
      path: '/ai-suggestion',
      gradient: 'gradient-sunset'
    },
    {
      icon: Users,
      title: 'Group Planning',
      description: 'Collaborate with friends, share costs, and make group decisions together.',
      path: '/features/group',
      gradient: 'gradient-sky'
    },
    {
      icon: Calendar,
      title: 'Smart Itineraries',
      description: 'AI-powered day-by-day travel plans optimized for your time and budget.',
      path: '/features/itineraries',
      gradient: 'gradient-hero'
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
            Amazing
            <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
              Features
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how our AI-powered travel planner makes your journey planning 
            effortless and exciting.
          </p>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link to={feature.path}>
                <Card className="travel-card-hover glass-card border-white/20 h-full group">
                  <CardContent className="p-8">
                    <motion.div
                      className={`w-16 h-16 mb-6 rounded-xl ${feature.gradient} flex items-center justify-center`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.3 }}
                    >
                      <feature.icon className="w-8 h-8 text-white" />
                    </motion.div>
                    <h3 className="text-2xl font-semibold mb-4 group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                    <motion.div
                      className="mt-6 text-primary font-medium"
                      initial={{ x: 0 }}
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      Learn More →
                    </motion.div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Features;