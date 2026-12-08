import { useState } from 'react';
import { ArrowUpRightIcon, CheckIcon } from '../components/Icons';
import { TopHeader } from '../components/Header';
import { SERVICES } from '../data/ngtowncarData';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';

const CATEGORIES = ['All', 'Airport', 'SUV', 'Events', 'Group'];

export default function ServicesScreen({
  onStartBooking,
  onOpenProfile,
  onOpenNotifications,
}) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const visibleServices = SERVICES.filter(
    (s) => activeCategory === 'All' || s.category === activeCategory
  );

  return (
    <div className="flex-1 overflow-y-auto no-scrollbar pb-24">
      <TopHeader
        onOpenNotifications={onOpenNotifications}
        onOpenProfile={onOpenProfile}
      />

      <div className="px-5 pt-1">
        <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-[#111111]">
          Our Services
        </h1>
        <p className="mt-0.5 text-[13px] text-[#6E6E6E]">
          Verified chauffeur transportation across Seattle &amp; WA
        </p>
      </div>

      {/* Category Pills */}
      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <div className="mt-4 px-5">
          <TabsList className="flex w-full items-center justify-between gap-1 border border-black/[0.06] p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="flex-1 px-2 py-1.5 text-[11.5px] font-medium"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      {/* Services List */}
      <div className="mt-4 grid grid-cols-1 gap-4 px-5 @2xl:grid-cols-2">
        {visibleServices.map((svc) => {
          const isExpanded = expandedId === svc.id;
          return (
            <Card
              as="article"
              key={svc.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-black/[0.06] bg-white p-0 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div className="relative h-44 w-full shrink-0 bg-[#F5F3F0]">
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-1 flex-col p-4">
                <h2 className="text-[16px] font-semibold leading-snug text-[#111111]">
                  {svc.title}
                </h2>
                <p className="mt-1.5 line-clamp-2 text-[12.5px] leading-relaxed text-[#6E6E6E]">
                  {svc.summary}
                </p>

                {isExpanded && (
                  <ul className="mt-3 space-y-1.5 rounded-2xl bg-[#F5F3F0] p-3">
                    {svc.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[11.5px] leading-snug text-[#111111]"
                      >
                        <CheckIcon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#111111]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-auto flex items-center justify-between gap-2 pt-4">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setExpandedId(isExpanded ? null : svc.id)}
                    className="h-auto rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-[#111111] transition-colors hover:bg-[#EAE7E2]"
                  >
                    {isExpanded ? 'Less' : 'Details'}
                  </Button>

                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => onStartBooking({ serviceId: svc.id })}
                    className="h-auto gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white transition-transform active:scale-95"
                  >
                    <span>Book</span>
                    <ArrowUpRightIcon className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
