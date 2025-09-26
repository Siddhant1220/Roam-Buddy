import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MapPin, DollarSign, Clock, Sparkles } from 'lucide-react';

interface Destination {
  name: string;
  description: string;
  predictedBudget: number;
  image?: string;
}

interface SuggestionResponse {
  userBudget: number;
  tripLength: string;
  interests: string;
  suggestedDestinations: Destination[];
}

const AiSuggestion = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isGenerating, setIsGenerating] = useState(false);
  const [suggestions, setSuggestions] = useState<SuggestionResponse | null>(null);
  const [formData, setFormData] = useState({
    budget: '',
    tripLength: '',
    interests: '',
    region: ''
  });

  const questions = [
    {
      id: 'budget',
      title: 'What\'s your budget?',
      subtitle: 'Tell us your approximate budget for the entire trip',
      type: 'number',
      placeholder: 'Enter amount in USD',
      icon: DollarSign
    },
    {
      id: 'tripLength',
      title: 'How long is your trip?',
      subtitle: 'Number of days you plan to travel',
      type: 'select',
      options: ['3 days', '5 days', '7 days', '10 days', '14 days', '21+ days'],
      icon: Clock
    },
    {
      id: 'interests',
      title: 'What interests you most?',
      subtitle: 'Choose your preferred travel style',
      type: 'select',
      options: ['Adventure + Nature', 'Culture + History', 'Beach + Relaxation', 'Food + Nightlife', 'City + Shopping'],
      icon: Sparkles
    },
    {
      id: 'region',
      title: 'Preferred region?',
      subtitle: 'Where would you like to explore?',
      type: 'select',
      options: ['Southeast Asia', 'Europe', 'South America', 'North America', 'Africa', 'Oceania', 'No preference'],
      icon: MapPin
    }
  ];

  const handleInputChange = (value: string) => {
    const currentQuestion = questions[currentStep];
    setFormData(prev => ({
      ...prev,
      [currentQuestion.id]: value
    }));
  };

  const handleNext = () => {
    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      generateSuggestions();
    }
  };

  const generateSuggestions = async () => {
    setIsGenerating(true);
    
    // Mock AI response based on user inputs
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockResponse: SuggestionResponse = {
      userBudget: parseInt(formData.budget),
      tripLength: formData.tripLength,
      interests: formData.interests,
      suggestedDestinations: [
        {
          name: 'Bali, Indonesia',
          description: 'Perfect blend of beaches, temples, and lush rice terraces. Experience authentic culture while enjoying modern amenities.',
          predictedBudget: Math.round(parseInt(formData.budget) * 0.85)
        },
        {
          name: 'Prague, Czech Republic',
          description: 'Fairy-tale architecture, rich history, and incredible value for money. A perfect European getaway.',
          predictedBudget: Math.round(parseInt(formData.budget) * 0.75)
        },
        {
          name: 'Costa Rica',
          description: 'Adventure paradise with volcanoes, rainforests, and stunning beaches. Perfect for nature lovers.',
          predictedBudget: Math.round(parseInt(formData.budget) * 0.90)
        }
      ]
    };

    setSuggestions(mockResponse);
    setIsGenerating(false);
  };

  const resetForm = () => {
    setCurrentStep(0);
    setSuggestions(null);
    setFormData({
      budget: '',
      tripLength: '',
      interests: '',
      region: ''
    });
  };

  if (suggestions) {
    return (
      <div className="min-h-screen pt-24 pb-12 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Perfect
              <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
                Matches
              </span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Based on your preferences, here are our top recommendations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {suggestions.suggestedDestinations.map((destination, index) => (
              <motion.div
                key={destination.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
              >
                <Card className="travel-card-hover glass-card border-white/20 h-full">
                  <CardContent className="p-6">
                    <div className="h-32 bg-gradient-sky rounded-lg mb-4 flex items-center justify-center">
                      <MapPin className="w-12 h-12 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{destination.name}</h3>
                    <p className="text-muted-foreground text-sm mb-4">{destination.description}</p>
                    <div className="border-t pt-4">
                      <div className="flex justify-between items-center mb-4">
                        <span className="text-sm text-muted-foreground">Predicted Budget</span>
                        <span className="text-2xl font-bold text-primary">${destination.predictedBudget}</span>
                      </div>
                      <Button className="w-full gradient-ocean text-white border-0">
                        View Sample Itinerary
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center">
            <Button onClick={resetForm} variant="outline" className="glass-card">
              Start Over
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            AI Destination
            <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
              Suggestion
            </span>
          </h1>
            <p className="text-xl text-muted-foreground">
              Answer a few questions and let AI find your perfect destination
            </p>
        </motion.div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Question {currentStep + 1} of {questions.length}</span>
            <span>{Math.round(((currentStep + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <motion.div
              className="bg-gradient-ocean h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentStep + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          {!isGenerating && (
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="glass-card border-white/20">
                <CardContent className="p-8">
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-ocean rounded-full flex items-center justify-center mr-4">
                      {React.createElement(questions[currentStep].icon, { className: "w-6 h-6 text-white" })}
                    </div>
                    <div>
                      <h2 className="text-2xl font-semibold">{questions[currentStep].title}</h2>
                      <p className="text-muted-foreground">{questions[currentStep].subtitle}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    {questions[currentStep].type === 'number' && (
                      <div>
                        <Label htmlFor="input">Budget (USD)</Label>
                        <Input
                          id="input"
                          type="number"
                          placeholder={questions[currentStep].placeholder}
                          value={formData[questions[currentStep].id as keyof typeof formData]}
                          onChange={(e) => handleInputChange(e.target.value)}
                          className="text-lg p-4"
                        />
                      </div>
                    )}

                    {questions[currentStep].type === 'select' && (
                      <div className="grid grid-cols-1 gap-3">
                        {questions[currentStep].options?.map((option) => (
                          <motion.button
                            key={option}
                            onClick={() => handleInputChange(option)}
                            className={`p-4 rounded-lg border-2 transition-all text-left ${
                              formData[questions[currentStep].id as keyof typeof formData] === option
                                ? 'border-primary bg-primary/10'
                                : 'border-border hover:border-primary/50'
                            }`}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                          >
                            {option}
                          </motion.button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between mt-8">
                    <Button
                      onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                      variant="outline"
                      disabled={currentStep === 0}
                      className="glass-card"
                    >
                      Back
                    </Button>
                    <Button
                      onClick={handleNext}
                      disabled={!formData[questions[currentStep].id as keyof typeof formData]}
                      className="gradient-ocean text-white border-0"
                    >
                      {currentStep === questions.length - 1 ? 'Get Suggestions' : 'Next'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Loading State */}
        {isGenerating && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <Card className="glass-card border-white/20">
              <CardContent className="p-12">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 mx-auto mb-6 bg-gradient-ocean rounded-full flex items-center justify-center"
                >
                  <Sparkles className="w-8 h-8 text-white" />
                </motion.div>
                <h3 className="text-2xl font-semibold mb-2">Crafting Your Perfect Trip...</h3>
                <p className="text-muted-foreground">
                  Our AI is analyzing your preferences and finding the best destinations for you.
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AiSuggestion;