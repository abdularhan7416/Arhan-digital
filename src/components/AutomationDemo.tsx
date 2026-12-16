import { useEffect, useRef, useState } from 'react';
import { RotateCcw, Send } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

type BusinessType = 'Café' | 'Restaurant' | 'Hotel' | 'Clinic' | 'Salon' | 'Gym' | 'Real Estate';

interface DemoButton {
  label: string;
  reply: string[];
}

interface DemoScenario {
  customerMessage: string;
  autoReply: string;
  buttons: DemoButton[];
}

const SCENARIOS: Record<BusinessType, DemoScenario> = {
  Café: {
    customerMessage: 'Hi! Are you open today?',
    autoReply: 'Welcome to our café! How can we help you today?',
    buttons: [
      { label: 'View Menu', reply: ['Here is today\'s menu with prices and new arrivals.', '(Sample menu link — replaced with your real menu in your setup.)'] },
      { label: 'Book a Table', reply: ['Great! For how many people and what time would you like to visit?', 'Please share your name and preferred time — your table request is noted. (Sample data)'] },
      { label: 'Get Directions', reply: ['We are located at MG Road, Hyderabad. Here is the map link:', '(Sample location link — your real Google Maps link goes here.)'] },
    ],
  },
  Restaurant: {
    customerMessage: 'Hi, can I reserve a table for tonight?',
    autoReply: 'Welcome! Thank you for reaching out. How can we help you today?',
    buttons: [
      { label: 'View Menu', reply: ['Here is our full menu — starters, mains, desserts and today\'s specials.', '(Sample menu link — replaced with your real menu in your setup.)'] },
      { label: 'Reserve a Table', reply: ['Wonderful! Please tell us the date, time and number of guests.', 'Your reservation request has been recorded. (Sample data — the real setup notifies your team instantly.)'] },
      { label: 'Contact Restaurant', reply: ['Connecting you to our team. If all staff are busy, your message is saved and we will reply shortly.', '(In your real setup, this hands the chat to a staff member.)'] },
    ],
  },
  Hotel: {
    customerMessage: 'Hello, I want to enquire about rooms.',
    autoReply: 'Welcome to our hotel! We are happy to help you.',
    buttons: [
      { label: 'Explore Rooms', reply: ['Here are our room categories: Deluxe, Executive and Suite — with photos, facilities and sample rates.', '(Sample room details — your real room information appears here.)'] },
      { label: 'Check Availability', reply: ['Please share your check-in and check-out dates.', 'Noted! Our front desk will confirm availability shortly. (Sample data)'] },
      { label: 'Contact Reception', reply: ['You can also call our front desk directly, or leave your number here and we will call you back.', '(Sample response — your reception contact details appear here.)'] },
    ],
  },
  Clinic: {
    customerMessage: 'Hi, I want to book a consultation.',
    autoReply: 'Welcome to our clinic. How can we assist you today?',
    buttons: [
      { label: 'View Services', reply: ['We offer consultations, health check-ups, diagnostics and follow-up care. Here is the full list with timings.', '(Sample service list — your real services appear here.)'] },
      { label: 'Request Appointment', reply: ['Please share your preferred date and time along with your name.', 'Your appointment request has been recorded. Our staff will confirm shortly. (Sample data)'] },
      { label: 'Clinic Timings', reply: ['Our timings: Monday–Saturday 9:00 AM – 8:00 PM, Sunday 10:00 AM – 1:00 PM.', '(Sample timings — replaced with your real schedule.)'] },
    ],
  },
  Salon: {
    customerMessage: 'Hi, how much is a haircut?',
    autoReply: 'Welcome! Thank you for messaging us. How can we help?',
    buttons: [
      { label: 'View Services', reply: ['Here is our services list — hair, skin, bridal and grooming services with details.', '(Sample services — your real price list appears here.)'] },
      { label: 'Check Prices', reply: ['Here is our latest price list for all services.', '(Sample price list — your real prices appear here.)'] },
      { label: 'Request Appointment', reply: ['Please share your preferred date, time and service.', 'Your appointment request has been recorded. (Sample data)'] },
    ],
  },
  Gym: {
    customerMessage: 'Hi, I want to join a gym. What are your plans?',
    autoReply: 'Welcome to the gym family! Let\'s help you get started.',
    buttons: [
      { label: 'Membership Plans', reply: ['Here are our plans: monthly, quarterly and annual — with training options included.', '(Sample plans — your real membership details appear here.)'] },
      { label: 'Free Trial Enquiry', reply: ['Great! Please share your name and number to book your free trial session.', 'Your free trial request has been recorded. (Sample data)'] },
      { label: 'Gym Location', reply: ['We are located in Jubilee Hills, Hyderabad — here is the map link and timings.', '(Sample location — your real address and map link appear here.)'] },
    ],
  },
  'Real Estate': {
    customerMessage: 'Hi, I am looking for a 2BHK apartment.',
    autoReply: 'Welcome! Thank you for your interest. How can we help you today?',
    buttons: [
      { label: 'Explore Properties', reply: ['Here are our current listings — 2BHK and 3BHK apartments with photos, sizes and locations.', '(Sample listings — your real property details appear here.)'] },
      { label: 'View Brochure', reply: ['Here is the complete brochure with floor plans and pricing.', '(Sample brochure link — your real brochure appears here.)'] },
      { label: 'Schedule Site Visit', reply: ['Please share your preferred day and time along with your name and number.', 'Your site visit request has been recorded. Our team will confirm shortly. (Sample data)'] },
    ],
  },
};

