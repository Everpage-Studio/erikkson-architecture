import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

const pages = ['Home', 'Portfolio', 'Services', 'Contact'] as const
type Page = (typeof pages)[number]
const filters = ['All projects', 'Residential', 'Commercial', 'Cultural'] as const
type Filter = (typeof filters)[number]

const projects = [
  { title: 'Prairie House', city: 'Dallas', type: 'Residential', year: 2024, image: 'prairie', alt: 'Long concrete home among golden prairie grasses' },
  { title: 'The Foundry', city: 'Fort Worth', type: 'Commercial', year: 2023, image: 'foundry', alt: 'Light brick warehouse with tall dark steel windows' },
  { title: 'East Austin Reading Room', city: 'Austin', type: 'Cultural', year: 2024, image: 'reading', alt: 'Sunlit oak reading room with a wall of bookshelves' },
  { title: 'Limestone Gallery', city: 'Dallas', type: 'Cultural', year: 2022, image: 'limestone', alt: 'Pale limestone gallery entrance framed by tall cypress trees' },
  { title: 'Oak Grove Retreat', city: 'Austin', type: 'Residential', year: 2023, image: 'oak', alt: 'Dark gabled retreat surrounded by mature oaks' },
  { title: 'Field Office', city: 'Fort Worth', type: 'Commercial', year: 2025, image: 'field', alt: 'Angular concrete building and broad outdoor steps' },
] as const

const services = [
  { title: 'Architectural Design', icon: 'M5 35V16l19-9 19 9v19L24 44 5 35Zm0-19 19 9 19-9M24 25v19M15 12l19 9v19', description: 'We design buildings that respond to their site, climate, and everyday use. From the first sketch through construction, we carry a clear idea into the details.' },
  { title: 'Master Planning', icon: 'M7 7h34v34H7zM7 19h34M19 7v34m12-22v22M19 31h22', description: 'We create frameworks for sites, campuses, and neighborhoods to grow over time. We study how buildings, open space, and circulation work together before deciding what goes where.' },
  { title: 'Interior Architecture', icon: 'M6 41V7h36v34H6Zm0 0 11-10h14l11 10M17 31V16h14v15M6 7l11 9m25-9-11 9', description: 'We shape interiors around light, material, and the ways people move through a room. We select finishes and design built-in details that hold up to daily use.' },
  { title: 'Adaptive Reuse', icon: 'M8 41h32M12 41V20l12-8 12 8v21M19 41V29h10v12M7 15l4-7 7 4M11 8c5-4 13-5 20-2', description: 'We find new uses for existing buildings while preserving what gives them character. We distinguish what can stay from what needs to change to support its next use.' },
  { title: 'Sustainability', icon: 'M13 35c-7-8-4-21 7-25 7-3 13-1 21-5 0 11-2 18-7 24-6 7-15 9-21 6Zm-6 8L32 17m-14 15v-9m7 2h9', description: 'We use orientation, shading, and daylight to reduce a building’s energy demand. We favor durable materials and assemblies that are straightforward to maintain.' },
  { title: 'Feasibility Studies', icon: 'M9 6h22l8 8v28H9zM31 6v9h8M15 22h17m-17 6h17m-17 6h9', description: 'We test what a site or building can support before you commit to a direction. Our studies compare options against site constraints, program needs, and budget priorities.' },
]

const frame = 'mx-auto w-full max-w-[1600px] px-5 sm:px-10 lg:px-16'
const eyebrow = 'text-sm font-medium uppercase tracking-[0.16em]'
const field = 'w-full rounded-none border border-rule bg-paper px-3.5 py-3 text-base placeholder:text-slate'

function Arrow({ diagonal = false, size = 18 }: { diagonal?: boolean; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d={diagonal ? 'M6 18 18 6M7 6h11v11' : 'M3 12h17m-7-7 7 7-7 7'} /></svg>
}

function Photo({ image, alt, className, eager = false }: { image: string; alt: string; className: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed) return <div role="img" aria-label={alt} className={`${className} grid place-items-center bg-pine p-5 text-center text-sm text-white`}>Photograph unavailable</div>
  return <img src={`${import.meta.env.BASE_URL}images/${image}.webp`} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} onError={() => setFailed(true)} />
}

