import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import { Plane, Users, Globe, Sparkles } from 'lucide-react';

const AboutUs = () => {
  const stats = [
    { icon: Users, value: '10K+', label: 'Happy Travelers' },
    { icon: Globe, value: '150+', label: 'Destinations' },
    { icon: Plane, value: '25K+', label: 'Trips Planned' },
    { icon: Sparkles, value: '99%', label: 'Satisfaction Rate' }
  ];

  const team = [
    {
      name: 'Sarah Chen',
      role: 'AI Travel Expert',
      image: '👩‍💻',
      description: 'Former Google engineer passionate about making travel accessible to everyone.'
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Travel Enthusiast',
      image: '🧳',
      description: 'Visited 60+ countries and helps others discover hidden gems around the world.'
    },
    {
      name: 'Priya Patel',
      role: 'UX Designer',
      image: '🎨',
      description: 'Creates intuitive experiences that make trip planning feel like a breeze.'
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            About
            <span className="bg-gradient-ocean bg-clip-text text-transparent ml-3">
              Our Story
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We believe that everyone deserves to experience the world without the stress of planning. 
            Our AI-powered travel planner makes it effortless to discover, plan, and enjoy incredible journeys.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <Card className="glass-card border-white/20">
            <CardContent className="p-12 text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-hero rounded-full flex items-center justify-center">
                <Globe className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                To revolutionize travel planning by combining artificial intelligence with human insight, 
                creating personalized experiences that inspire wanderlust and make the world more accessible 
                to travelers of all backgrounds and budgets.
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
              >
                <Card className="travel-card-hover glass-card border-white/20 text-center">
                  <CardContent className="p-6">
                    <motion.div
                      className="w-12 h-12 mx-auto mb-4 bg-gradient-ocean rounded-full flex items-center justify-center"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <stat.icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="text-3xl font-bold mb-2 bg-gradient-ocean bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Meet Our Team</h2>
            <p className="text-xl text-muted-foreground">
              Passionate travelers and tech experts working to make your journeys unforgettable
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 + index * 0.2 }}
              >
                <Card className="travel-card-hover glass-card border-white/20 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">{member.image}</div>
                    <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                    <div className="text-primary font-medium mb-4">{member.role}</div>
                    <p className="text-muted-foreground leading-relaxed">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Values</h2>
            <p className="text-xl text-muted-foreground">
              The principles that guide everything we do
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Innovation',
                description: 'We constantly push the boundaries of what\'s possible in travel technology.'
              },
              {
                title: 'Accessibility',
                description: 'Travel should be available to everyone, regardless of experience or budget.'
              },
              {
                title: 'Authenticity',
                description: 'We help you discover genuine experiences and connect with local cultures.'
              },
              {
                title: 'Sustainability',
                description: 'We promote responsible travel that respects our planet and communities.'
              }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4 + index * 0.1 }}
              >
                <Card className="glass-card border-white/20 h-full">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold mb-3 text-primary">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AboutUs;