import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  MapPin, 
  Calendar, 
  Users, 
  Heart, 
  Mountain, 
  Utensils, 
  Music, 
  Camera,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

interface TripFormData {
  destination: string;
  startDate: string;
  endDate: string;
  groupSize: number;
  interests: string[];
  budget: number;
}

interface TripFormProps {
  onSubmit: (data: TripFormData) => void;
  onClose: () => void;
}

const interests = [
  { id: 'food', label: 'Food & Dining', icon: Utensils },
  { id: 'adventure', label: 'Adventure', icon: Mountain },
  { id: 'culture', label: 'Culture & History', icon: Camera },
  { id: 'nightlife', label: 'Nightlife', icon: Music },
  { id: 'relaxation', label: 'Relaxation', icon: Heart },
];

const TripForm: React.FC<TripFormProps> = ({ onSubmit, onClose }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState<TripFormData>({
    destination: '',
    startDate: '',
    endDate: '',
    groupSize: 1,
    interests: [],
    budget: 1000,
  });

  const totalSteps = 3;
  const progress = (currentStep / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleInterestToggle = (interestId: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter(id => id !== interestId)
        : [...prev.interests, interestId]
    }));
  };

  const handleSubmit = async () => {
    setIsGenerating(true);
    // Simulate API call delay
    setTimeout(() => {
      onSubmit(formData);
      setIsGenerating(false);
    }, 3000);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.destination && formData.startDate && formData.endDate;
      case 2:
        return formData.interests.length > 0;
      case 3:
        return true;
      default:
        return false;
    }
  };

  if (isGenerating) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      >
        <Card className="w-full max-w-md mx-4 glass-card border-white/20">
          <CardContent className="p-8 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-6 text-primary"
            >
              <Sparkles size={64} />
            </motion.div>
            <h3 className="text-2xl font-bold mb-4">Crafting Your Adventure</h3>
            <p className="text-muted-foreground mb-6">
              Our AI is creating your perfect itinerary with personalized recommendations...
            </p>
            <Progress value={66} className="mb-4" />
            <p className="text-sm text-muted-foreground">
              Analyzing destinations and creating your plan
            </p>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
    >
      <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto glass-card border-white/20">
        <CardContent className="p-0">
          {/* Header */}
          <div className="p-6 border-b border-white/10">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Plan Your Trip</h2>
              <Button variant="ghost" onClick={onClose} className="text-muted-foreground hover:text-foreground">
                ✕
              </Button>
            </div>
            <Progress value={progress} className="mb-2" />
            <p className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</p>
          </div>

          {/* Form Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <MapPin className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">Where & When?</h3>
                    <p className="text-muted-foreground">Tell us about your destination and travel dates</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="destination">Destination</Label>
                      <Input
                        id="destination"
                        placeholder="e.g., Paris, France"
                        value={formData.destination}
                        onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="startDate">Start Date</Label>
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                        />
                      </div>
                      <div>
                        <Label htmlFor="endDate">End Date</Label>
                        <Input
                          id="endDate"
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="groupSize">Group Size</Label>
                      <div className="flex items-center space-x-4 mt-2">
                        <Users className="text-muted-foreground" />
                        <Input
                          id="groupSize"
                          type="number"
                          min="1"
                          max="20"
                          value={formData.groupSize}
                          onChange={(e) => setFormData(prev => ({ ...prev, groupSize: parseInt(e.target.value) || 1 }))}
                          className="w-24"
                        />
                        <span className="text-sm text-muted-foreground">travelers</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <Heart className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">What interests you?</h3>
                    <p className="text-muted-foreground">Select your travel preferences to personalize your itinerary</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {interests.map((interest) => {
                      const Icon = interest.icon;
                      const isSelected = formData.interests.includes(interest.id);
                      
                      return (
                        <motion.button
                          key={interest.id}
                          onClick={() => handleInterestToggle(interest.id)}
                          className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                            isSelected 
                              ? 'border-primary bg-primary/10 shadow-glow' 
                              : 'border-border hover:border-primary/50 hover:bg-primary/5'
                          }`}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          <Icon className={`w-8 h-8 mx-auto mb-2 ${isSelected ? 'text-primary' : 'text-muted-foreground'}`} />
                          <p className={`font-medium ${isSelected ? 'text-primary' : 'text-foreground'}`}>
                            {interest.label}
                          </p>
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="text-center mb-6">
                    <DollarSign className="w-12 h-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-2">Budget & Final Details</h3>
                    <p className="text-muted-foreground">Set your budget to get the best recommendations</p>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <Label htmlFor="budget">Total Budget (USD)</Label>
                      <div className="mt-2">
                        <input
                          type="range"
                          min="500"
                          max="10000"
                          step="100"
                          value={formData.budget}
                          onChange={(e) => setFormData(prev => ({ ...prev, budget: parseInt(e.target.value) }))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                        <div className="flex justify-between text-sm text-muted-foreground mt-1">
                          <span>$500</span>
                          <span className="font-semibold text-primary text-lg">${formData.budget}</span>
                          <span>$10,000+</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-accent/20 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Trip Summary</h4>
                      <div className="space-y-1 text-sm">
                        <p><span className="font-medium">Destination:</span> {formData.destination}</p>
                        <p><span className="font-medium">Dates:</span> {formData.startDate} to {formData.endDate}</p>
                        <p><span className="font-medium">Travelers:</span> {formData.groupSize}</p>
                        <p><span className="font-medium">Interests:</span> {formData.interests.join(', ')}</p>
                        <p><span className="font-medium">Budget:</span> ${formData.budget}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          <div className="p-6 border-t border-white/10 flex justify-between">
            <Button
              variant="ghost"
              onClick={handlePrev}
              disabled={currentStep === 1}
              className="flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Previous
            </Button>

            {currentStep < totalSteps ? (
              <Button
                onClick={handleNext}
                disabled={!isStepValid()}
                className="flex items-center gap-2 bg-gradient-ocean hover:opacity-90"
              >
                Next
                <ArrowRight size={16} />
              </Button>
            ) : (
              <Button
                onClick={handleSubmit}
                disabled={!isStepValid()}
                className="flex items-center gap-2 bg-gradient-sunset hover:opacity-90"
              >
                <Sparkles size={16} />
                Generate Itinerary
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default TripForm;