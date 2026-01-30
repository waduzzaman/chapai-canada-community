import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';

const Community: React.FC = () => {
  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title="Our Community" 
          subtitle="United by roots, driven by shared values."
          centered
        />

        {/* Mission Vision */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-emerald-700 mb-4">Our Mission</h3>
            <p className="text-slate-600 leading-relaxed">
              To create a supportive and inclusive platform for people from Chapai Nawabganj living in Canada. We aim to help newcomers settle, preserve our rich cultural heritage for the next generation, and contribute positively to Canadian society.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-emerald-700 mb-4">Our Vision</h3>
            <p className="text-slate-600 leading-relaxed">
              A thriving, connected community where every member feels supported, valued, and empowered to succeed while holding onto the traditions that define who we are.
            </p>
          </div>
        </div>

        {/* Members/Volunteers */}
        <SectionHeader title="Community Volunteers" className="mb-8" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <Card key={item} className="text-center">
              <CardContent className="pt-6">
                <div className="w-24 h-24 mx-auto rounded-full bg-slate-200 mb-4 overflow-hidden">
                  <img src={`https://picsum.photos/200/200?random=${item + 20}`} alt="Member" className="w-full h-full object-cover" />
                </div>
                <CardTitle className="text-lg mb-1">Community Member</CardTitle>
                <CardDescription>Volunteer / Coordinator</CardDescription>
                <p className="text-sm text-slate-500 mt-3">
                  Dedicated to organizing cultural events and helping newcomers settle in.
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;