function SectionLabel({ children }: { children: string }) {
  return <span className={`${eyebrow} inline-flex items-center gap-3`}><span aria-hidden="true" className="h-px w-7 bg-current" />{children}</span>
}

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <article className="group min-w-0">
      <div className="aspect-[1.32] overflow-hidden bg-stone">
        <Photo image={project.image} alt={project.alt} className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
      </div>
      <div className="border-b border-rule pt-4 pb-5">
        <h3 className="text-[21px] font-medium tracking-[-0.035em]">{project.title}</h3>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate">
          <span>{project.city}, TX</span><span aria-hidden="true">/</span><span>{project.type}</span><span aria-hidden="true">/</span><span>{project.year}</span>
        </p>
      </div>
    </article>
  )
}

function Home() {
  return (
    <>
      <section className="relative isolate flex min-h-[540px] items-end overflow-hidden bg-pine text-white sm:min-h-[590px] lg:min-h-[min(630px,calc(100svh-115px))]">
        <Photo image="prairie-hero" alt="Low concrete residence set in a Texas prairie at dusk" className="absolute inset-0 -z-20 h-full w-full object-cover object-[58%_55%]" eager />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(22,22,17,.52),transparent_90%),linear-gradient(0deg,rgba(19,19,15,.74),transparent_82%)]" />
        <div className={`${frame} relative flex flex-col justify-between gap-8 pt-28 pb-9 sm:pb-12 lg:flex-row lg:items-end lg:pb-[54px]`}>
          <div>
            <SectionLabel>Dallas, Texas · Architecture &amp; Design</SectionLabel>
            <h1 className="mt-5 max-w-[880px] text-[clamp(2.9rem,6.15vw,6.4rem)] leading-[0.99] font-light tracking-[-0.067em]">Nordic style for<br className="hidden sm:block" /> the Texas landscape.</h1>
            <a href="#portfolio" className="mt-7 inline-flex min-h-12 items-center gap-7 bg-paper px-5 text-sm font-medium text-ink transition-colors hover:bg-stone lg:mt-8">Explore portfolio <Arrow /></a>
          </div>
          <div className="flex shrink-0 items-center gap-3.5 text-sm lg:pb-0.5">
            <span aria-hidden="true" className="h-px w-7 bg-white lg:h-8 lg:w-px" />
            <div><p className="font-medium">Prairie House</p><p className="mt-0.5">Dallas, Texas · 2024</p></div>
          </div>
        </div>
      </section>
      <section className={`${frame} grid gap-6 py-16 sm:grid-cols-[1fr_2fr] sm:py-[76px]`}>
        <div className="text-pine"><SectionLabel>The Studio</SectionLabel></div>
        <div className="max-w-[730px]">
          <h2 className="text-[clamp(2rem,3.55vw,3.6rem)] leading-[1.08] font-light tracking-[-0.058em]">A functional approach to design.</h2>
          <p className="mt-5 max-w-[590px] text-base leading-relaxed text-slate sm:text-lg">We are an independent architecture studio in Dallas, Texas. Our work pairs Scandinavian minimalism with the rugged landscapes and materials that make Texas distinct.</p>
        </div>
      </section>
      <section className="border-t border-rule bg-stone/45">
        <div className={`${frame} py-14 sm:py-20`}>
          <div className="mb-7 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <h2 className="text-4xl font-light tracking-[-0.055em] sm:text-5xl">Selected work</h2>
            <a href="#portfolio" className="inline-flex min-h-11 items-center gap-3 text-sm font-medium text-pine hover:underline">View all projects <Arrow diagonal /></a>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{projects.slice(0, 3).map(project => <ProjectCard key={project.title} project={project} />)}</div>
        </div>
      </section>
    </>
  )
}

