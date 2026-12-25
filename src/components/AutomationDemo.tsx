import { useState } from 'react';
import { RotateCcw } from 'lucide-react';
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
    autoReply: "Yes, we’re open until 10 pm today. What would you like to do?",
    buttons: [
      { label: 'View Menu', reply: ["Cappuccino ₹160 · Cold coffee ₹180 · Pesto sandwich ₹240. Would you like to reserve a table?"] },
      { label: 'Book a Table', reply: ["How many guests are coming, and what time would you like? We’ll check available tables."] },
      { label: 'Get Directions', reply: ["Find us on MG Road, Hyderabad, beside the metro entrance. Parking is behind the café."] },
    ],
  },
  Restaurant: {
    customerMessage: 'Hi, can I reserve a table for tonight?',
    autoReply: "Of course. Choose an option to plan your evening.",
    buttons: [
      { label: 'View Menu', reply: ["Paneer tikka ₹280 · Chicken biryani ₹350 · Double ka meetha ₹140. Any dietary preferences?"] },
      { label: 'Reserve a Table', reply: ["What time tonight and how many guests? We’ll check the dining room and terrace."] },
      { label: 'Contact Restaurant', reply: ["Would you like a call from our host? Tell us a convenient time."] },
    ],
  },
  Hotel: {
    customerMessage: 'Hello, I want to enquire about rooms.',
    autoReply: "Welcome! Check our rooms and rates or ask about your dates.",
    buttons: [
      { label: 'Explore Rooms', reply: ["Deluxe ₹2,400 or Suite ₹4,200 per night. Both include breakfast for two."] },
      { label: 'Check Availability', reply: ["What are your check-in and check-out dates, and how many rooms do you need?"] },
      { label: 'Contact Reception', reply: ["Our front desk is open 24 hours. Would you prefer a call back or a reply here?"] },
    ],
  },
  Clinic: {
    customerMessage: 'Hi, I want to book a consultation.',
    autoReply: "We can help with that. Choose an option below.",
    buttons: [
      { label: 'View Services', reply: ["General consultations run from 9 am to 1 pm. Follow-ups run from 4 to 6 pm."] },
      { label: 'Request Appointment', reply: ["Would you prefer a morning or afternoon consultation? Reception will confirm your slot."] },
      { label: 'Clinic Timings', reply: ["Monday to Saturday, 9 am to 8 pm. Sunday, 10 am to 1 pm."] },
    ],
  },
  Salon: {
    customerMessage: 'Hi, how much is a haircut?',
    autoReply: "Haircuts start at ₹450. Would you like to see prices or book?",
    buttons: [
      { label: 'View Services', reply: ["Choose a cut, colour or spa treatment. A wash and cut takes around 45 minutes."] },
      { label: 'Check Prices', reply: ["Haircut ₹450 · Wash and cut ₹650 · Hair spa from ₹1,200."] },
      { label: 'Request Appointment', reply: ["Which service and day would you like? We’ll check stylist availability."] },
    ],
  },
  Gym: {
    customerMessage: 'Hi, I want to join a gym. What are your plans?',
    autoReply: "We offer monthly, quarterly and annual plans. Try a session first if you like.",
    buttons: [
      { label: 'Membership Plans', reply: ["One month ₹1,500 · Three months ₹3,900 · One year ₹12,000. All include a trainer introduction."] },
      { label: 'Free Trial Enquiry', reply: ["Try a free 45-minute session. Would 7 am or 6 pm suit you better?"] },
      { label: 'Gym Location', reply: ["We’re on Road No. 36, Jubilee Hills. Open daily from 5 am to 10 pm."] },
    ],
  },
  'Real Estate': {
    customerMessage: 'Hi, I am looking for a 2BHK apartment.',
    autoReply: "We have 2BHK homes in west Hyderabad. What would you like to see?",
    buttons: [
      { label: 'Explore Properties', reply: ["We have a 1,150 sq ft 2BHK in Manikonda and a 1,280 sq ft 2BHK in Kokapet. Which area suits you?"] },
      { label: 'View Brochure', reply: ["Our 2BHK has two bathrooms, a balcony and covered parking. Which floor plan would you like to see?"] },
      { label: 'Schedule Site Visit', reply: ["Would you prefer Saturday at 11 am or Sunday at 4 pm? Our advisor will confirm the visit."] },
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

export function AutomationDemo({ compact = false }: { compact?: boolean }) {
  const [business, setBusiness] = useState<BusinessType>(compact ? 'Hotel' : 'Café');
  const [choice, setChoice] = useState<DemoButton | null>(null);
  const scenario = SCENARIOS[business];
  const time = nowTime();
  const messages: Message[] = [
    { from: 'customer', text: scenario.customerMessage, time },
    { from: 'business', text: scenario.autoReply, time },
  ];
  if (choice) {
    messages.push({ from: 'customer', text: choice.label, time });
    choice.reply.forEach(text => messages.push({ from: 'business', text, time }));
  }
  return (
    <div className={compact ? 'mx-auto grid max-w-sm gap-4' : 'mx-auto grid max-w-5xl gap-8 lg:grid-cols-[340px_1fr]'}>
      {/* Business type selector */}
      <div>
        <h3 className="font-display text-lg font-semibold text-white">Try the WhatsApp demo</h3>
        <p className="mt-1 text-sm text-white/75">Pick a business, then tap a reply in the chat.</p>
        {compact ? (
          <select aria-label="Choose a business for the demo" value={business}
            className="mt-3 rounded-xl border border-white/25 bg-ink px-4 py-2 text-base text-white"
            onChange={event => { setBusiness(event.target.value as BusinessType); setChoice(null); }}>
            {BUSINESS_TYPES.map(type => <option key={type}>{type}</option>)}
          </select>
        ) : (
        <div className="mt-3 flex flex-wrap gap-2">
          {BUSINESS_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => { setBusiness(type); setChoice(null); }}
              aria-pressed={business === type}
              className={`rounded-full border px-3 py-2 text-sm font-medium transition ${
                business === type
                  ? 'border-brand-400 bg-brand-500/20 text-white'
                  : 'border-white/15 text-white/65 hover:border-white/35 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        )}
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
                  <p className="text-sm font-semibold text-white">{business} · Demo</p>
                  <p className="text-[10px] text-[#25D366]">online · automated</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChoice(null)}
                aria-label="Reset demonstration"
                title="Reset demonstration"
                className="rounded-full p-2 text-white/60 transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex min-h-[360px] flex-col gap-2.5  bg-[#0B141A] p-4" aria-live="polite">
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
              {!choice && (
                <div className="mt-auto flex flex-col gap-2 pt-2">
                  {scenario.buttons.map((btn) => (
                    <button
                      key={btn.label}
                      type="button"
                      onClick={() => { setChoice(btn); trackEvent('demo_interaction', { demo_type: business, action: btn.label }); }}
                      className="rounded-full border border-[#25D366]/60 bg-[#25D366]/10 px-4 py-2.5 text-sm font-medium text-[#4AE381] transition hover:bg-[#25D366]/20"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button type="button" onClick={() => setChoice(null)} disabled={!choice}
              className="w-full bg-[#1F2C34] py-3 text-sm font-semibold text-emerald-300 disabled:text-white/65">
              {choice ? '← Try another reply' : 'Choose a reply above'}
            </button>
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-white/60">Sample conversation only. No messages are sent.</p>
      </div>
    </div>
  );
}
