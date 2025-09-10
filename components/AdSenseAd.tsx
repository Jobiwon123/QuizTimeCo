import { useEffect, useRef } from 'react';

interface AdSenseAdProps {
  adSlot: string;
  adFormat?: 'auto' | 'rectangle' | 'vertical' | 'horizontal';
  adLayout?: string;
  className?: string;
  style?: React.CSSProperties;
  responsive?: boolean;
}

declare global {
  interface Window {
    adsbygoogle: any[];
  }
}

export default function AdSenseAd({
  adSlot,
  adFormat = 'auto',
  adLayout,
  className = '',
  style = {},
  responsive = true
}: AdSenseAdProps) {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Only load ads in production or when GOOGLE_ADSENSE_ID is set
    if (process.env.NODE_ENV !== 'production' && !process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID) {
      return;
    }

    try {
      // Push ad to AdSense queue
      if (typeof window !== 'undefined' && window.adsbygoogle) {
        window.adsbygoogle.push({});
      }
    } catch (error) {
      console.error('AdSense error:', error);
    }
  }, []);

  // In development, show a placeholder
  if (process.env.NODE_ENV !== 'production' && !process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID) {
    return (
      <div 
        className={`bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-500 text-sm ${className}`}
        style={{ minHeight: '250px', ...style }}
      >
        <div className="text-center">
          <div className="text-2xl mb-2">📢</div>
          <div>Ad Placeholder</div>
          <div className="text-xs mt-1">AdSense Slot: {adSlot}</div>
        </div>
      </div>
    );
  }

  return (
    <div className={className} style={style}>
      <ins
        ref={adRef}
        className="adsbygoogle"
        style={{ display: 'block', ...style }}
        data-ad-client={process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_ID}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-ad-layout={adLayout}
        data-full-width-responsive={responsive ? 'true' : 'false'}
      />
    </div>
  );
}

// Specific ad components for different placements
export function HeaderAd({ className = '' }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="1234567890" // Replace with actual ad slot
      adFormat="horizontal"
      className={`w-full ${className}`}
      style={{ minHeight: '90px' }}
    />
  );
}

export function SidebarAd({ className = '' }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="1234567891" // Replace with actual ad slot
      adFormat="vertical"
      className={`w-full ${className}`}
      style={{ minHeight: '600px' }}
    />
  );
}

export function InContentAd({ className = '' }: { className?: string }) {
  return (
    <AdSenseAd
      adSlot="1234567892" // Replace with actual ad slot
      adFormat="rectangle"
      className={`w-full ${className}`}
      style={{ minHeight: '250px' }}
    />
  );
}

export function ResultsPageAd({ 
  outcome, 
  className = '' 
}: { 
  outcome: string;
  className?: string;
}) {
  // Different ad slots based on quiz outcome for better targeting
  const adSlotMap: Record<string, string> = {
    cottagecore: '1234567893',
    clean: '1234567894',
    dark: '1234567895',
    y2k: '1234567896',
    default: '1234567897'
  };

  const adSlot = adSlotMap[outcome] || adSlotMap.default;

  return (
    <AdSenseAd
      adSlot={adSlot}
      adFormat="auto"
      className={`w-full ${className}`}
      style={{ minHeight: '250px' }}
    />
  );
}