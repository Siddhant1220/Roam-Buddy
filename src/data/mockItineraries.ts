export interface Place {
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

export interface DayData {
  dayIndex: number;
  date: string;
  summary: string;
  places: Place[];
  dailyEstimatedCost: number;
  travelDistanceKm: number;
}

export interface ItineraryData {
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

export const mockItineraries: ItineraryData[] = [
  {
    tripTitle: "Romantic Paris Getaway",
    destination: "Paris, France",
    startDate: "2024-03-15",
    endDate: "2024-03-18",
    totalBudget: 2500,
    currency: "USD",
    days: [
      {
        dayIndex: 1,
        date: "2024-03-15",
        summary: "Classic Paris - Eiffel Tower and Seine River",
        places: [
          {
            id: "place_1",
            name: "Eiffel Tower",
            lat: 48.8584,
            lng: 2.2945,
            arrivalTime: "09:00",
            durationMinutes: 120,
            estimatedCost: 25,
            category: "attraction",
            notes: "Skip the line tickets recommended. Great views from Trocadéro."
          },
          {
            id: "place_2",
            name: "Café de Flore",
            lat: 48.8542,
            lng: 2.3320,
            arrivalTime: "12:30",
            durationMinutes: 90,
            estimatedCost: 45,
            category: "restaurant",
            notes: "Historic café in Saint-Germain. Try their famous hot chocolate."
          },
          {
            id: "place_3",
            name: "Seine River Cruise",
            lat: 48.8606,
            lng: 2.3376,
            arrivalTime: "16:00",
            durationMinutes: 75,
            estimatedCost: 35,
            category: "activity",
            notes: "Romantic sunset cruise with champagne service available."
          },
          {
            id: "place_4",
            name: "Le Comptoir du Relais",
            lat: 48.8529,
            lng: 2.3386,
            arrivalTime: "19:30",
            durationMinutes: 120,
            estimatedCost: 85,
            category: "restaurant",
            notes: "Authentic French bistro. Reservations essential."
          }
        ],
        dailyEstimatedCost: 190,
        travelDistanceKm: 12.5
      },
      {
        dayIndex: 2,
        date: "2024-03-16",
        summary: "Art & Culture - Louvre and Montmartre",
        places: [
          {
            id: "place_5",
            name: "The Louvre Museum",
            lat: 48.8606,
            lng: 2.3376,
            arrivalTime: "09:00",
            durationMinutes: 180,
            estimatedCost: 17,
            category: "attraction",
            notes: "Book timed entry tickets. Don't miss the Mona Lisa and Venus de Milo."
          },
          {
            id: "place_6",
            name: "L'As du Fallafel",
            lat: 48.8571,
            lng: 2.3621,
            arrivalTime: "13:00",
            durationMinutes: 45,
            estimatedCost: 15,
            category: "restaurant",
            notes: "Best falafel in the Marais district. Expect a queue!"
          },
          {
            id: "place_7",
            name: "Sacré-Cœur Basilica",
            lat: 48.8867,
            lng: 2.3431,
            arrivalTime: "15:30",
            durationMinutes: 90,
            estimatedCost: 0,
            category: "attraction",
            notes: "Free entry. Beautiful views over Paris from the steps."
          },
          {
            id: "place_8",
            name: "Moulin Rouge",
            lat: 48.8841,
            lng: 2.3322,
            arrivalTime: "21:00",
            durationMinutes: 120,
            estimatedCost: 120,
            category: "activity",
            notes: "Iconic cabaret show. Book in advance for dinner and show package."
          }
        ],
        dailyEstimatedCost: 152,
        travelDistanceKm: 18.2
      },
      {
        dayIndex: 3,
        date: "2024-03-17",
        summary: "Luxury Shopping and Garden Strolls",
        places: [
          {
            id: "place_9",
            name: "Champs-Élysées",
            lat: 48.8698,
            lng: 2.3076,
            arrivalTime: "10:00",
            durationMinutes: 120,
            estimatedCost: 200,
            category: "activity",
            notes: "Shopping and people watching. Visit Galeries Lafayette for souvenirs."
          },
          {
            id: "place_10",
            name: "Luxembourg Gardens",
            lat: 48.8462,
            lng: 2.3372,
            arrivalTime: "14:00",
            durationMinutes: 90,
            estimatedCost: 0,
            category: "attraction",
            notes: "Perfect for a romantic picnic. Rent toy boats for the pond."
          },
          {
            id: "place_11",
            name: "Le Train Bleu",
            lat: 48.8448,
            lng: 2.3739,
            arrivalTime: "18:00",
            durationMinutes: 150,
            estimatedCost: 95,
            category: "restaurant",
            notes: "Elegant restaurant in Gare de Lyon. Belle Époque decor and fine dining."
          }
        ],
        dailyEstimatedCost: 295,
        travelDistanceKm: 15.8
      }
    ],
    generatedBy: {
      model: "travel-ai/v1",
      timestamp: "2024-03-10T10:30:00Z"
    }
  },
  {
    tripTitle: "Tokyo Adventure Week",
    destination: "Tokyo, Japan",
    startDate: "2024-04-20",
    endDate: "2024-04-27",
    totalBudget: 4200,
    currency: "USD",
    days: [
      {
        dayIndex: 1,
        date: "2024-04-20",
        summary: "Arrival and Shibuya Exploration",
        places: [
          {
            id: "tokyo_1",
            name: "Shibuya Crossing",
            lat: 35.6596,
            lng: 139.7006,
            arrivalTime: "14:00",
            durationMinutes: 60,
            estimatedCost: 0,
            category: "attraction",
            notes: "World's busiest pedestrian crossing. Visit the Sky observation deck."
          },
          {
            id: "tokyo_2",
            name: "Hachiko Statue",
            lat: 35.6590,
            lng: 139.7005,
            arrivalTime: "15:30",
            durationMinutes: 30,
            estimatedCost: 0,
            category: "attraction",
            notes: "Famous loyal dog statue. Great meeting point and photo spot."
          },
          {
            id: "tokyo_3",
            name: "Sushi Dai",
            lat: 35.6654,
            lng: 139.7707,
            arrivalTime: "18:00",
            durationMinutes: 90,
            estimatedCost: 65,
            category: "restaurant",
            notes: "Tsukiji Outer Market. Arrive early to avoid long queues."
          }
        ],
        dailyEstimatedCost: 65,
        travelDistanceKm: 8.3
      },
      {
        dayIndex: 2,
        date: "2024-04-21",
        summary: "Traditional Culture - Asakusa and Temples",
        places: [
          {
            id: "tokyo_4",
            name: "Senso-ji Temple",
            lat: 35.7148,
            lng: 139.7967,
            arrivalTime: "09:00",
            durationMinutes: 120,
            estimatedCost: 0,
            category: "attraction",
            notes: "Tokyo's oldest temple. Don't miss Nakamise Shopping Street."
          },
          {
            id: "tokyo_5",
            name: "Traditional Tea Ceremony",
            lat: 35.7150,
            lng: 139.7960,
            arrivalTime: "12:00",
            durationMinutes: 90,
            estimatedCost: 45,
            category: "activity",
            notes: "Authentic tea ceremony experience in traditional setting."
          },
          {
            id: "tokyo_6",
            name: "Tokyo Skytree",
            lat: 35.7101,
            lng: 139.8107,
            arrivalTime: "16:00",
            durationMinutes: 120,
            estimatedCost: 32,
            category: "attraction",
            notes: "Tallest structure in Japan. Book tickets online for discounts."
          }
        ],
        dailyEstimatedCost: 77,
        travelDistanceKm: 12.7
      }
    ],
    generatedBy: {
      model: "travel-ai/v1",
      timestamp: "2024-04-15T08:15:00Z"
    }
  },
  {
    tripTitle: "New York City Explorer",
    destination: "New York City, USA",
    startDate: "2024-05-10",
    endDate: "2024-05-15",
    totalBudget: 3500,
    currency: "USD",
    days: [
      {
        dayIndex: 1,
        date: "2024-05-10",
        summary: "Manhattan Icons - Statue of Liberty & Ellis Island",
        places: [
          {
            id: "nyc_1",
            name: "Statue of Liberty",
            lat: 40.6892,
            lng: -74.0445,
            arrivalTime: "09:00",
            durationMinutes: 180,
            estimatedCost: 23,
            category: "attraction",
            notes: "Take ferry from Battery Park. Crown access requires advance booking."
          },
          {
            id: "nyc_2",
            name: "Ellis Island",
            lat: 40.6996,
            lng: -74.0403,
            arrivalTime: "13:00",
            durationMinutes: 120,
            estimatedCost: 0,
            category: "attraction",
            notes: "Immigration Museum included with Statue of Liberty ticket."
          },
          {
            id: "nyc_3",
            name: "Stone Street Tavern",
            lat: 40.7038,
            lng: -74.0128,
            arrivalTime: "16:30",
            durationMinutes: 90,
            estimatedCost: 35,
            category: "restaurant",
            notes: "Historic cobblestone street dining in Financial District."
          },
          {
            id: "nyc_4",
            name: "Brooklyn Bridge Walk",
            lat: 40.7061,
            lng: -73.9969,
            arrivalTime: "19:00",
            durationMinutes: 60,
            estimatedCost: 0,
            category: "activity",
            notes: "Stunning sunset views of Manhattan skyline. Go early to avoid crowds."
          }
        ],
        dailyEstimatedCost: 58,
        travelDistanceKm: 15.2
      }
    ],
    generatedBy: {
      model: "travel-ai/v1",
      timestamp: "2024-05-05T14:22:00Z"
    }
  }
];

// Function to get a random itinerary based on user preferences
export const generateMockItinerary = (formData: any): ItineraryData => {
  // Select itinerary based on destination similarity or random selection
  const randomIndex = Math.floor(Math.random() * mockItineraries.length);
  const selectedItinerary = { ...mockItineraries[randomIndex] };
  
  // Customize based on form data
  selectedItinerary.destination = formData.destination;
  selectedItinerary.startDate = formData.startDate;
  selectedItinerary.endDate = formData.endDate;
  selectedItinerary.totalBudget = formData.budget;
  selectedItinerary.tripTitle = `${formData.destination} Adventure`;
  
  // Adjust days based on date range
  const start = new Date(formData.startDate);
  const end = new Date(formData.endDate);
  const daysDiff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  
  // Trim or extend days to match the selected date range
  selectedItinerary.days = selectedItinerary.days.slice(0, daysDiff).map((day, index) => {
    const dayDate = new Date(start);
    dayDate.setDate(start.getDate() + index);
    
    return {
      ...day,
      dayIndex: index + 1,
      date: dayDate.toISOString().split('T')[0]
    };
  });
  
  return selectedItinerary;
};