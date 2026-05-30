'use client';

import Image from 'next/image';
import dynamic from 'next/dynamic';
import type { Itinerary } from '../itineraries';

const IndiaMap = dynamic(() => import('../IndiaMap'), { ssr: false });

/**
 * Itinerary section — matches Figma. Sticky map column on the left, day-by-day
 * cards on the right, then a "Suggested Hotels" 3-card row underneath (only
 * rendered when the itinerary entry has `suggestedHotels` populated).
 */
export default function DaysSection({ itinerary }: { itinerary: Itinerary }) {
  const stops = (itinerary.coordinates ?? []).map((s) => ({
    name: s.name,
    lat: s.lat,
    lng: s.lng,
    modeToNext: s.modeToNext === 'road' || s.modeToNext === 'air' ? s.modeToNext : null,
  }));

  return (
    <section id="itinerary" className="w-full bg-white scroll-mt-20 pt-10 md:pt-14 pb-12 md:pb-16">
      <div className="w-[92%] max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-6 lg:gap-8 items-start">
        {/* Sticky map */}
        <div className="hidden lg:block sticky top-24 self-start w-full">
          <div className="bg-white border-2 border-[#E9E4BF] rounded-lg overflow-hidden">
            <div className="h-[calc(100vh-12rem)] min-h-[420px] max-h-[600px]">
              <IndiaMap coordinates={stops} />
            </div>
          </div>
        </div>

        {/* Day cards column — cream panel */}
        <div className="w-full min-w-0 bg-[#FFFDEC] border border-[#E9E4BF] rounded-[14px] p-5 md:p-6 lg:p-7">
          <h2
            className="text-2xl md:text-3xl lg:text-[40px] font-semibold text-[#141313] leading-tight mb-6 md:mb-8"
            style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            Itinerary
          </h2>

          <div className="flex flex-col gap-4 md:gap-5">
            {itinerary.days.map((day) => (
              <article
                key={day.day}
                className="group bg-white border-2 border-[#E9E4BF] rounded-[10px] overflow-hidden transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#E07B39]/40 hover:shadow-[0_10px_28px_-14px_rgba(0,0,0,0.18)]"
                style={{ fontFamily: 'var(--font-merriweather), Georgia, serif' }}
              >
                <header className="flex flex-wrap items-center gap-3 md:gap-5 px-3 md:px-4 py-2 md:py-2.5 border-b-2 border-[#E9E4BF]">
                  <span className="inline-flex items-center justify-center px-4 py-2 bg-[#F8F6E1] text-[#424242] text-sm md:text-[15px] tracking-[0.04em] rounded-[10px] whitespace-nowrap">
                    Day {day.day.toString().padStart(2, '0')}
                  </span>
                  <h3 className="flex-1 text-[15px] md:text-base lg:text-[17px] text-[#424242] leading-snug min-w-0 tracking-[0.02em]">
                    {day.title}
                  </h3>
                  <span className="text-[13px] md:text-sm text-[#424242] whitespace-nowrap tracking-[0.02em]">
                    <span className="font-semibold">Overnight</span>{' '}
                    {day.overnight}
                  </span>
                </header>

                <div className="flex flex-col md:flex-row gap-4 md:gap-0 p-4 md:p-0">
                  <p className="flex-1 md:py-4 md:px-5 text-[14px] md:text-[15px] leading-[1.7] text-[#424242] font-light">
                    {day.description}
                  </p>
                  {day.image && (
                    <div className="relative w-full md:w-44 lg:w-52 aspect-[4/3] self-start shrink-0 overflow-hidden">
                      <Image
                        src={day.image}
                        alt={day.title}
                        fill
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                        sizes="(max-width: 768px) 100vw, 208px"
                      />
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Suggested Hotels — white card so it lifts off the cream panel */}
          {itinerary.suggestedHotels && itinerary.suggestedHotels.length > 0 && (
            <div className="mt-8 md:mt-10 bg-white border border-[#E9E4BF] rounded-[10px] overflow-hidden">
              <div className="bg-[#F8F6E1] px-5 md:px-6 py-3.5 md:py-4 border-b border-[#E9E4BF] flex items-center gap-3">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-5 h-5 text-[#424242]"
                >
                  {/* Hotel building — 3 storeys with window grid + entrance */}
                  <path d="M4 21V6.5a1 1 0 0 1 .55-.9l7-3.5a1 1 0 0 1 .9 0l7 3.5a1 1 0 0 1 .55.9V21" />
                  <path d="M3 21h18" />
                  <path d="M10.5 21v-3.5a1.5 1.5 0 0 1 3 0V21" />
                  <rect x="7" y="8.5" width="2.2" height="2.2" rx="0.3" />
                  <rect x="14.8" y="8.5" width="2.2" height="2.2" rx="0.3" />
                  <rect x="7" y="13" width="2.2" height="2.2" rx="0.3" />
                  <rect x="14.8" y="13" width="2.2" height="2.2" rx="0.3" />
                </svg>
                <h3
                  className="text-lg md:text-xl text-[#141313] tracking-[0.02em]"
                  style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  Suggested Hotels
                </h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5 p-4 md:p-6">
                {itinerary.suggestedHotels.map((hotel, i) => (
                  <div
                    key={i}
                    className="bg-white border border-[#E9E4BF] rounded-[10px] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
                  >
                    <div className="relative w-full aspect-[4/3]">
                      <Image
                        src={hotel.image}
                        alt={`${hotel.name}, ${hotel.city}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      />
                    </div>
                    <div className="px-4 py-3 flex items-center justify-between gap-3">
                      <span
                        className="text-base md:text-lg font-semibold text-[#141313] truncate"
                        style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
                      >
                        {hotel.name}
                      </span>
                      <span
                        className="text-sm text-[#424242] whitespace-nowrap"
                        style={{ fontFamily: 'var(--font-merriweather), Georgia, serif' }}
                      >
                        {hotel.city}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