const BUSINESS_TYPES = Object.keys(SCENARIOS) as BusinessType[];

interface Message {
  from: 'customer' | 'business';
  text: string;
  time: string;
}

const nowTime = () =>
  new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true });

export function AutomationDemo() {
  const [business, setBusiness] = useState<BusinessType>('Café');
  const [messages, setMessages] = useState<Message[]>([]);
  const [showButtons, setShowButtons] = useState(false);
  const [typing, setTyping] = useState(false);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const pushMessages = (msgs: Message[], delays: number[]) => {
    clearTimers();
    setMessages([]);
    setShowButtons(false);
    setTyping(false);
    delays.forEach((delay, i) => {
      const isLast = i === delays.length - 1;
      if (!isLast) {
        timers.current.push(
          window.setTimeout(() => setTyping(true), i === 0 ? delay : delay - 700)
        );
      }
      timers.current.push(
        window.setTimeout(() => {
          setTyping(false);
          setMessages((prev) => [...prev, msgs[i]]);
          if (isLast && msgs[0].from === 'business') setShowButtons(true);
        }, delay)
      );
    });
  };

  const startDemo = (type: BusinessType) => {
    const scenario = SCENARIOS[type];
    const time = nowTime();
    pushMessages(
      [
        { from: 'customer', text: scenario.customerMessage, time },
        { from: 'business', text: scenario.autoReply, time },
      ],
      [500, 2100]
    );
  };

  useEffect(() => {
    startDemo(business);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [business]);

  const handleButton = (btn: DemoButton) => {
    trackEvent('demo_request', { demo_type: business, action: btn.label });
    const time = nowTime();
    setMessages((prev) => [
      ...prev,
      { from: 'customer', text: btn.label, time },
      ...btn.reply.map((text): Message => ({ from: 'business', text, time })),
    ]);
    setShowButtons(false);
  };

  const scenario = SCENARIOS[business];

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[minmax(0,340px)_1fr] lg:items-start">
      {/* Business type selector */}
      <div>
        <h3 className="font-display text-lg font-semibold text-white">Choose a business type</h3>
        <p className="mt-1 text-sm text-white/55">The conversation changes for each type.</p>
        <div className="mt-5 flex flex-wrap gap-2 lg:flex-col lg:flex-nowrap">
          {BUSINESS_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setBusiness(type)}
              aria-pressed={business === type}
              className={`rounded-full border px-4 py-2.5 text-sm font-medium transition lg:w-full lg:text-left ${
                business === type
                  ? 'border-brand-400 bg-brand-500/20 text-white'
                  : 'border-white/15 text-white/65 hover:border-white/35 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Phone mockup */}
      <div className="mx-auto w-full max-w-sm">
        <div className="rounded-[2.2rem] border border-white/15 bg-[#0B0E17] p-2.5 shadow-2xl shadow-brand-500/10">
          <div className="overflow-hidden rounded-[1.8rem] bg-[#0B141A]">
            {/* Chat header */}
            <div className="flex items-center justify-between bg-[#1F2C34] px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-xs font-bold text-white">
                  {business.slice(0, 1)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">{business} Business</p>
                  <p className="text-[10px] text-[#25D366]">online · automated</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => startDemo(business)}
                aria-label="Reset demonstration"
                title="Reset demonstration"
                className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex h-[380px] flex-col gap-2.5 overflow-y-auto bg-[#0B141A] p-4" aria-live="polite">
              {messages.map((msg, i) => (
                <div
                  key={`${i}-${msg.text.slice(0, 12)}`}
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-snug ${
                    msg.from === 'customer'
                      ? 'self-end rounded-br-sm bg-[#005C4B] text-white'
                      : 'self-start rounded-bl-sm bg-[#1F2C34] text-white'
                  }`}
                >
                  {msg.text}
                  <span className="mt-1 block text-right text-[10px] text-white/45">{msg.time}</span>
                </div>
              ))}
              {typing && (
                <div className="flex w-16 items-center justify-center gap-1 self-start rounded-2xl rounded-bl-sm bg-[#1F2C34] px-4 py-3">
                  <span className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/60" />
                  <span className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/60 [animation-delay:0.2s]" />
                  <span className="h-1.5 w-1.5 animate-pulseSoft rounded-full bg-white/60 [animation-delay:0.4s]" />
                </div>
              )}
              {showButtons && (
                <div className="mt-auto flex flex-col gap-2 pt-2">
                  {scenario.buttons.map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => handleButton(btn)}
                      className="rounded-full border border-[#25D366]/60 bg-[#25D366]/10 px-4 py-2.5 text-sm font-medium text-[#4AE381] transition hover:bg-[#25D366]/20"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input bar (decorative) */}
            <div className="flex items-center gap-2 bg-[#1F2C34] px-3 py-2.5">
              <div className="flex-1 rounded-full bg-[#2A3942] px-4 py-2 text-xs text-white/40">
                Type a message..
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366]/20">
                <Send className="h-3.5 w-3.5 text-[#25D366]" />
              </div>
            </div>
          </div>
        </div>
        <p className="mt-3 text-center text-[11px] text-white/40">
          Interactive demonstration with sample data only — no real messages are sent and no customer information is
          collected.
        </p>
      </div>
    </div>
  );
}
