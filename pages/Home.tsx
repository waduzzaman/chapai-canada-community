import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Users, Calendar } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import SectionHeader from '../components/SectionHeader';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-900 to-slate-900 opacity-90"></div>
        <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080')] bg-cover bg-center mix-blend-overlay opacity-30"></div>
        
        <div className="container relative mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Welcome to <span className="text-emerald-400">Chapai Nawabganj</span> in Canada
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10">
            A vibrant community of expatriates connecting our rich heritage from the Mango Capital to the Maple Leaf nation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/community">
              <Button size="lg" className="bg-emerald-600 hover:bg-emerald-700 text-white border-none w-full sm:w-auto">
                Join Community <Users className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link to="/events">
              <Button variant="outline" size="lg" className="bg-transparent text-white border-white hover:bg-white hover:text-slate-900 w-full sm:w-auto">
                View Events <Calendar className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Feature Section */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="overflow-hidden border-emerald-100 hover:shadow-lg transition-shadow">
              <div className="h-48 bg-emerald-100 relative">
                <img src="https://picsum.photos/800/400?random=1" alt="Chapai Heritage" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Chapai Nawabganj Heritage</CardTitle>
                <CardDescription>The land of mangoes, silk, and history.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-6">
                  Explore the rich history of Gour, the tradition of Gambhira, and the world-famous mango varieties that define our roots.
                </p>
                <Link to="/chapai-nawabganj">
                  <Button variant="outline" className="w-full">
                    Discover Roots <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="overflow-hidden border-red-100 hover:shadow-lg transition-shadow">
              <div className="h-48 bg-red-50 relative">
                 <img src="https://picsum.photos/800/400?random=2" alt="Life in Canada" className="w-full h-full object-cover" />
              </div>
              <CardHeader>
                <CardTitle>Life in Canada</CardTitle>
                <CardDescription>Building a new home, maintaining our identity.</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600 mb-6">
                  Resources for settlement, career guidance, and cultural integration for Bangladeshi expatriates thriving in Canada.
                </p>
                <Link to="/canada">
                  <Button variant="outline" className="w-full">
                    Explore Resources <MapPin className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Stats or Highlights */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 md:px-6">
           <SectionHeader title="Our Community Highlights" centered />
           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div className="p-6 bg-slate-50 rounded-xl">
               <div className="text-4xl font-bold text-emerald-600 mb-2">500+</div>
               <div className="text-slate-600 font-medium">Families</div>
             </div>
             <div className="p-6 bg-slate-50 rounded-xl">
               <div className="text-4xl font-bold text-emerald-600 mb-2">50+</div>
               <div className="text-slate-600 font-medium">Yearly Events</div>
             </div>
             <div className="p-6 bg-slate-50 rounded-xl">
               <div className="text-4xl font-bold text-emerald-600 mb-2">5</div>
               <div className="text-slate-600 font-medium">Canadian Cities</div>
             </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;