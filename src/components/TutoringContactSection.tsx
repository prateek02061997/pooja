import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  ASSETS,
  PEER_RECOMMENDATIONS,
  PROFILE_LINKS,
  SOCIAL_CHANNELS,
  STUDENT_REVIEWS,
  TUTORING_RATES,
  TUTORING_TRACKS,
  type SocialChannel,
} from '../data/profile';
import { SpreadSheet } from './MagazineChrome';

type InquiryTopic =
  | 'Tutoring Inquiry: Universal Maths Truth'
  | 'Academic Collaboration'
  | 'Guest Lecture or Mentorship'
  | 'General Message';

type TestimonialTab = 'reviews' | 'recommendations';
type DeliveryState = 'idle' | 'sending' | 'sent' | 'fallback';

interface SubmittedInquiry {
  name: string;
  email: string;
  topic: InquiryTopic;
  message: string;
  delivery: DeliveryState;
}

const RECIPIENT_EMAIL = 'poojadhiman2593@gmail.com';
const FORMSUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${RECIPIENT_EMAIL}`;
const SUPERPROF_URL =
  'https://www.superprof.co.nz/phd-mathematics-nzqa-level-the-highest-academic-qualification-new-zealand-with-over-years-teaching-experience.html';
const INSTAGRAM_URL = 'https://www.instagram.com/maths_universal_truth/';

function ChannelIcon({ id }: { id: SocialChannel['id'] }) {
  if (id === 'linkedin') {
    return (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        className="w-4 h-4 stroke-current fill-none"
        strokeWidth="1.75"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="0.8" className="fill-current stroke-none" />
      </svg>
    );
  }
  if (id === 'superprof') {
    return (
      <svg
        className="w-4 h-4 stroke-current fill-none"
        strokeWidth="1.75"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M12 3 2 8l10 5 10-5-10-5Z" />
        <path d="M6 10.5V16c0 1.66 2.69 3 6 3s6-1.34 6-3v-5.5" />
      </svg>
    );
  }
  return (
    <svg
      className="w-4 h-4 stroke-current fill-none"
      strokeWidth="1.75"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M3 21h18" />
      <path d="M5 21V7l7-4 7 4v14" />
      <path d="M9 21v-6h6v6" />
    </svg>
  );
}

export function TutoringContactSection() {
  const [imageError, setImageError] = useState(false);
  const [portraitError, setPortraitError] = useState(false);
  const [testimonialTab, setTestimonialTab] = useState<TestimonialTab>('reviews');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>('Tutoring Inquiry: Universal Maths Truth');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = (inquiry: {
    name: string;
    email: string;
    topic: string;
    message: string;
  }) => {
    const subject = encodeURIComponent(`${inquiry.topic} from ${inquiry.name}`);
    const body = encodeURIComponent(
      `Name: ${inquiry.name}\nEmail: ${inquiry.email}\nTopic: ${inquiry.topic}\n\n${inquiry.message}`
    );
    return `mailto:${RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please complete your name, email address, and inquiry details.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setFormError(null);
    setIsSending(true);

    try {
      const response = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          _replyto: trimmedEmail,
          _subject: `Website Inquiry (${topic}) from ${trimmedName}`,
          topic,
          message: trimmedMessage,
          _template: 'table',
          _captcha: 'false',
        }),
      });

      const data = await response.json().catch(() => null);
      const isOk =
        response.ok &&
        (data === null || data.success === 'true' || data.success === true);

      setSubmitted({
        name: trimmedName,
        email: trimmedEmail,
        topic,
        message: trimmedMessage,
        delivery: isOk ? 'sent' : 'fallback',
      });
    } catch {
      setSubmitted({
        name: trimmedName,
        email: trimmedEmail,
        topic,
        message: trimmedMessage,
        delivery: 'fallback',
      });
    } finally {
      setIsSending(false);
    }
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const summaryText = `To: ${RECIPIENT_EMAIL}\nTopic: ${submitted.topic}\nFrom: ${submitted.name} (${submitted.email})\n\n${submitted.message}`;
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleResetForm = () => {
    setSubmitted(null);
    setName('');
    setEmail('');
    setMessage('');
    setCopied(false);
  };

  return (
    <>
      {/* Pages 08–09: Feature 03 — Universal Maths Truth (Text Left, Photo Right) */}
      <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
        <SpreadSheet id="tutoring" className="sd-feat max-w-[1240px] mx-auto overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            {/* LEFT PAGE (Page 08) */}
            <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between border-b lg:border-b-0 border-[#d9d0c2]">
              <div>
                <p className="sd-kick">Feature 03 · Universal Maths Truth · Superprof 4.8 / 5</p>
                <h2 className="mt-3 font-serif font-black text-[clamp(2rem,4.2cqw,3.3rem)] leading-[0.94] tracking-[-0.035em] text-[#1a1714]">
                  Structured mathematics, statistics &amp; coding tuition.
                </h2>
                <p className="mt-4 font-serif italic font-medium text-[clamp(0.98rem,1.4cqw,1.15rem)] leading-[1.35] text-[#4a4038]">
                  In person in Auckland and online across New Zealand &amp; Australia.
                </p>

                <p className="mt-4 text-sm sm:text-[15px] leading-[1.7] text-[#3f3934]">
                  Through Universal Maths Truth, Superprof, Cluey Learning, and Kumon Australia &amp;
                  New Zealand, I mentor learners from primary numeracy through NCEA, Cambridge, IB,
                  and university dissertations — connecting concepts to real-life problems with
                  structured follow-up homework.
                </p>

                <div className="mt-6 divide-y divide-[#d9d0c2] border-y border-[#d9d0c2]">
                  {TUTORING_TRACKS.map((track) => (
                    <div key={track.level} className="py-4">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-serif text-lg font-bold text-[#1a1714]">
                          {track.level}
                        </h3>
                        <span className="sd-folio text-[#2563eb]">{track.curriculum}</span>
                      </div>
                      <p className="mt-1 text-sm leading-[1.6] text-[#3f3934]">{track.subjects}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-3 border-t border-[#d9d0c2] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#contact"
                    onClick={() => setTopic('Tutoring Inquiry: Universal Maths Truth')}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1a1714] text-[#fbf8f2] text-xs font-semibold hover:bg-[#2563eb] transition-colors"
                  >
                    <span>Book Free 30 Min Trial</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={SUPERPROF_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb]"
                  >
                    <span>Superprof</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1a1714] underline decoration-[#2563eb] underline-offset-4 hover:text-[#2563eb]"
                  >
                    <span>@maths_universal_truth</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
                <span className="sd-folio">12 · TUITION</span>
              </div>
            </div>

            {/* RIGHT PAGE (Page 09) */}
            <div className="p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
              <div className="flex-1 flex flex-col justify-center">
                <div className="sd-cover-wipe bg-[#f3ede2] p-2 sm:p-3 border border-[#d9d0c2]">
                  <div className="aspect-[4/4.3] overflow-hidden bg-[#e7e1d6]">
                    {!imageError ? (
                      <img
                        src={ASSETS.tutoringStudio}
                        alt="Open mathematics textbook, drafting compass, and notebook on a pale oak study desk"
                        referrerPolicy="no-referrer"
                        onError={() => setImageError(true)}
                        className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                        <p className="font-serif text-2xl font-bold text-[#1a1714]">
                          Universal Maths Truth
                        </p>
                        <p className="mt-1 text-xs text-[#75695e]">
                          Founded 2023 · Auckland &amp; Online
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <p className="mt-3 font-serif italic text-xs sm:text-sm text-[#75695e]">
                  Fig. 04. Universal Maths Truth: founded 2023, supporting 12+ Superprof students.
                </p>
              </div>

              <div className="mt-6 pt-3 border-t border-[#d9d0c2] flex items-center justify-between gap-4">
                <span className="sd-folio">1h Typical Response</span>
                <span className="sd-folio">13</span>
              </div>
            </div>
          </div>
        </SpreadSheet>
      </div>

      {/* Page 14: Classifieds — Tuition Rates & Availability */}
      <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
        <SpreadSheet id="rates" gutter={false} className="max-w-[1240px] mx-auto">
          <div className="sd-classifieds p-6 sm:p-10 lg:p-12 shadow-[0_30px_60px_-40px_rgba(60,40,20,0.45)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
              <div>
                <p className="sd-kick">Classifieds · Available for Tuition &amp; Supervision</p>
                <h2 className="mt-2 font-serif font-extrabold text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.95] tracking-[-0.03em] text-[#1a1714]">
                  Lesson Rates &amp; Formats
                </h2>
              </div>
              <span className="sd-folio">Page 14 · Auckland &amp; Online</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {TUTORING_RATES.map((rate) => (
                <div
                  key={rate.label}
                  className="sd-classified-cell p-5 sm:p-6 flex flex-col justify-between gap-4 bg-[#fbf8f2]"
                >
                  <div>
                    <p className="sd-folio text-[#2563eb]">{rate.label}</p>
                    <p className="mt-3 font-serif text-3xl font-black text-[#1a1714] tabular-figures">
                      {rate.value}
                    </p>
                  </div>
                  <p className="text-xs leading-relaxed text-[#3f3934]">{rate.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </SpreadSheet>
      </div>

      {/* Page 15: Letters to the Editor — Verified Reviews & Faculty Recommendations */}
      <div className="px-3 sm:px-6 lg:px-10 py-6 lg:py-10">
        <SpreadSheet id="reviews" gutter={false} className="sd-feat max-w-[1240px] mx-auto p-6 sm:p-10 lg:p-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#d9d0c2]">
            <div>
              <p className="sd-kick">Letters to the Editor · 4.8 / 5 Superprof Rating</p>
              <h2 className="mt-2 font-serif font-extrabold text-[clamp(2rem,4.5vw,3.4rem)] leading-[0.95] tracking-[-0.03em] text-[#1a1714]">
                Student Reviews &amp; Faculty Notes
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Reviews and recommendations"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-[#e7e1d6] self-start sm:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={testimonialTab === 'reviews'}
                onClick={() => setTestimonialTab('reviews')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  testimonialTab === 'reviews'
                    ? 'bg-[#1a1714] text-[#fbf8f2]'
                    : 'text-[#3f3934] hover:text-[#1a1714]'
                }`}
              >
                Parent Reviews
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={testimonialTab === 'recommendations'}
                onClick={() => setTestimonialTab('recommendations')}
                className={`px-4 py-1.5 text-xs font-semibold rounded-full transition-colors cursor-pointer ${
                  testimonialTab === 'recommendations'
                    ? 'bg-[#1a1714] text-[#fbf8f2]'
                    : 'text-[#3f3934] hover:text-[#1a1714]'
                }`}
              >
                Faculty Recommendations
              </button>
            </div>
          </div>

          {testimonialTab === 'reviews' ? (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
              {STUDENT_REVIEWS.map((review) => (
                <figure
                  key={review.id}
                  className="sd-masthead-card flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-baseline justify-between gap-4">
                      <figcaption>
                        <p className="text-sm font-bold text-[#1a1714]">{review.author}</p>
                        <p className="text-xs text-[#75695e]">{review.context}</p>
                      </figcaption>
                      <span className="font-mono text-xs font-semibold text-[#2563eb] tabular-figures shrink-0">
                        {review.rating}
                      </span>
                    </div>
                    <blockquote className="font-serif italic font-medium text-[clamp(1.15rem,2cqw,1.45rem)] leading-[1.38] text-[#1a1714]">
                      “{review.quote}”
                    </blockquote>
                  </div>

                  {review.reply && (
                    <div className="pt-3 border-t border-[#d9d0c2] text-xs leading-relaxed text-[#3f3934]">
                      <span className="font-bold text-[#1a1714]">Dr. Pooja’s reply: </span>
                      {review.reply}
                    </div>
                  )}
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
              {PEER_RECOMMENDATIONS.map((rec) => (
                <figure
                  key={rec.id}
                  className="sd-masthead-card flex flex-col justify-between gap-4"
                >
                  <blockquote className="font-serif italic font-medium text-lg leading-[1.42] text-[#1a1714]">
                    “{rec.quote}”
                  </blockquote>
                  <figcaption className="pt-3 border-t border-[#d9d0c2]">
                    <p className="text-sm font-bold text-[#1a1714]">{rec.author}</p>
                    <p className="text-xs text-[#75695e] mt-0.5">{rec.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          <div className="mt-10 pt-5 border-t border-[#d9d0c2] flex flex-wrap items-center justify-between gap-4 text-xs text-[#75695e]">
            <span className="sd-folio">
              Affiliations · Media Design School · Universal Maths Truth · Superprof · Cluey Learning · Kumon ANZ
            </span>
            <span className="sd-folio">Page 15</span>
          </div>
        </SpreadSheet>
      </div>

      {/* Page 16: Dark Back Cover (#1a1714) + Live Email Notification Form */}
      <div className="px-3 sm:px-6 lg:px-10 pt-6 pb-8 lg:pt-10 lg:pb-12">
        <SpreadSheet
          id="connect"
          gutter={false}
          className="max-w-[1240px] mx-auto bg-[#1a1714] text-[#fbf8f2] shadow-[0_40px_80px_-40px_rgba(26,23,20,0.75)] p-6 sm:p-10 lg:p-14"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Spread Back Cover Editorial */}
            <div className="lg:col-span-6 space-y-6">
              <div className="flex items-center gap-5">
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden border-2 border-[#fbf8f2]/20 bg-[#2a2520] shrink-0">
                  {!portraitError ? (
                    <img
                      src={ASSETS.portrait}
                      alt="Dr. Pooja Dhiman portrait"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-serif text-2xl font-bold">
                      PD
                    </div>
                  )}
                </div>
                <div>
                  <p className="sd-kick text-[#60a5fa]">Back Cover · Page 16</p>
                  <p className="mt-1 text-xs text-[#fbf8f2]/65">
                    Media Design School · Universal Maths Truth
                  </p>
                </div>
              </div>

              <h2 className="font-serif font-black text-[clamp(2.4rem,5.5cqw,4.6rem)] leading-[0.92] tracking-[-0.04em] text-[#fbf8f2]">
                Next issue: your inquiry.
              </h2>

              <p className="text-sm sm:text-[15px] leading-relaxed text-[#fbf8f2]/80 max-w-md">
                For private mathematics, statistics, or coding tuition, academic collaborations, or
                dissertation supervision, write directly or submit the inquiry form — notifications go
                straight to:
              </p>

              <div>
                <a
                  href={`mailto:${RECIPIENT_EMAIL}`}
                  className="inline-flex items-center gap-2.5 font-serif text-xl sm:text-2xl font-bold text-[#fbf8f2] underline decoration-[#2563eb] decoration-2 underline-offset-[6px] hover:text-[#93c5fd] transition-colors break-all"
                >
                  <Mail className="w-5 h-5 text-[#60a5fa] shrink-0" aria-hidden="true" />
                  <span>{RECIPIENT_EMAIL}</span>
                </a>
              </div>

              {/* Social & Verified Profiles */}
              <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SOCIAL_CHANNELS.map((channel) => (
                  <a
                    key={channel.id}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 p-3.5 border border-white/15 hover:border-[#60a5fa] transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="text-[#60a5fa] shrink-0">
                        <ChannelIcon id={channel.id} />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#fbf8f2] truncate">
                          {channel.platform}
                        </p>
                        <p className="text-[11px] text-[#fbf8f2]/60 truncate">{channel.handle}</p>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 text-[#fbf8f2]/50 group-hover:text-[#60a5fa] shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-white/15 flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#fbf8f2]/70">
                {PROFILE_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#fbf8f2] transition-colors"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Column: Live Inquiry Form -> poojadhiman2593@gmail.com */}
            <div id="contact" className="lg:col-span-6">
              <div className="bg-[#fbf8f2] text-[#1a1714] p-6 sm:p-8 shadow-2xl">
                <div className="pb-4 border-b border-[#d9d0c2] flex items-center justify-between gap-4">
                  <p className="sd-kick">Direct Correspondence</p>
                  <span className="sd-folio">~1h Typical Reply</span>
                </div>

                {!submitted ? (
                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="inquiry-name"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#3f3934] mb-1.5"
                        >
                          Your Name
                        </label>
                        <input
                          id="inquiry-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Full name"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d9d0c2] text-[#1a1714] placeholder:text-[#75695e]/60 focus:border-[#2563eb] focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="inquiry-email"
                          className="block text-xs font-semibold uppercase tracking-wider text-[#3f3934] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="inquiry-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d9d0c2] text-[#1a1714] placeholder:text-[#75695e]/60 focus:border-[#2563eb] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-topic"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3f3934] mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="inquiry-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d9d0c2] text-[#1a1714] focus:border-[#2563eb] focus:outline-none"
                      >
                        <option value="Tutoring Inquiry: Universal Maths Truth">
                          Tutoring Inquiry (Universal Maths Truth / Superprof)
                        </option>
                        <option value="Academic Collaboration">
                          Academic or Research Collaboration
                        </option>
                        <option value="Guest Lecture or Mentorship">
                          Guest Lecture or Dissertation Mentorship
                        </option>
                        <option value="General Message">General Correspondence</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="inquiry-message"
                        className="block text-xs font-semibold uppercase tracking-wider text-[#3f3934] mb-1.5"
                      >
                        Inquiry Details
                      </label>
                      <textarea
                        id="inquiry-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share year level, curriculum (NCEA, Cambridge, IB, University), or collaboration details..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-[#d9d0c2] text-[#1a1714] placeholder:text-[#75695e]/60 focus:border-[#2563eb] focus:outline-none resize-y"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-semibold text-red-700">
                        {formError}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={isSending}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1714] hover:bg-[#2563eb] disabled:opacity-60 text-[#fbf8f2] text-sm font-semibold transition-colors cursor-pointer"
                      >
                        <span>{isSending ? 'Sending Inquiry…' : 'Send Inquiry'}</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                      <span className="text-[11px] text-[#75695e]">
                        Notifies {RECIPIENT_EMAIL}
                      </span>
                    </div>
                  </form>
                ) : (
                  <div className="mt-5 space-y-4">
                    <div className="p-4 bg-[#f3ede2] border border-[#d9d0c2]">
                      <p className="font-serif text-xl font-bold text-[#1a1714]">
                        {submitted.delivery === 'sent'
                          ? 'Inquiry sent to Dr. Pooja Dhiman.'
                          : 'Inquiry prepared for email delivery.'}
                      </p>
                      <p className="mt-1 text-xs text-[#3f3934]">
                        {submitted.delivery === 'sent'
                          ? `An email notification has been dispatched to ${RECIPIENT_EMAIL}.`
                          : `Click below to open your email client addressed to ${RECIPIENT_EMAIL}, or copy the summary.`}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref(submitted)}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1a1714] hover:bg-[#2563eb] text-[#fbf8f2] text-xs font-semibold transition-colors"
                      >
                        <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Open Email Client</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#1a1714]/25 text-xs font-semibold text-[#1a1714] hover:border-[#2563eb] cursor-pointer"
                      >
                        {copied ? (
                          <Check className="w-3.5 h-3.5 text-[#2563eb]" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{copied ? 'Copied' : 'Copy Summary'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="text-xs font-semibold text-[#75695e] hover:text-[#1a1714] underline underline-offset-4 cursor-pointer"
                      >
                        Send another
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SpreadSheet>

        {/* Spread Editorial Footer */}
        <footer className="max-w-[1240px] mx-auto pt-8 pb-4 text-center">
          <p className="sd-folio">
            © {new Date().getFullYear()} Dr. Pooja Dhiman · Auckland, New Zealand · Laid out on a
            12-column editorial grid
          </p>
        </footer>
      </div>
    </>
  );
}
