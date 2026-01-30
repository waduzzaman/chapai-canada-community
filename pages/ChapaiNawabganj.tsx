import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { Card, CardContent } from '../components/ui/card';

const ChapaiNawabganj: React.FC = () => {
  return (
    <div className="py-16 bg-slate-50 min-h-screen">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeader 
          title="Chapai Nawabganj" 
          subtitle="A district known as the capital of mangoes in Bangladesh, rich in history, architecture, and folklore."
          centered
        />

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <img 
              src="https://picsum.photos/800/600?random=3" 
              alt="Chhota Sona Mosque" 
              className="rounded-xl shadow-xl w-full h-auto object-cover"
            />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Historical Significance</h3>
            <p className="text-slate-600 leading-relaxed mb-6">
              Chapai Nawabganj is home to the ancient capital of Bengal, Gour. The district is dotted with archaeological marvels like the Chhota Sona Mosque, Darasbari Mosque, and the Khania Dighi Mosque. It served as a strategic gateway during the Sultanate period and retains an old-world charm that captivates visitors.
            </p>
            <p className="text-slate-600 leading-relaxed">
              The region also has a strong connection to the liberation war of 1971, with several monuments dedicated to the martyrs who fought for our independence.
            </p>
          </div>
        </div>

        <SectionHeader title="The Mango Capital" subtitle="Celebrating the sweetest fruit of Bengal" className="mb-8" />
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
           {['Fazli', 'Khirsapat (Himsagar)', 'Langra', 'Gopalbhog', 'Amrupali', 'Ashwina'].map((mango, idx) => (
             <Card key={idx} className="border-emerald-100 bg-white">
               <div className="h-40 bg-yellow-50 overflow-hidden relative">
                  <img 
                    src={`https://picsum.photos/400/300?random=${10 + idx}`} 
                    alt={mango} 
                    className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-500"
                  />
               </div>
               <CardContent className="pt-4">
                 <h4 className="text-xl font-semibold text-slate-800">{mango}</h4>
                 <p className="text-sm text-slate-500 mt-2">A popular variety known for its distinct sweetness and aroma.</p>
               </CardContent>
             </Card>
           ))}
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
           <h3 className="text-2xl font-bold text-slate-900 mb-6 text-center">Cultural Heritage: Gambhira</h3>
           <div className="flex flex-col md:flex-row gap-8 items-center">
             <div className="flex-1">
               <p className="text-slate-600 leading-relaxed mb-4">
                 Gambhira is a unique folk song genre native to the Chapai Nawabganj region. It involves a grandfather (Nana) and grandson (Nati) discussing social, political, and daily life issues through dialogue and song.
               </p>
               <p className="text-slate-600 leading-relaxed">
                 This art form is not just entertainment; it's a vehicle for social change and awareness, performed with rhythmic beats and distinctive costumes.
               </p>
             </div>
             <div className="flex-1">
               <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center border-2 border-dashed border-slate-300 text-slate-400">
                  <span className="font-medium">Video Placeholder: Gambhira Performance</span>
               </div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ChapaiNawabganj;