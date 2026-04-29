import clinicVideo from "./assets/clinic-video.mp4"
import { Activity, Dumbbell, Hand, HeartPulse, Bone, Zap } from "lucide-react"
import { Users } from "lucide-react";
import { Instagram, Facebook, Linkedin } from "lucide-react";


const services = [
  {
    title: "Chiropractic Care",
    text: "Targeted treatment plans to reduce pain, restore alignment, and improve movement.",
    icon: Bone,
  },
  {
    title: "Physical Therapy",
    text: "Strengthen weak areas, recover from injury, and improve long-term mobility.",
    icon: Activity,
  },
  {
    title: "Massage Therapy",
    text: "Relieve tension, support recovery, and help the body heal more effectively.",
    icon: Hand,
  },
  {
    title: "Acupuncture",
    text: "Natural pain relief and recovery support through focused treatment.",
    icon: HeartPulse,
  },
  {
    title: "Spinal Decompression",
    text: "Gentle treatment designed to reduce pressure and support spinal recovery.",
    icon: Zap,
  },
  {
    title: "Sports Recovery",
    text: "Performance-focused care for active patients and athletes.",
    icon: Dumbbell,
  },
];

const conditions = [
  "Back Pain",
  "Neck Pain",
  "Sciatica",
  "Sports Injuries",
  "Carpal Tunnel",
  "Joint Pain",
];

const hours = [
  { day: "Mon – Wed", time: "11am – 7pm" },
  { day: "Thu – Fri", time: "10am – 6pm" },
  { day: "Sat", time: "9am – 1pm" },
  { day: "Sun", time: "Closed" },
];

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0">
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-teal-400/20 blur-3xl" />
        <div className="absolute -right-20 top-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-300/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.08),transparent_25%),linear-gradient(135deg,#020617_0%,#081226_40%,#020617_100%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 md:px-6">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-xl">
         <div className="text-lg font-bold tracking-wide text-white">
  Hudson Sport & Spine
</div>

          <nav className="hidden items-center gap-8 text-sm text-white/70 md:flex">
            <a href="#services" className="hover:text-white">Services</a>
            <a href="#conditions" className="hover:text-white">Conditions</a>
            <a href="#team" className="hover:text-white">Team</a>
            <a href="#location" className="hover:text-white">Location</a>
            <a href="#contact" className="hover:text-white">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(96,165,250,0.28)] transition hover:-translate-y-0.5"
          >
            Book Appointment
          </a>
        </header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
              Pain Relief • Recovery • Performance
            </p>

            <h1 className="mt-4 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
             Modern, effective care for patients who want to feel better faster.
            </h1>
            <p className="mt-2 text-xs text-white/50">
  UI Redesign Concept • Not affiliated with Hudson Sport & Spine
</p>

            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              A premium clinic experience for chiropractic care, physical
              therapy, massage therapy, and advanced recovery treatments.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#contact"
                className="rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(96,165,250,0.28)] transition hover:-translate-y-0.5"
              >
                Book Appointment
              </a>
              <a
                href="#services"
                className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                View Services
              </a>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-2xl font-black">20+</h3>
                <p className="mt-1 text-sm text-white/60">Years of experience</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-2xl font-black">1:1</h3>
                <p className="mt-1 text-sm text-white/60">Personalized care plans</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4">
                <h3 className="text-2xl font-black">5★</h3>
                <p className="mt-1 text-sm text-white/60">Trusted patient experience</p>
              </div>
            </div>
          </div>

          <div className="relative rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
            <div className="mb-4 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
                Recovery Specialists
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/75">
                Same Week Visits
              </span>
            </div>

<div className="relative flex min-h-[420px] items-center justify-center overflow-hidden rounded-[2rem] border border-white/10">

  <video
    autoPlay
    muted
    playsInline
    className="absolute h-full w-full object-cover"
  >
    <source src={clinicVideo} type="video/mp4" />
  </video>

  
              <div className="absolute left-4 top-10 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-lg">
                Back Pain Relief
              </div>
              <div className="absolute bottom-8 right-4 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-white/85 backdrop-blur-lg">
                Sports Recovery
              </div>
            </div>
          </div>

          
        </section>

        <section id="services" className="mt-20">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
              Treatment options designed for real recovery.
            </h2>
            <p className="mt-4 text-white/70">
              Cleaner structure. Easier scanning. Stronger focus on what patients
              actually need.
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.title}
                className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/10"
              >
<div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 to-blue-400">
  <service.icon className="h-6 w-6 text-slate-900" />
