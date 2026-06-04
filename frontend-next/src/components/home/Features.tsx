"use client";

import { ShieldCheck, Truck, Banknote, Library } from "lucide-react";

const features = [
  {
    title: "Top Trusted",
    subtitle: "Trusted by thousands of readers",
    icon: ShieldCheck,
  },
  {
    title: "7 Days Delivery",
    subtitle: "Fast delivery all over Pakistan",
    icon: Truck,
  },
  {
    title: "Cash on Delivery",
    subtitle: "Pay when you receive your order",
    icon: Banknote,
  },
  {
    title: "500+ Books",
    subtitle: "Wide collection of books available",
    icon: Library,
  },
];

const Features = () => {
  return (
    <section className="w-full flex justify-center border-b border-gray-100" style={{ backgroundColor: '#fff8f2', paddingTop: '80px', paddingBottom: '80px' }}>
      <div className="w-full max-w-[1280px] px-4">
        <div className="flex flex-wrap justify-center gap-6 w-full">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group flex flex-col items-center justify-center text-center bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.05)] hover:shadow-[0_12px_40px_rgba(225,113,28,0.15)] border border-orange-50/50 transition-all duration-300 hover:-translate-y-2 cursor-pointer w-[260px] sm:w-[280px]"
                style={{ paddingTop: '32px', paddingBottom: '32px', paddingLeft: '24px', paddingRight: '24px' }}
              >
                <div 
                  className="w-16 h-16 rounded-full bg-[#e1711c] flex items-center justify-center shadow-[0_4px_16px_rgba(225,113,28,0.3)] group-hover:scale-110 transition-transform duration-300 ring-4 ring-orange-100/50 ring-offset-4 ring-offset-white"
                  style={{ marginBottom: '24px' }}
                >
                  <Icon className="w-7 h-7 text-white" strokeWidth={2.5} />
                </div>
                <h3 className="text-xl font-bold text-[#131921] mb-4">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {feature.subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;