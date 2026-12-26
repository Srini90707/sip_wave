import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm, useWatch } from 'react-hook-form';
import * as z from 'zod/mini';
import { zodResolver } from '@hookform/resolvers/zod';
import { m, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
  Send,
  Building2,
  Package,
  Users,
  HelpCircle,
  ChevronDown,
  Check,
  LocateFixed,
  Loader2,
} from 'lucide-react';
import { SEO } from '@/components/shared/SEO';
import { PageTransition } from '@/components/animations/PageTransition';
import { SectionHeading } from '@/components/shared/SectionHeading';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { CONTACT } from '@/constants/contact';
import { PRODUCTS } from '@/data/products';
import { FAQS } from '@/data/faqs';
import { fetchWithTimeout } from '@/lib/fetchWithTimeout';
import { submitContactEnquiry } from '@/services/contactService';

const contactSchema = z.object({
  name: z.string().check(z.trim(), z.minLength(2, 'Please enter at least 2 characters')),
  phone: z
    .string()
    .check(z.trim(), z.regex(/^\d{10}$/, 'Please enter a valid 10-digit mobile number')),
  location: z.string().check(z.trim(), z.minLength(2, 'Please enter your location')),
  enquiryType: z.enum(['general', 'bulk', 'dealer', 'product']),
  product: z.optional(z.string()),
  message: z.optional(z.string().check(z.trim())),
});

type ContactValues = z.infer<typeof contactSchema>;

const CONTACT_PRODUCTS = PRODUCTS.filter((p) => ['sw-250', 'sw-500', 'sw-1000'].includes(p.id));

