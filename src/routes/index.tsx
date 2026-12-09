import { createFileRoute, Link } from "@tanstack/react-router";
import { locations as bookingLocations, bookingServices } from "@/data/booking";
import { BookingWidget } from "@/components/booking/BookingWidget";
import {
  Stethoscope,
  FileText,
  Baby,
  ScanLine,
  ShieldCheck,
  Award,
  Users,
  Sparkles,
  Microscope,
  MapPin,
  Phone,
  Clock,
  ArrowRight,
  Star,
  CalendarCheck,
  Mail,
  Facebook,
  Instagram,
  Linkedin,
  Info,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { CookieSettingsLink } from "@/components/CookieConsent";
import logoUrl from "@/assets/logo.webp";
import teamImg from "@/assets/home-team-cholakovi.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Клиника Д-р Чолакови — Вашето здраве е нашият приоритет" },
      {
        name: "description",
        content:
          "Професионална медицинска грижа, модерна апаратура и индивидуален подход. Запазете час онлайн в клиника Д-р Чолакови.",
      },
      { property: "og:title", content: "Клиника Д-р Чолакови" },
      {
        property: "og:description",
        content:
          "Професионална медицинска грижа, модерна апаратура и индивидуален подход към всеки пациент.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

const services = [
  {
    icon: ShieldCheck,
    title: "Прегледи и консултации",
    desc: "Първични и вторични медицински прегледи, домашна визита с преглед и транспорт.",
  },
  {
    icon: Stethoscope,
    title: "Манипулации и медицински процедури",
    desc: "Медицински манипулации като обработка на рани, вадене на кърлежи, поставяне на инжекции и превръзки. Предлагаме още венозни вливания, вземане на кръв и други амбулаторни процедури.",
  },
  {
    icon: FileText,
    title: "Медицински свидетелства, удостоверения и административни документи",
    desc: "медицински свидетелства и удостоверения за работа, шофьорска книжка, брак и други административни цели. Предлагаме и болнични листове, заверка на здравни книжки и съдействие по медицинска документация.",
  },
  {
    icon: Baby,
    title: "Педиатрия",
    desc: "Внимателна грижа за бебета, деца и юноши от опитни специалисти.",
  },
  {
    icon: ScanLine,
    title: "Образна диагностика",
    desc: "Ехография на млечна и щитовидна жлези, коремни органи и ЕКГ по желание.",
  },
];

const features = [
  { icon: Award, title: "Професионализъм", desc: "Екип от висококвалифицирани специалисти." },
  { icon: Users, title: "Богат опит", desc: "Дългогодишна практика и доказани резултати." },
  { icon: Sparkles, title: "Комфортна среда", desc: "Спокойна и приятна атмосфера за пациентите." },
  { icon: Microscope, title: "Модерно оборудване", desc: "Съвременна апаратура за точна диагностика и лечение." },
];

const locations = [
  {
    name: "Клиника Д-р Чолакови - Шумен",
    address: 'ул. "Васил Друмев" 17, 9700',
    hours: bookingLocations.shumen.hoursLines.join("\n"),
    phone: bookingLocations.shumen.phones.join("\n"),
    mapLink: "https://maps.app.goo.gl/99wj7gqCuKW8s2rA8",
  },
  {
    name: "Клиника Д-р Чолакови - Нови Пазар",
    address: "ул. Христо Ботев 22, каб. номер 4 и кабинет 14",
    hours: bookingLocations["novi-pazar"].hoursLines.join("\n"),
    phone: bookingLocations["novi-pazar"].phones.join("\n"),
    mapLink: "https://maps.app.goo.gl/6JiNcLeXx1AZzr1g6",
  },
];


const testimonials = [
  { name: "Мария П.", text: "Изключително професионално отношение и отлично обслужване." },
  { name: "Георги И.", text: "Модерна клиника и много внимателен персонал." },
  { name: "Елена Д.", text: "Получих бърза и качествена медицинска помощ." },
  { name: "Николай С.", text: "Прекрасни специалисти и спокойна атмосфера. Препоръчвам!" },
];

const stats = [
  { value: "25+", label: "години опит" },
  { value: "7", label: "специалисти" },
  { value: "15 000+", label: "доволни пациенти" },
  { value: "98%", label: "удовлетвореност" },
];

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main>
        <Hero />
        <PatientRegistration />
        <BookingSection />
        <Services />
        <Locations />
        <WhyUs />
        <About />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(1200px 900px at 82% 48%, color-mix(in oklab, var(--primary-soft) 20%, transparent) 0%, transparent 55%), radial-gradient(700px 550px at 12% 85%, color-mix(in oklab, var(--primary-soft) 12%, transparent) 0%, transparent 60%), linear-gradient(180deg, var(--surface) 0%, white 100%)",
        }}
      />
      <div className="container-page grid lg:grid-cols-2 gap-12 lg:gap-16 pt-10 pb-8 lg:pt-14 lg:pb-12 items-center">
        <div className="animate-fade-up">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] text-primary-deep whitespace-pre-line">
            Медицина{"\n"}с човешко лице
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
            От профилактичен преглед до домашна визита – осигуряваме качествена
            медицинска помощ в спокойна и сигурна среда. Доверете се на
            професионализъм, съчетан с лично отношение.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/" hash="zapazi-chas" hashScrollIntoView={{ behavior: "smooth", block: "start" }} className="btn-primary">
              <CalendarCheck className="h-5 w-5" /> Запазете час
            </Link>
            <a href="#contact" className="btn-ghost">
              Свържете се с нас <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
            <TrustStat value="25+" label="години опит" />
            <TrustStat value="15K+" label="пациенти" />
            <TrustStat value="98%" label="удовлетвореност" />
          </div>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[2rem] shadow-glow">
            <img
              src={teamImg}
              alt="Екипът на клиника Д-р Чолакови"
              width={1408}
              height={1408}
              className="h-full w-full object-cover aspect-[4/3]"
            />
          </div>


        </div>
      </div>
    </section>
  );
}

function TrustStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="text-2xl font-bold text-primary-deep font-display">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}

function PatientRegistration() {
  return (
    <section className="pb-8 lg:pb-12">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-surface p-8 lg:p-10">
          <div className="flex flex-col md:flex-row md:items-start gap-6 lg:gap-8">
            <div className="shrink-0">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white border border-border/60 text-primary-deep shadow-soft">
                <Info className="h-7 w-7" />
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl lg:text-3xl font-bold text-primary-deep">
                Записване на нови пациенти
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed max-w-3xl">
                Записването на нови пациенти се извършва само с лична карта всяка година в следните периоди:
              </p>
              <ul className="mt-4 space-y-2">
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>
                    от <span className="font-semibold text-primary-deep">1 юни</span> до <span className="font-semibold text-primary-deep">30 юни</span> (включително)
                  </span>
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>
                    от <span className="font-semibold text-primary-deep">1 декември</span> до <span className="font-semibold text-primary-deep">31 декември</span> (включително)
                  </span>
                </li>
              </ul>

              <div className="mt-6 pt-6 border-t border-border/60">
                <p className="text-foreground leading-relaxed">
                  Ако желаете да запишете дете, е необходимо да представите:
                </p>
                <ul className="mt-4 space-y-2.5">
                  <li className="flex items-start gap-3 text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-deep shrink-0" />
                    <span>Акт за раждане или лична карта (ако има такава);</span>
                  </li>
                  <li className="flex items-start gap-3 text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-deep shrink-0" />
                    <span>Личен амбулаторен картон (ЛАК) от предишния общопрактикуващ лекар.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({ eyebrow, title, desc }: { eyebrow: string; title: string; desc?: string }) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
        {eyebrow}
      </div>
      <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary-deep">{title}</h2>
      {desc && <p className="mt-4 text-muted-foreground leading-relaxed">{desc}</p>}
    </div>
  );
}

