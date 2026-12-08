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
        <div className="mt-4 overflow-x-auto no-scrollbar px-5">
          <TabsList className="w-max gap-2">
            {CATEGORIES.map((cat) => (
              <TabsTrigger
                key={cat}
                value={cat}
                className="px-4 py-2 text-[12.5px] font-semibold"
              >
                {cat}
              </TabsTrigger>
            ))}
          </TabsList>
        </div>
      </Tabs>

      {/* Services List */}
      <div className="mt-3 grid grid-cols-1 gap-3 px-5 @2xl:grid-cols-2 @2xl:gap-4">
        {visibleServices.map((svc) => {
          const isExpanded = expandedId === svc.id;
          return (
            <Card
              as="article"
              key={svc.id}
              className="rounded-3xl border border-black/[0.06] p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]"
            >
              <div className="relative h-28 w-full overflow-hidden rounded-[18px] bg-[#F5F3F0]">
                <img
                  src={svc.image}
                  alt={svc.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="mt-2.5 px-0.5">
                <h2 className="line-clamp-1 text-[14px] font-semibold text-[#111111]">
                  {svc.title}
                </h2>
                <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6E6E6E]">
                  {svc.summary}
                </p>

                {isExpanded && (
                  <ul className="mt-2 space-y-1 rounded-2xl bg-[#F5F3F0] p-2.5">
                    {svc.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[10.5px] text-[#111111]"
                      >
                        <CheckIcon className="mt-0.5 h-3 w-3 shrink-0 text-[#111111]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-2 flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    onClick={() => setExpandedId(isExpanded ? null : svc.id)}
                    className="h-auto rounded-full px-3.5 py-1.5 text-[10.5px] font-semibold text-[#111111] transition-colors hover:bg-[#EAE7E2]"
                  >
                    {isExpanded ? 'Less' : 'Details'}
                  </Button>

                  <Button
                    type="button"
                    variant="default"
                    size="sm"
                    onClick={() => onStartBooking({ serviceId: svc.id })}
                    className="h-auto gap-1 rounded-full px-3.5 py-1.5 text-[10.5px] font-semibold text-white transition-transform active:scale-95"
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
