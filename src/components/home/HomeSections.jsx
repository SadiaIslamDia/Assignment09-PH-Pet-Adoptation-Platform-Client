import { useState } from 'react';
import {
  ChevronDown,
  HeartHandshake,
  Home as HomeIcon,
  ShieldCheck,
  Sparkles,
  Stethoscope,
} from 'lucide-react';

const whyAdoptItems = [
  {
    icon: HeartHandshake,
    title: 'Give a Second Chance',
    description:
      'Every adoption opens space for another rescued animal to receive shelter, food, and medical attention.',
  },
  {
    icon: Stethoscope,
    title: 'Health & Vaccine Records',
    description:
      'Listings include clear health and vaccination status so you know how to prepare before bringing your pet home.',
  },
  {
    icon: ShieldCheck,
    title: 'Transparent Process',
    description:
      'Connect directly with current caregivers, schedule a pickup date, and track request approvals in real time.',
  },
];

const successStories = [
  {
    pet: 'Milo (Beagle Mix)',
    family: 'The Rahman Family, Seattle',
    story:
      'Sample story: Milo arrived shy after two months in foster care. Within three weeks of quiet evening walks, he settled right into his new backyard.',
  },
  {
    pet: 'Luna (Domestic Shorthair)',
    family: 'Elena & Sam, Austin',
    story:
      'Sample story: Adopted as a two-year-old indoor cat, Luna now spends her afternoons napping beside a sunny window and greeting guests at the door.',
  },
  {
    pet: 'Pip (Cockatiel)',
    family: 'Tariq, Chicago',
    story:
      'Sample story: Pip learned his new morning whistle in less than a month and keeps his adopter company during remote work hours.',
  },
];

const careTips = [
  {
    title: 'Prepare a Quiet Corner',
    detail:
      'Set up bedding, water, and a litter box or crate in a calm room for the first 48 hours.',
  },
  {
    title: 'Keep Vet Records Handy',
    detail:
      'Schedule a baseline wellness check within two weeks and bring the vaccination history from the listing.',
  },
  {
    title: 'Transition Food Gradually',
    detail:
      'Mix any new diet slowly over 5 to 7 days to avoid stomach upset during the move.',
  },
  {
    title: 'Daily Mental Enrichment',
    detail:
      'Short training sessions, puzzle feeders, and regular play help new pets build confidence.',
  },
];

const steps = [
  {
    step: '01',
    title: 'Browse Available Pets',
    detail: 'Search by name, filter by species, and compare age, health status, and adoption fees.',
  },
  {
    step: '02',
    title: 'Submit a Request',
    detail: 'Choose a pickup date and share a short note about your home on the pet details page.',
  },
  {
    step: '03',
    title: 'Caregiver Review',
    detail: 'The pet owner reviews pending requests and approves the best match.',
  },
  {
    step: '04',
    title: 'Welcome Home',
    detail: 'Meet on your scheduled pickup date and bring your new companion home.',
  },
];

const faqs = [
  {
    q: 'Can I submit requests for multiple pets?',
    a: 'Yes. You can submit one pending request per pet, and track all of them from your My Requests dashboard.',
  },
  {
    q: 'What happens if another request is approved for the pet I wanted?',
    a: 'Once an owner approves one request, the pet is marked as Adopted and other pending requests are automatically closed.',
  },
  {
    q: 'Can I cancel my adoption request?',
    a: 'Yes. Open My Requests in your dashboard and click Cancel on any request you submitted.',
  },
  {
    q: 'Why can I not request my own pet listing?',
    a: 'HappyTails prevents owners from submitting adoption requests on their own listings to keep adoption tracking accurate.',
  },
];

export function WhyAdoptSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          Why Adopt Through HappyTails
        </h2>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          Thoughtful matching built for both adopters and caregivers
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {whyAdoptItems.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-teal-50 text-teal-600 dark:bg-teal-950/60 dark:text-teal-400">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold text-stone-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function SuccessStoriesSection() {
  return (
    <section className="bg-stone-100/80 py-14 dark:bg-stone-900/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
            Success Stories
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Fictional sample stories illustrating life after adoption
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {successStories.map((item) => (
            <article
              key={item.pet}
              className="flex flex-col rounded-2xl border border-stone-200 bg-white p-6 dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Sparkles className="h-4 w-4" />
                {item.pet}
              </div>
              <p className="flex-1 text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                &ldquo;{item.story}&rdquo;
              </p>
              <p className="mt-4 text-xs font-semibold text-stone-500 dark:text-stone-400">
                — {item.family}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PetCareTipsSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          Pet Care Tips
        </h2>
        <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
          Practical habits for a smooth first month together
        </p>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {careTips.map((tip) => (
          <div
            key={tip.title}
            className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900"
          >
            <h3 className="font-semibold text-stone-900 dark:text-white">{tip.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              {tip.detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HowAdoptionWorksSection() {
  return (
    <section className="bg-teal-700 py-14 text-white dark:bg-teal-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">How Adoption Works</h2>
          <p className="mt-2 text-sm text-teal-100">
            Four simple steps from browsing to bringing your pet home
          </p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-teal-500/40 bg-teal-800/40 p-5"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-amber-400 text-xs font-bold text-stone-950">
                {item.step}
              </span>
              <h3 className="mt-4 font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm text-teal-100">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-bold text-stone-900 dark:text-white sm:text-3xl">
          Frequently Asked Questions
        </h2>
      </div>
      <div className="space-y-3">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={faq.q}
              className="overflow-hidden rounded-2xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between px-5 py-4 text-left font-semibold text-stone-900 dark:text-white"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isOpen && (
                <div className="border-t border-stone-100 px-5 py-3.5 text-sm leading-relaxed text-stone-600 dark:border-stone-800 dark:text-stone-400">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