</div>                <h3 className="mt-5 text-xl font-bold">{service.title}</h3>
                <p className="mt-3 leading-7 text-white/70">{service.text}</p>
                <button className="mt-5 text-sm font-semibold text-teal-300 transition group-hover:text-cyan-200">
                  Learn More →
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-6 lg:grid-cols-2">
          <div
            id="conditions"
            className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
              Conditions Treated
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
              Patients often search by pain point first.
            </h2>
            <p className="mt-4 text-white/70">
              This section helps them find care fast instead of digging through
              a crowded menu.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {conditions.map((item) => (
                <div
                  key={item}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-white/85"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div
  id="team"
  className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8"
>
  <div className="grid gap-6 md:grid-cols-[180px,1fr] md:items-center">
    
    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-400 to-blue-500">
      <Users className="h-7 w-7 text-black" />
    </div>

    <div>
      <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
        Meet the Team
      </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight md:text-4xl">
                  Professional, calming, trust-building presentation.
                </h2>
                <p className="mt-4 text-white/70">
                  Highlight experience, specialties, credentials, and the
                  patient experience in a much cleaner way than the current site.
                </p>

                <ul className="mt-6 space-y-3 text-white/80">
                  <li>• Experienced specialists</li>
                  <li>• Personalized treatment plans</li>
                  <li>• Modern recovery-focused care</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="location" className="mt-20">
          <div className="grid gap-6 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
                Location & Hours
              </p>
              <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                Easy to find. Easy to book. Easy to trust.
              </h2>
              <p className="mt-4 max-w-2xl text-white/70">
                Keep the important business info, but present it in a cleaner,
                more modern way.
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-300">
                    Visit Us
                  </p>
                  <h3 className="mt-3 text-xl font-bold">Hudson Sport & Spine</h3>
                  <p className="mt-3 leading-7 text-white/75">
                    70 Hudson St Suite 2B
                    <br />
                    Hoboken, NJ 07030
                  </p>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href="https://maps.google.com/?q=70+Hudson+St+Suite+2B+Hoboken+NJ+07030"
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-5 py-3 text-sm font-bold text-slate-950"
                    >
                      Get Directions
                    </a>
                    <a
                      href="tel:2016560703"
                      className="rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
                    >
                      Call Clinic
                    </a>
                  </div>
                </div>

                <div className="rounded-[1.5rem] border border-white/10 bg-slate-900/60 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-teal-300">
                    Hours
                  </p>

                  <div className="mt-4 space-y-3">
                    {hours.map((item) => (
                      <div
                        key={item.day}
                        className="flex items-center justify-between rounded-2xl border border-white/8 bg-white/5 px-4 py-3"
                      >
                        <span className="font-medium text-white/85">{item.day}</span>
                        <span className="text-white/65">{item.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 rounded-[1.5rem] border border-white/10 bg-white/5 p-4 text-sm text-white/65">
                A real redesign would also include a live embedded map here, but this concept keeps the layout clean and focused.
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
              <div className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-teal-500/20 via-slate-900 to-blue-500/20 p-4">
                <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold text-white">Clinic Map Preview</p>
                      <p className="mt-1 text-xs text-white/50">Hoboken, New Jersey</p>
                    </div>
                    <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/70">
                      Open in Maps
                    </div>
                  </div>

                  <div className="relative mt-4 h-[330px] overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-900">
                    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:36px_36px]" />
                    <div className="absolute left-10 top-16 h-40 w-40 rounded-full bg-teal-400/15 blur-3xl" />
                    <div className="absolute bottom-8 right-8 h-32 w-32 rounded-full bg-blue-500/20 blur-3xl" />
                    <div className="absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-teal-300 to-blue-400 shadow-[0_0_25px_rgba(45,212,191,0.6)]" />
                    <div className="absolute left-1/2 top-[54%] h-20 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-teal-300 to-transparent" />
                    <div className="absolute bottom-5 left-5 rounded-2xl border border-white/10 bg-black/40 px-4 py-3 backdrop-blur-lg">
                      <p className="text-sm font-semibold">Hudson Sport & Spine</p>
                      <p className="mt-1 text-xs text-white/60">70 Hudson St Suite 2B</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="mt-20 pb-8">
          <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-white/10 to-white/5 p-6 backdrop-blur-xl md:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-teal-300">
                  Ready to start your recovery?
                </p>
                <h2 className="mt-3 text-3xl font-black tracking-tight md:text-5xl">
                  Book an appointment with a cleaner, more modern patient experience.
                </h2>
                <p className="mt-4 text-white/70">
                  This redesign concept focuses on clearer navigation, stronger
                  trust, and faster booking.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="/"
                  className="rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-6 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(96,165,250,0.28)] transition hover:-translate-y-0.5"
                >
                  Schedule Visit
                </a>
                <a
                  href="#services"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Services
                </a>
              </div>
            </div>
          </div>
        </section>

        <footer className="pb-10">
          <div className="flex flex-col gap-6 rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-xl md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-lg font-bold">Hudson Sport & Spine</p>
              <p className="mt-1 text-sm text-white/60">
                Redesign concept focused on clarity, trust, and booking conversion.
              </p>
            </div>

          </div>
        </footer>
      </div>
    </div>
  );
}