import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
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
import { MagazineSpread } from './MagazineChrome';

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
      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  if (id === 'instagram') {
    return (
      <svg
        className="w-5 h-5 stroke-current fill-none"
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
        className="w-5 h-5 stroke-current fill-none"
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
      className="w-5 h-5 stroke-current fill-none"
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
      {/* Folio 06: Universal Maths Truth & Tuition */}
      <MagazineSpread
        id="tutoring"
        folioNumber="06"
        folioLabel="Universal Maths Truth · Tuition & Reviews"
        tone="paper"
        zIndexClass="z-30"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-5 flex flex-col">
              <div className="flex-1 p-2 rounded-lg bg-white border border-[#E3DDD3] flex flex-col">
                <div className="flex-1 min-h-[280px] rounded overflow-hidden bg-[#F3EFE7]">
                  {!imageError ? (
                    <img
                      src={ASSETS.tutoringStudio}
                      alt="Open mathematics textbook, drafting compass, and notebook on a pale oak study desk"
                      referrerPolicy="no-referrer"
                      onError={() => setImageError(true)}
                      className="w-full h-full object-cover object-center"
                    />
                  ) : (
                    <div className="w-full h-full min-h-[280px] flex flex-col items-center justify-center p-8 text-center">
                      <p className="font-serif text-xl text-[#0B1324]">Universal Maths Truth</p>
                      <p className="mt-1 text-xs text-[#5C6470]">
                        Founded 2023 · Auckland &amp; Online
                      </p>
                    </div>
                  )}
                </div>
              </div>
              <p className="mt-3 font-serif italic text-xs text-[#5C6470]">
                Fig. 04. Universal Maths Truth: in person in Auckland and online across NZ &amp;
                Australia.
              </p>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#9A7532]">
                  Private Tuition · Superprof 4.8 / 5 (5 Verified Reviews)
                </p>
                <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-[#0B1324]">
                  Structured mathematics, statistics &amp; coding tuition.
                </h2>
                <p className="mt-4 text-[15px] leading-[1.8] text-[#475569] max-w-[65ch]">
                  Through Universal Maths Truth, Superprof, Cluey Learning, and Kumon Australia &amp;
                  New Zealand, I mentor learners from primary numeracy through NCEA, Cambridge, IB,
                  and university dissertations. Lessons apply mathematics to real life situations,
                  teach multiple methods for each concept, and include structured follow up homework.
                </p>
              </div>

              <div className="mt-8 divide-y divide-[#E3DDD3] border-t border-b border-[#E3DDD3]">
                {TUTORING_TRACKS.map((track) => (
                  <div
                    key={track.level}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6"
                  >
                    <div className="sm:col-span-4">
                      <h3 className="text-sm font-semibold text-[#0B1324]">{track.level}</h3>
                      <p className="text-xs text-[#5C6470] mt-0.5">{track.curriculum}</p>
                    </div>
                    <p className="sm:col-span-8 text-sm leading-relaxed text-[#334155]">
                      {track.subjects}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="#contact"
                  onClick={() => setTopic('Tutoring Inquiry: Universal Maths Truth')}
                  className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1324] hover:bg-[#162B5A] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  Book Free 30 Min Trial
                </a>
                <a
                  href={SUPERPROF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#162B5A] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>Superprof Profile</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1324] hover:text-[#9A7532] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <span>@maths_universal_truth</span>
                  <ArrowUpRight className="w-4 h-4 text-[#5C6470]" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Tuition Rates & Format Strip */}
          <div className="mt-14 pt-10 border-t border-[#DDD5C7]">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
              <h3 className="text-sm font-semibold text-[#0B1324]">
                Lesson Rates &amp; Availability
              </h3>
              <p className="text-xs text-[#5C6470]">
                In person in Auckland or online · 12+ Superprof students · 1h typical response
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">
              {TUTORING_RATES.map((rate) => (
                <div
                  key={rate.label}
                  className="p-5 rounded-lg bg-white border border-[#E3DDD3] space-y-1.5"
                >
                  <p className="text-xs font-medium text-[#5C6470]">{rate.label}</p>
                  <p className="font-serif text-3xl font-semibold text-[#0B1324] tabular-figures">
                    {rate.value}
                  </p>
                  <p className="text-xs leading-relaxed text-[#475569]">{rate.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Verified Reviews & Academic Recommendations */}
          <div className="mt-14 pt-10 border-t border-[#DDD5C7]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <h3 className="font-serif text-3xl font-semibold text-[#0B1324]">
                  Student Reviews &amp; Faculty Recommendations
                </h3>
                <p className="mt-1 text-xs text-[#5C6470]">
                  4.8 / 5 average across 5 Superprof reviews · 3 academic &amp; peer recommendations
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Reviews and recommendations"
                className="inline-flex items-center gap-1 p-1 bg-[#EFEAE0] rounded-md self-start sm:self-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={testimonialTab === 'reviews'}
                  onClick={() => setTestimonialTab('reviews')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    testimonialTab === 'reviews'
                      ? 'bg-[#0B1324] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0B1324]'
                  }`}
                >
                  Parent Reviews
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={testimonialTab === 'recommendations'}
                  onClick={() => setTestimonialTab('recommendations')}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    testimonialTab === 'recommendations'
                      ? 'bg-[#0B1324] text-white shadow-xs'
                      : 'text-[#475569] hover:text-[#0B1324]'
                  }`}
                >
                  Colleague Recommendations
                </button>
              </div>
            </div>

            {testimonialTab === 'reviews' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {STUDENT_REVIEWS.map((review) => (
                  <figure
                    key={review.id}
                    className="p-6 rounded-lg bg-white border border-[#E3DDD3] flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-4">
                        <figcaption>
                          <p className="text-sm font-semibold text-[#0B1324]">{review.author}</p>
                          <p className="text-xs text-[#5C6470] mt-0.5">{review.context}</p>
                        </figcaption>
                        <span className="font-mono text-xs font-semibold text-[#9A7532] tabular-figures whitespace-nowrap shrink-0">
                          {review.rating}
                        </span>
                      </div>
                      <blockquote className="font-serif italic text-lg leading-[1.6] text-[#1E293B]">
                        “{review.quote}”
                      </blockquote>
                    </div>

                    {review.reply && (
                      <div className="pt-4 border-t border-[#E3DDD3] text-xs leading-relaxed text-[#475569]">
                        <span className="font-semibold text-[#0B1324]">Dr. Pooja’s response: </span>
                        {review.reply}
                      </div>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {PEER_RECOMMENDATIONS.map((rec) => (
                  <figure
                    key={rec.id}
                    className="p-6 rounded-lg bg-white border border-[#E3DDD3] flex flex-col justify-between gap-4"
                  >
                    <blockquote className="font-serif italic text-lg leading-[1.6] text-[#1E293B]">
                      “{rec.quote}”
                    </blockquote>
                    <figcaption className="pt-4 border-t border-[#E3DDD3]">
                      <p className="text-sm font-semibold text-[#0B1324]">{rec.author}</p>
                      <p className="text-xs text-[#5C6470] mt-0.5">{rec.role}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            )}
          </div>
        </div>
      </MagazineSpread>

      {/* Folio 07: Connect Showcase & Direct Correspondence */}
      <MagazineSpread
        id="connect"
        folioNumber="07"
        folioLabel="Connect & Direct Correspondence"
        tone="obsidian"
        zIndexClass="z-30"
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          {/* Dedicated Social Showcase */}
          <div className="max-w-2xl pb-10 border-b border-white/15">
            <p className="text-xs font-semibold tracking-wide text-[#DFC48C]">
              Connect &amp; Follow
            </p>
            <h2 className="mt-2 font-serif text-4xl sm:text-[2.75rem] leading-[1.08] font-semibold tracking-tight text-white">
              Connect on LinkedIn, Instagram &amp; Academic Platforms.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-300 tracking-[0.01em]">
              Follow Universal Maths Truth on Instagram for mathematics learning resources, connect
              professionally on LinkedIn, or schedule private lessons directly through Superprof.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SOCIAL_CHANNELS.map((channel) => (
              <a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-6 rounded-lg bg-[#131E36] border border-white/15 hover:border-[#DFC48C]/70 transition-colors duration-150 flex flex-col justify-between gap-6"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[#DFC48C]">
                    <ChannelIcon id={channel.id} />
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#DFC48C] transition-colors duration-150"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {channel.platform}
                    </h3>
                    <p className="text-xs font-medium text-[#DFC48C] mt-0.5">{channel.handle}</p>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-300">{channel.description}</p>
                </div>

                <span className="text-xs font-semibold text-white group-hover:text-[#DFC48C] transition-colors duration-150">
                  {channel.cta}
                </span>
              </a>
            ))}
          </div>

          {/* Correspondence & Live Email Notification Inquiry Form */}
          <div
            id="contact"
            className="mt-16 pt-14 border-t border-white/15 grid grid-cols-1 lg:grid-cols-12 gap-12"
          >
            {/* Left Column: Direct Details */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#DFC48C]">
                  Direct Correspondence
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                  Send an inquiry.
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-300">
                  Every inquiry submitted through this form sends an email notification directly to{' '}
                  <a
                    href={`mailto:${RECIPIENT_EMAIL}`}
                    className="text-[#DFC48C] underline underline-offset-4 hover:text-white transition-colors"
                  >
                    {RECIPIENT_EMAIL}
                  </a>
                  .
                </p>
              </div>

              <div className="space-y-4 pt-4 border-t border-white/15 text-sm">
                <div>
                  <p className="text-xs font-medium text-slate-400">Direct Email</p>
                  <a
                    href={`mailto:${RECIPIENT_EMAIL}`}
                    className="mt-1 inline-flex items-center gap-2 font-medium text-[#DFC48C] hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    <span>{RECIPIENT_EMAIL}</span>
                  </a>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">Faculty Affiliation</p>
                  <p className="mt-1 font-semibold text-white">Media Design School at Strayer</p>
                  <p className="text-slate-300">
                    10 Madden Street, Wynyard Quarter, Central Auckland, New Zealand
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">Tutoring Practice</p>
                  <p className="mt-1 font-semibold text-white">Universal Maths Truth · Superprof</p>
                  <p className="text-slate-300">
                    In person in Auckland &amp; online across New Zealand &amp; Australia
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15">
                <p className="text-xs font-medium text-slate-400 mb-3">All Verified Profiles</p>
                <ul className="space-y-2.5 text-sm">
                  {PROFILE_LINKS.map((link) => (
                    <li key={link.label} className="flex items-center justify-between gap-4">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#DFC48C] transition-colors duration-150"
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                      </a>
                      <span className="text-xs text-slate-400">{link.note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Archival Paper Inquiry Card */}
            <div className="lg:col-span-7">
              <div className="bg-[#FBF9F5] text-[#0B1324] border border-[#E3DDD3] rounded-lg p-6 sm:p-8 shadow-xl">
                {submitted ? (
                  <div className="space-y-5">
                    <div>
                      <p className="text-xs font-semibold text-[#9A7532]">
                        {submitted.delivery === 'sent'
                          ? `Notification Dispatched to ${RECIPIENT_EMAIL}`
                          : 'Ready to Send via Email'}
                      </p>
                      <h4 className="mt-1.5 font-serif text-3xl font-semibold text-[#0B1324]">
                        Thank you, {submitted.name}.
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {submitted.delivery === 'sent'
                          ? `Your inquiry regarding ${submitted.topic} has been dispatched to ${RECIPIENT_EMAIL}. If this is the very first submission from this website, Dr. Pooja will receive a one time confirmation email in her Gmail inbox to activate instant notifications.`
                          : `Your inquiry regarding ${submitted.topic} is ready below. Use the direct email button to open your mail app addressed to ${RECIPIENT_EMAIL}, or copy the summary.`}
                      </p>
                    </div>

                    <div className="p-4 rounded-md bg-white border border-[#E3DDD3] text-sm space-y-2">
                      <p className="text-xs text-[#5C6470]">
                        From: {submitted.name} · {submitted.email}
                      </p>
                      <p className="text-[#0B1324] whitespace-pre-wrap leading-relaxed">
                        {submitted.message}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref(submitted)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#0B1324] hover:bg-[#162B5A] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#0B1324] bg-white border border-[#CBD5E1] hover:border-[#94A3B8] rounded-md transition-colors duration-150 cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-[#9A7532]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" aria-hidden="true" />
                            <span>Copy Summary</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleResetForm}
                        className="px-4 py-2 text-sm font-medium text-[#5C6470] hover:text-[#0B1324] transition-colors duration-150 cursor-pointer"
                      >
                        New Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="pb-4 border-b border-[#E3DDD3]">
                      <h4 className="font-serif text-2xl font-semibold text-[#0B1324]">
                        Inquiry Dispatch
                      </h4>
                      <p className="mt-1 text-xs text-[#5C6470]">
                        Delivers directly to {RECIPIENT_EMAIL}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#0B1324] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your name"
                          required
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1324] bg-white border border-[#D4CEC2] rounded-md focus:border-[#0B1324] transition-colors duration-150"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#0B1324] mb-1.5"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@example.com"
                          required
                          className="w-full px-3.5 py-2.5 text-sm text-[#0B1324] bg-white border border-[#D4CEC2] rounded-md focus:border-[#0B1324] transition-colors duration-150"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-semibold text-[#0B1324] mb-1.5"
                      >
                        Subject
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1324] bg-white border border-[#D4CEC2] rounded-md focus:border-[#0B1324] transition-colors duration-150"
                      >
                        <option value="Tutoring Inquiry: Universal Maths Truth">
                          Tutoring Inquiry: Universal Maths Truth
                        </option>
                        <option value="Academic Collaboration">Academic Collaboration</option>
                        <option value="Guest Lecture or Mentorship">
                          Guest Lecture or Mentorship
                        </option>
                        <option value="General Message">General Message</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#0B1324] mb-1.5"
                      >
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share details regarding your course level, subject area, or academic inquiry."
                        required
                        className="w-full px-3.5 py-2.5 text-sm text-[#0B1324] bg-white border border-[#D4CEC2] rounded-md focus:border-[#0B1324] transition-colors duration-150 resize-y"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs font-medium text-[#B91C1C]">
                        {formError}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-[#5C6470]">
                        Auckland, New Zealand · Typical reply within 1 hour
                      </p>
                      <button
                        type="submit"
                        disabled={isSending}
                        className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B1324] hover:bg-[#162B5A] disabled:opacity-60 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isSending ? 'Sending Inquiry...' : 'Send Inquiry'}
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Editorial Colophon Footer */}
          <footer className="mt-16 pt-8 border-t border-white/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              <p className="font-serif text-base font-semibold text-white">Dr. Pooja Dhiman</p>
              <p className="mt-0.5">
                Lecturer in Software Engineering · Founder, Universal Maths Truth · Auckland, New
                Zealand
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="https://www.linkedin.com/in/dr-pooja-dhiman-a3360b142/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#DFC48C] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href="https://www.instagram.com/maths_universal_truth/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#DFC48C] transition-colors"
              >
                Instagram
              </a>
              <a
                href={`mailto:${RECIPIENT_EMAIL}`}
                className="hover:text-[#DFC48C] transition-colors"
              >
                Email
              </a>
              <span aria-hidden="true">·</span>
              <span>© 2026 Dr. Pooja Dhiman</span>
            </div>
          </footer>
        </div>
      </MagazineSpread>
    </>
  );
}