const ENQUIRY_TYPES: {
  id: ContactValues['enquiryType'];
  label: string;
  icon: typeof HelpCircle;
}[] = [
  { id: 'general', label: 'General', icon: HelpCircle },
  { id: 'bulk', label: 'Bulk Order', icon: Building2 },
  { id: 'dealer', label: 'Dealer', icon: Users },
  { id: 'product', label: 'Product', icon: Package },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [productOpen, setProductOpen] = useState(false);
  const [locating, setLocating] = useState(false);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQS[0]?.id ?? null);
  const productDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!productOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (productDropdownRef.current && !productDropdownRef.current.contains(e.target as Node)) {
        setProductOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setProductOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [productOpen]);

  const paramType = searchParams.get('type');
  const paramProduct = searchParams.get('product') || '';

  const initialType: ContactValues['enquiryType'] =
    paramType === 'bulk' || paramType === 'dealer' || paramType === 'product'
      ? paramType
      : paramProduct
        ? 'product'
        : 'general';

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      enquiryType: initialType,
      product: paramProduct,
    },
  });

  const selectedType = useWatch({ control, name: 'enquiryType' });
  const selectedProduct = useWatch({ control, name: 'product' }) || '';
  const selectedSlugs = selectedProduct
    ? selectedProduct
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const selectedNames = PRODUCTS.filter((p) => selectedSlugs.includes(p.slug)).map((p) => p.name);

  const toggleProduct = (slug: string) => {
    const next = selectedSlugs.includes(slug)
      ? selectedSlugs.filter((s) => s !== slug)
      : [...selectedSlugs, slug];
    setValue('product', next.join(', '));
  };

  useEffect(() => {
    if (paramType === 'bulk' || paramType === 'dealer' || paramType === 'product') {
      setValue('enquiryType', paramType);
    } else if (paramProduct) {
      setValue('enquiryType', 'product');
    }
    if (paramProduct) {
      setValue('product', paramProduct);
    }
  }, [paramType, paramProduct, setValue]);

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      setStatus({ type: 'error', text: 'Geolocation is not supported by your browser.' });
      return;
    }

    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        try {
          const res = await fetchWithTimeout(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`,
            8000,
            { headers: { Accept: 'application/json' } }
          );
          if (!res.ok) throw new Error(`Reverse geocoding failed: ${res.status}`);
          const data = await res.json();
          const addr = data?.address;
          const exactAddress =
            data?.display_name ||
            [
              addr?.house_number,
              addr?.road,
              addr?.suburb || addr?.neighbourhood,
              addr?.city || addr?.town || addr?.state_district,
              addr?.state,
              addr?.postcode,
            ]
              .filter(Boolean)
              .join(', ');

          setValue('location', exactAddress || `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`, {
            shouldValidate: true,
          });
        } catch {
          setValue('location', `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`, {
            shouldValidate: true,
          });
        } finally {
          setLocating(false);
        }
      },
      () => {
        setLocating(false);
        setStatus({
          type: 'error',
          text: 'Unable to access your location. Please allow location permission or type it manually.',
        });
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const onSubmit = async (data: ContactValues) => {
    setStatus(null);

    const res = await submitContactEnquiry({
      ...data,
      // The enquiry sheet's backend reads the location from the `email` column as well;
      // kept for compatibility with the existing Google Apps Script.
      email: data.location,
    });

    if (!res.ok) {
      // Keep what the user typed so they can retry without re-entering it.
      setStatus({ type: 'error', text: res.message });
      return;
    }

    setStatus({ type: 'success', text: res.message });
    reset({
      name: '',
      phone: '',
      location: '',
      enquiryType: 'general',
      product: '',
      message: '',
    });
  };

  return (
    <PageTransition>
      <SEO
        title="Contact Us"
        description="Get in touch with SIP WAVE for product enquiries, bulk orders, and dealership opportunities."
        path="/contact"
      />
      <section className="py-6 sm:py-8 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto space-y-6">
        <SectionHeading
          as="h1"
          title="Contact SIP WAVE"
          subtitle="Reach out for product enquiries, corporate bulk supply, or dealership partnerships."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Contact Details + Map */}
          <div className="lg:col-span-5 space-y-5">
            <div className="glass rounded-3xl p-6 space-y-4">
              <h2 className="font-heading text-lg font-bold text-[#03045E]">Direct Contact</h2>

              <div className="space-y-3 text-sm text-slate-700">
                <a
                  href={CONTACT.phoneHref}
                  className="flex min-h-[40px] items-center gap-3 hover:text-[#0077B6] transition-colors font-medium"
                >
                  <Phone className="h-4 w-4 text-[#00B4D8] shrink-0" />
                  <span>{CONTACT.phoneDisplay}</span>
                </a>

                <a
                  href={CONTACT.emailHref}
                  className="flex min-h-[40px] items-center gap-3 hover:text-[#0077B6] transition-colors font-medium"
                >
                  <Mail className="h-4 w-4 text-[#00B4D8] shrink-0" />
                  <span>{CONTACT.email}</span>
                </a>

                <a
                  href={CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[40px] items-center gap-3 text-emerald-700 hover:text-emerald-800 transition-colors font-semibold"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>Chat on WhatsApp</span>
                </a>

                <p className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#00B4D8] shrink-0 mt-0.5" />
                  <span>{CONTACT.address}</span>
                </p>

                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[#00B4D8] shrink-0" />
                  <span>{CONTACT.hours}</span>
                </p>
              </div>
            </div>

            <div className="relative w-full h-56 sm:h-64 rounded-3xl overflow-hidden border border-[#00B4D8]/20 shadow-lg bg-white">
              <iframe
                title="SIP WAVE Madhapur Hyderabad Location"
                src={CONTACT.mapEmbedUrl}
                style={{ width: '100%', height: '100%', border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Interactive Compact Enquiry Form */}
          <form
            noValidate
            aria-busy={isSubmitting}
            onSubmit={handleSubmit(onSubmit)}
            className="lg:col-span-7 glass rounded-3xl p-6 space-y-4"
          >
            <h2 className="font-heading text-lg font-bold text-[#03045E]">Send an Enquiry</h2>

            <AnimatePresence>
              {status && (
                <m.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  role="alert"
                  className={`flex items-start gap-3 rounded-2xl p-3.5 text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-red-50 text-red-800 border border-red-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                  )}
                  <span>{status.text}</span>
                </m.div>
              )}
            </AnimatePresence>

            {/* Interactive Enquiry Type Pills */}
            <div className="space-y-1.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
                Enquiry Type
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {ENQUIRY_TYPES.map((t) => {
                  const active = selectedType === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setValue('enquiryType', t.id)}
                      aria-pressed={active}
                      className={`flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
                        active
                          ? 'bg-aqua-gradient text-white shadow-md shadow-[#0077B6]/25 scale-[1.02]'
                          : 'bg-white/70 text-[#03045E] border border-[#0077B6]/15 hover:border-[#00B4D8]'
                      }`}
                    >
                      <t.icon className="h-3.5 w-3.5" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <Input
                label="Full Name"
                placeholder="Your name"
                autoComplete="name"
                {...register('name')}
                error={errors.name?.message}
              />
              <Input
                label="Phone Number"
                type="tel"
                autoComplete="tel-national"
                inputMode="numeric"
                maxLength={10}
                placeholder="9876543210"
                {...register('phone')}
                error={errors.phone?.message}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="space-y-1.5">
                <label htmlFor="location" className="block text-sm font-medium text-[#03045E]">
                  Location
                </label>
                <div className="relative">
                  <input
                    id="location"
                    placeholder="e.g. Madhapur, Hyderabad"
                    autoComplete="street-address"
                    aria-invalid={errors.location ? true : undefined}
                    {...register('location')}
                    className={`w-full rounded-xl border bg-white/80 pl-4 pr-11 py-3 text-sm text-[#03045E] placeholder:text-slate-400 focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30 transition ${
                      errors.location ? 'border-red-500' : 'border-[#0077B6]/20'
                    }`}
                  />
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    disabled={locating}
                    title="Use current location"
                    aria-label="Use current location"
                    className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-[#0077B6] hover:bg-[#00B4D8]/15 transition disabled:opacity-50"
                  >
                    {locating ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <LocateFixed className="h-4 w-4" />
                    )}
                  </button>
                </div>
                {errors.location && (
                  <p className="text-xs text-red-500">{errors.location.message}</p>
                )}
              </div>

              <div ref={productDropdownRef} className="space-y-1.5 relative">
                <span id="product-label" className="block text-sm font-medium text-[#03045E]">
                  Product
                </span>
                <button
                  type="button"
                  onClick={() => setProductOpen((o) => !o)}
                  aria-expanded={productOpen}
                  aria-controls="product-options"
                  id="product-button"
                  aria-labelledby="product-label product-button"
                  className="flex w-full items-center justify-between rounded-xl border border-[#0077B6]/20 bg-white/80 px-4 py-3 text-sm text-[#03045E] hover:border-[#00B4D8] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30 transition"
                >
                  <span
                    className={`truncate pr-2 ${selectedNames.length > 0 ? 'font-medium' : 'text-slate-400'}`}
                  >
                    {selectedNames.length > 0
                      ? selectedNames.length === 1
                        ? selectedNames[0]
                        : `${selectedNames.length} products selected`
                      : 'Select products'}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0077B6] transition-transform duration-200 ${
                      productOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {productOpen && (
                    <m.ul
                      id="product-options"
                      data-lenis-prevent
                      aria-labelledby="product-label"
                      initial={{ opacity: 0, y: -6, scale: 0.98 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.16 }}
                      className="absolute left-0 right-0 z-30 mt-1.5 max-h-56 overflow-y-auto rounded-2xl bg-white/95 backdrop-blur-xl border border-[#00B4D8]/25 shadow-xl shadow-[#0077B6]/15 p-1.5 space-y-0.5"
                    >
                      {CONTACT_PRODUCTS.map((p) => {
                        const isSelected = selectedSlugs.includes(p.slug);
                        return (
                          <li key={p.id}>
                            <button
                              type="button"
                              onClick={() => toggleProduct(p.slug)}
                              aria-pressed={isSelected}
                              className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-sm transition ${
                                isSelected
                                  ? 'bg-[#00B4D8]/15 text-[#0077B6] font-semibold'
                                  : 'text-[#03045E] hover:bg-[#00B4D8]/10'
                              }`}
                            >
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                                  isSelected
                                    ? 'bg-aqua-gradient border-transparent text-white'
                                    : 'border-[#0077B6]/30 bg-white'
                                }`}
                              >
                                {isSelected && <Check className="h-3 w-3" />}
                              </span>
                              <span className="truncate">{p.name}</span>
                            </button>
                          </li>
                        );
                      })}
                    </m.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="block text-sm font-medium text-[#03045E]">
                Message (Optional)
              </label>
              <textarea
                id="message"
                rows={3}
                placeholder="Tell us about your requirement, quantity, or location..."
                {...register('message')}
                className="w-full rounded-xl border border-[#0077B6]/20 bg-white/80 px-4 py-2.5 text-sm text-[#03045E] focus:border-[#00B4D8] focus:outline-none focus:ring-2 focus:ring-[#00B4D8]/30 transition"
              />
              {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
            </div>

            <Button type="submit" size="md" className="w-full" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{isSubmitting ? 'Sending…' : 'Submit Enquiry'}</span>
            </Button>
          </form>
        </div>

        {/* Frequently Asked Questions */}
        <div className="pt-8 space-y-6">
          <div className="text-center space-y-2">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#03045E]">
              Frequently Asked Questions
            </h2>
            <p className="text-sm text-slate-600">
              Quick answers about SIP WAVE purity, delivery, and packaging.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="glass rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-3 p-5 text-left"
                  >
                    <div>
                      <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#00B4D8]">
                        {item.category}
                      </span>
                      <h3 className="mt-0.5 font-heading text-sm sm:text-base font-bold text-[#03045E]">
                        {item.question}
                      </h3>
                    </div>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0077B6] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-xs sm:text-sm leading-relaxed text-slate-600 border-t border-[#0077B6]/10 pt-3">
                          {item.answer}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
