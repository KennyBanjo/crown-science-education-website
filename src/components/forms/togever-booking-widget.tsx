'use client';

import { useEffect } from 'react';

const WIDGET_URL = process.env.NEXT_PUBLIC_TOGEVER_WIDGET_URL || 'http://localhost:3000';

/** Togever consultation booking widget, embedded as an auto-resizing iframe. */
export function TogeverBookingWidget() {
  useEffect(() => {
    // Auto-resize iframe based on content
    const handleMessage = (e: MessageEvent) => {
      if (e.data && e.data.type === 'togever-booking-resize') {
        const iframe = document.getElementById('togever-booking-iframe') as HTMLIFrameElement;
        if (iframe) {
          iframe.style.height = e.data.height + 'px';
        }
      }
    };

    // Update iframe src with parent domain
    const iframe = document.getElementById('togever-booking-iframe') as HTMLIFrameElement;
    if (iframe && typeof window !== 'undefined') {
      const parentDomain = window.location.hostname;
      const url = new URL(iframe.src);
      url.searchParams.set('parentDomain', parentDomain);
      iframe.src = url.toString();
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  return (
    <iframe
      id="togever-booking-iframe"
      title="Book your free consultation"
      src={`${WIDGET_URL}/book?embed=true`}
      width="100%"
      frameBorder="0"
      scrolling="no"
      referrerPolicy="strict-origin-when-cross-origin"
      style={{
        border: 'none',
        minHeight: '600px',
        overflow: 'hidden',
      }}
    />
  );
}