function PageHeading({ number, label, title, description }: { number: string; label: string; title: Page; description: string }) {
  return <header className="grid gap-5 border-b border-rule pt-12 pb-9 sm:grid-cols-[1.35fr_1fr] sm:items-end sm:pt-20 sm:pb-12">
    <div><div className="text-pine"><SectionLabel>{`${number} / ${label}`}</SectionLabel></div><h1 className="mt-3 text-[clamp(3rem,8vw,7.2rem)] leading-none font-light tracking-[-0.075em]">{title}</h1></div>
    <p className="max-w-md text-base leading-relaxed text-slate sm:pb-1 sm:text-lg">{description}</p>
  </header>
}

function Portfolio() {
  const [filter, setFilter] = useState<Filter>('All projects')
  const visible = projects.filter(project => filter === 'All projects' || project.type === filter)
  return <div className={`${frame} pb-16 sm:pb-24`}>
    <PageHeading number="01" label="Selected work" title="Portfolio" description="Homes, workplaces, and cultural spaces shaped by the Texas landscape and the people who use them." />
    <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3 py-6">
      <div role="group" aria-label="Filter projects by typology" className="flex flex-wrap gap-2">
        {filters.map(item => <button key={item} type="button" aria-pressed={filter === item} onClick={() => setFilter(item)} className={`min-h-11 cursor-pointer border px-3.5 text-sm transition-colors ${filter === item ? 'border-pine bg-pine text-white' : 'border-rule hover:bg-stone'}`}>{item}</button>)}
      </div>
      <p role="status" className="text-sm text-slate">{visible.length} {visible.length === 1 ? 'project' : 'projects'}</p>
    </div>
    <div className="grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">{visible.map(project => <ProjectCard key={project.title} project={project} />)}</div>
  </div>
}

function Services() {
  return <div className={`${frame} pb-16 sm:pb-24`}>
    <PageHeading number="02" label="What we do" title="Services" description="We work across scales, from the future of a site to the details of a single room." />
    <div className="mt-8 grid gap-px border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
      {services.map((service, index) => <section key={service.title} className="min-w-0 bg-paper p-6 sm:p-8 lg:p-9">
        <div className="flex items-start justify-between gap-4 text-pine">
          <svg aria-hidden="true" width="46" height="46" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round"><path d={service.icon} /></svg>
          <span className="text-sm tabular-nums text-slate">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <h2 className="mt-8 text-2xl font-semibold tracking-[-0.04em]">{service.title}</h2>
        <p className="mt-3 max-w-[36ch] text-base leading-relaxed text-slate">{service.description}</p>
      </section>)}
    </div>
  </div>
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const confirmation = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (submitted) confirmation.current?.focus() }, [submitted])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return <div className={`${frame} pb-16 sm:pb-24`}>
    <PageHeading number="03" label="Get in touch" title="Contact" description="Tell us what you’re imagining and where you are in the process." />
    <div className="grid gap-8 pt-8 md:grid-cols-[0.85fr_1.15fr] md:pt-12 lg:gap-20">
      <section className="pt-2">
        <div className="text-pine"><SectionLabel>Visit the studio</SectionLabel></div>
        <h2 className="mt-5 text-3xl font-light tracking-[-0.045em] sm:text-4xl">Dallas Design District</h2>
        <address className="mt-3 text-base leading-relaxed text-slate not-italic">Eriksson Architecture<br />Dallas, TX 75207</address>
        <a href="https://www.google.com/maps/search/?api=1&query=Dallas+Design+District+Dallas+TX" target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-11 items-center gap-3 text-sm font-medium text-pine hover:underline">Explore the neighborhood <Arrow diagonal /></a>
      </section>
      <section className="min-w-0 border border-rule bg-stone p-5 sm:p-8 lg:p-10">
        {submitted ? <div className="grid min-h-[360px] content-center gap-4">
          <h2 tabIndex={-1} ref={confirmation} className="text-3xl font-light tracking-[-0.045em]">Thank you for your inquiry.</h2>
          <p role="status" className="text-base leading-relaxed text-slate">The form was submitted in this preview. No message was sent to the studio.</p>
          <button type="button" onClick={() => setSubmitted(false)} className="inline-flex min-h-11 w-fit cursor-pointer items-center gap-3 border border-pine px-4 text-sm font-medium text-pine hover:bg-paper">Start another inquiry <Arrow /></button>
        </div> : <>
          <h2 className="text-3xl font-light tracking-[-0.045em]">Project inquiry</h2>
          <p className="mt-2 text-sm text-slate">Preview form only. Messages aren’t sent to the studio.</p>
          <form onSubmit={submit} className="mt-6 grid gap-5">
            <div className="grid gap-5 lg:grid-cols-2">
              <label className="grid min-w-0 gap-2 text-sm font-medium">Name<input className={field} name="name" autoComplete="name" placeholder="Full name" required /></label>
              <label className="grid min-w-0 gap-2 text-sm font-medium">Email<input className={field} name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
            </div>
            <label className="grid gap-2 text-sm font-medium">Project type<select className={field} name="type" defaultValue="" required>
              <option value="" disabled>Select a project type</option>
              {[...filters.slice(1), 'Other'].map(item => <option key={item}>{item}</option>)}
            </select></label>
            <label className="grid gap-2 text-sm font-medium">Message<textarea className={`${field} min-h-28 resize-y`} name="message" rows={4} placeholder="Tell us a little about your project" required /></label>
            <button className="inline-flex min-h-12 w-fit cursor-pointer items-center gap-7 bg-pine px-5 text-sm font-medium text-white hover:bg-ink" type="submit">Submit inquiry <Arrow /></button>
          </form>
        </>}
      </section>
    </div>
  </div>
}