function Services() {
  return (
    <section id="services" className="py-12 lg:py-16">
      <div className="container-page">
        <SectionHeader
          eyebrow="Нашите услуги"
          title="Цялостна грижа за вашето здраве"
          desc="Профилактика, диагностика и лечение, извършвани от опитни медицински специалисти с индивидуален подход към всеки пациент."
        />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <article key={s.title} className="card-soft p-7 group">
              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-primary-soft/20 text-primary-deep group-hover:bg-primary-deep group-hover:text-primary-foreground transition-colors">
                <s.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-primary-deep">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <Link to="/services" className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:gap-2.5 transition-all">
                Научете повече <ArrowRight className="h-4 w-4" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection() {
  return (
    <section id="zapazi-chas" className="scroll-mt-24 bg-surface py-12 lg:py-16">
      <div className="container-page animate-fade-up">
        <SectionHeader
          eyebrow="Онлайн записване"
          title="Запазете час онлайн"
          desc="Изберете лекар, ден и свободен час — часът се запазва веднага и получавате потвърждение на екрана."
        />
        <div className="mx-auto mt-10 max-w-5xl min-w-0">
          <BookingWidget serviceOptions={[...bookingServices]} focusOnMount={false} />
          <div className="mt-5 space-y-2 text-center text-sm text-muted-foreground">
            <p>При спешни и животозастрашаващи състояния се обадете на 112.</p>
            <Link to="/" hash="locations" hashScrollIntoView={{ behavior: "smooth", block: "start" }} className="underline-offset-4 hover:text-primary hover:underline">
              Предпочитате да се обадите? Вижте телефоните
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section id="locations" className="scroll-mt-24 py-20 lg:py-28 bg-surface">
      <div className="container-page">
        <SectionHeader
          eyebrow="Локации"
          title="Нашите локации"
          desc="Намерете най-близкия до вас клон на Клиника Д-р Чолакови."
        />
        <div className="mt-14 grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {locations.map((loc) => (
            <article key={loc.name} className="card-soft overflow-hidden">
              <div
                className="h-40 w-full"
                style={{
                  background:
                    "linear-gradient(135deg, color-mix(in oklab, var(--primary-soft) 50%, white) 0%, color-mix(in oklab, var(--primary) 40%, white) 100%)",
                }}
                aria-hidden
              >
                <div className="h-full w-full grid place-items-center text-primary-deep/50">
                  <MapPin className="h-10 w-10" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-primary-deep">{loc.name}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
                  <li className="flex gap-3"><MapPin className="h-4 w-4 mt-0.5 shrink-0 text-primary" />{loc.address}</li>
                  <li className="flex gap-3 whitespace-pre-line"><Clock className="h-4 w-4 mt-0.5 shrink-0 text-primary" />{loc.hours}</li>
                  <li className="flex gap-3 whitespace-pre-line"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" />{loc.phone}</li>
                </ul>
                <a
                  href={loc.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost mt-6 w-full !py-2.5 text-sm inline-flex items-center justify-center gap-2"
                >
                  Виж на картата <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeader eyebrow="Предимства" title="Защо да изберете нас" />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <article key={f.title} className="card-soft p-7 text-center">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-primary-deep text-primary-foreground shadow-soft">
                <f.icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-primary-deep">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-surface">
      <div className="container-page">
        <div className="mx-auto max-w-4xl">
          <div className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">За нас</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-primary-deep">
            Здравна грижа, която поставя пациента в центъра
          </h2>
          <p className="mt-5 text-muted-foreground leading-relaxed">
            Ние сме медицинска клиника, посветена на предоставянето на висококачествени
            здравни услуги. Нашата мисия е да осигурим професионална грижа, индивидуален
            подход и комфорт за всеки пациент.
          </p>

          <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="card-soft p-5">
                <div className="text-2xl font-bold text-primary-deep font-display">{s.value}</div>
                <div className="text-xs text-muted-foreground mt-1">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeader eyebrow="Отзиви" title="Какво казват нашите пациенти" />
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.slice(0, 3).map((t) => (
            <article key={t.name} className="card-soft p-7">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-foreground leading-relaxed">"{t.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-full bg-primary-soft/30 text-primary-deep font-semibold">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-muted-foreground">Пациент</div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="cta" className="py-20 lg:py-28">
      <div className="container-page">
        <div
          className="relative overflow-hidden rounded-[2rem] px-8 py-16 sm:px-16 sm:py-20 text-center"
          style={{ background: "var(--gradient-hero)" }}
        >
          <div className="absolute inset-0 opacity-20" aria-hidden style={{
            background: "radial-gradient(600px 300px at 20% 0%, white, transparent), radial-gradient(500px 250px at 90% 100%, white, transparent)"
          }} />
          <div className="relative">
            <h2 className="text-3xl sm:text-5xl font-bold text-primary-foreground">
              Погрижете се за здравето си още днес
            </h2>
            <p className="mt-5 text-primary-foreground/85 max-w-xl mx-auto">
              Запишете час за консултация с нашите специалисти.
            </p>
            <Link
              to="/"
              hash="zapazi-chas"
              hashScrollIntoView={{ behavior: "smooth", block: "start" }}
              className="mt-8 inline-flex items-center gap-2 bg-white text-primary-deep px-7 py-3.5 rounded-full font-semibold hover:bg-surface transition shadow-soft"
            >
              <CalendarCheck className="h-5 w-5" /> Запази час
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="contact" className="border-t border-border bg-surface">
      <div className="container-page py-16 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2">
            <img
              src={logoUrl}
              alt="Клиника Д-р Чолакови"
              width={56}
              height={56}
              className="h-14 w-14 object-contain"
            />
            <span className="font-display text-base font-bold text-primary-deep whitespace-pre-line leading-tight">
              Клиника{"\n"}Д-р Чолакови
            </span>
          </div>
          <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
            Модерна медицинска клиника, посветена на здравето и комфорта на всеки пациент.
          </p>
          <div className="mt-5 flex gap-2">
            {[Facebook, Instagram, Linkedin].map((Icon, i) => (
              <a key={i} href="#" aria-label="Социална мрежа" className="grid h-10 w-10 place-items-center rounded-full border border-border text-muted-foreground hover:text-primary-deep hover:border-primary transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-primary-deep">Навигация</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><a href="#services" className="hover:text-primary-deep">Услуги</a></li>
            <li><a href="#locations" className="hover:text-primary-deep">Локации</a></li>
            <li><a href="#about" className="hover:text-primary-deep">За нас</a></li>
            <li><a href="#testimonials" className="hover:text-primary-deep">Отзиви</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-primary-deep">Контакти</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li className="flex gap-2"><Phone className="h-4 w-4 mt-0.5 shrink-0 text-primary" /><span>{[bookingLocations.shumen.phones[1], bookingLocations.shumen.phones[0], ...bookingLocations.shumen.phones.slice(2)].map((phone) => <a key={phone} href={`tel:${phone.replace(/\s/g, "")}`} className="block hover:text-primary-deep">{phone}</a>)}</span></li>
            <li className="flex gap-2"><Mail className="h-4 w-4 mt-0.5 text-primary" /> contact@cholakoviclinic.bg</li>
            <li className="flex gap-2"><MapPin className="h-4 w-4 mt-0.5 text-primary" /> ул. "Васил Друмев" 17, Шумен</li>
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-primary-deep">Правна информация</h4>
          <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/politika-za-poveritelnost" className="hover:text-primary-deep">Политика за поверителност</Link></li>
            <li><Link to="/obshti-usloviya" className="hover:text-primary-deep">Общи условия</Link></li>
            <li><CookieSettingsLink /></li>
          </ul>
        </div>

      </div>
      <div className="border-t border-border">
        <div className="container-page py-6 flex flex-col items-center gap-2 text-xs text-muted-foreground">
          <div className="flex w-full flex-col sm:flex-row gap-2 items-center justify-between">
            <div>© {new Date().getFullYear()} Клиника Д-р Чолакови. Всички права запазени.</div>
            <div>Направено с грижа за вашето здраве.</div>
          </div>
          <div>
            Designed and developed by{" "}
            <a
              href="https://www.fyda.bg"
              target="_blank"
              rel="noopener"
              className="underline-offset-4 hover:underline"
            >
              fyda.
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
