import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { EventItem } from '../types';

const events: EventItem[] = [
  {
    id: '1',
    title: 'Annual Mango Festival 2024',
    date: 'July 15, 2024',
    location: 'Dentonia Park, Toronto',
    description: 'Join us for a day filled with mango tasting, cultural performances, and family fun.',
    image: 'https://picsum.photos/600/300?random=50'
  },
  {
    id: '2',
    title: 'Eid Reunion Gathering',
    date: 'April 20, 2024',
    location: 'Bangladeshi Community Centre',
    description: 'Celebrating Eid with delicious traditional food and meet-and-greet with new families.',
    image: 'https://picsum.photos/600/300?random=51'
  },
  {
    id: '3',
    title: 'Winter Pitha Utshob',
    date: 'January 10, 2024',
    location: 'Scarborough Community Hall',
    description: 'Enjoy the warmth of winter with traditional homemade Pithas and folk music.',
    image: 'https://picsum.photos/600/300?random=52'
  }
];

const Events: React.FC = () => {
  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title="Community Events" 
          subtitle="Join us in our celebrations and gatherings."
        />

        <div className="space-y-8">
          {events.map((event) => (
            <Card key={event.id} className="flex flex-col md:flex-row overflow-hidden hover:shadow-md transition-shadow">
              <div className="md:w-1/3 h-48 md:h-auto relative">
                <img 
                  src={event.image} 
                  alt={event.title} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col">
                <CardHeader>
                  <CardTitle className="text-2xl text-emerald-800">{event.title}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex flex-col gap-2 mb-4 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-emerald-600" />
                      <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-emerald-600" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                  <p className="text-slate-600">{event.description}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">View Details</Button>
                </CardFooter>
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-12 text-center">
            <p className="text-slate-500 mb-4">Want to host an event or volunteer?</p>
            <Button>Get in Touch</Button>
        </div>
      </div>
    </div>
  );
};

export default Events;