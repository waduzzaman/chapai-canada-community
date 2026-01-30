import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { GraduationCap, Briefcase, Home, HeartHandshake } from 'lucide-react';

const Canada: React.FC = () => {
  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title="Life in Canada" 
          subtitle="Navigating the journey from the Padma to the Pacific (and Atlantic)."
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 mb-16">
          <Card className="border-l-4 border-l-red-500 shadow-md">
            <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                <Home className="h-6 w-6" />
              </div>
              <CardTitle>Settlement & Housing</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Finding a home in cities like Toronto, Montreal, or Calgary can be challenging. We provide guides on renting, understanding tenant rights, and purchasing your first home in Canada.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500 shadow-md">
             <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                <Briefcase className="h-6 w-6" />
              </div>
              <CardTitle>Career & Employment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Tips on Canadian resume style, networking, and professional licensing. We organize mentorship programs connecting established professionals with newcomers.
              </p>
            </CardContent>
          </Card>

          <Card className="border-l-4 border-l-red-500 shadow-md">
             <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                <GraduationCap className="h-6 w-6" />
              </div>
              <CardTitle>Education</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Information for international students and families with school-aged children. Understanding the Canadian school system and university application processes.
              </p>
            </CardContent>
          </Card>

           <Card className="border-l-4 border-l-red-500 shadow-md">
             <CardHeader className="flex flex-row items-center gap-4">
              <div className="p-3 bg-red-100 rounded-full text-red-600">
                <HeartHandshake className="h-6 w-6" />
              </div>
              <CardTitle>Cultural Integration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600">
                Balancing our Bangladeshi identity with Canadian values. Celebrating multiculturalism and participating in local civic activities.
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-slate-50 rounded-2xl p-8 md:p-12">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Did you know?</h3>
            <p className="text-lg text-slate-600 italic">
              "The Bangladeshi community in Canada is one of the fastest-growing diasporas, contributing significantly to sectors like engineering, IT, and healthcare."
            </p>
            <div className="mt-8 flex justify-center gap-2">
              <span className="inline-block w-3 h-3 rounded-full bg-emerald-500"></span>
              <span className="inline-block w-3 h-3 rounded-full bg-red-500"></span>
              <span className="inline-block w-3 h-3 rounded-full bg-emerald-500"></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Canada;