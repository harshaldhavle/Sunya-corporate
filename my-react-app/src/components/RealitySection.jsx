import {
  Clock,
  PhoneCall,
  Monitor,
  Gauge,
  ListTodo,
  Sparkles,
  HeartHandshake,
  Moon,
  Target,
} from 'lucide-react';
import { STRESS_FACTORS } from '../data/corporateData';

const ICON_MAP = {
  Clock,
  PhoneCall,
  Monitor,
  Gauge,
  ListTodo,
  Sparkles,
  HeartHandshake,
  Moon,
  Target,
};

export default function RealitySection() {
  return (
    <section id="reality" className="section-gap scroll-mt-20 bg-white">
      <div className="page-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 rounded-2xl overflow-hidden h-[380px] sm:h-[480px] lg:h-[540px]">
          <img
            src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85"
            alt="Corporate professionals in a workplace"
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="lg:col-span-6">
          <span className="section-label">The workplace reality</span>
          <h2 className="subheading">
            The workday ends.
            <br />
            Does the stress?
          </h2>
          <p className="section-body">
            Employees may leave the office, yet the mental load follows them home.
          </p>

          <blockquote className="my-8 border-l-2 border-[#2b245d] pl-5 text-xl sm:text-2xl font-normal tracking-tight text-[#111827] leading-snug">
            The body reaches home,
            <br />
            but the mind stays at work.
          </blockquote>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-4 py-6 border-y border-gray-100">
            {STRESS_FACTORS.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Clock;
              return (
                <div key={item.label} className="flex items-center gap-2.5 text-sm text-[#374151]">
                  <IconComponent className="h-4 w-4 shrink-0 text-[#2b245d]/75" />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

          <p className="mt-7 text-base font-medium text-[#2b245d]">
            Stress should not become workplace culture.
          </p>
        </div>
      </div>
    </section>
  );
}