function currentPage(): Page {
  return pages.find(page => `#${page.toLowerCase()}` === window.location.hash.toLowerCase()) ?? 'Home'
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const main = useRef<HTMLElement>(null)
  useEffect(() => {
    function navigate() {
      setPage(currentPage())
      window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])
  useEffect(() => {
    document.title = page === 'Home' ? 'Eriksson Architecture — Dallas, Texas' : `${page} — Eriksson Architecture`
  }, [page])

  return <div className="flex min-h-screen flex-col">
    <a href="#main-content" onClick={event => { event.preventDefault(); main.current?.focus() }} className="sr-only z-50 focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:bg-paper focus:p-3">Skip to content</a>
    <header className="sticky top-0 z-20 border-b border-rule bg-paper">
      <div className={`${frame} flex flex-wrap items-center justify-between gap-x-6 sm:min-h-[74px]`}>
        <a href="#home" className="inline-flex min-h-[46px] items-center text-sm font-semibold tracking-[0.17em] whitespace-nowrap sm:min-h-[60px] sm:text-[15px]">ERIKSSON ARCHITECTURE</a>
        <nav aria-label="Main navigation" className="flex w-full justify-between gap-x-4 sm:w-auto sm:gap-x-8">
          {pages.map(item => <a key={item} href={`#${item.toLowerCase()}`} aria-current={page === item ? 'page' : undefined} className={`relative inline-flex min-h-11 items-center text-sm transition-colors hover:text-ink sm:min-h-[74px] ${page === item ? 'font-medium text-ink after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-pine sm:after:bottom-[21px]' : 'text-slate'}`}>{item}</a>)}
        </nav>
      </div>
    </header>
    <main id="main-content" ref={main} tabIndex={-1} className="flex-1 scroll-mt-24 focus:outline-none">
      {page === 'Home' ? <Home /> : page === 'Portfolio' ? <Portfolio /> : page === 'Services' ? <Services /> : <Contact />}
    </main>
    <footer className="border-t border-rule">
      <div className={`${frame} flex flex-wrap items-center justify-between gap-x-8 gap-y-3 py-7 sm:py-9`}>
        <a href="#home" className="inline-flex min-h-11 items-center text-sm font-semibold tracking-[0.16em]">ERIKSSON ARCHITECTURE</a>
        <span>Website built by <a href="https://www.everpagestudio.com" target="_blank" rel="noopener noreferrer">EverpageStudio</a></span>
        <address className="text-sm text-slate not-italic">Dallas Design District · Dallas, TX 75207</address>
      </div>
    </footer>
  </div>
}
