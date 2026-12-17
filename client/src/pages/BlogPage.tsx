import { useMemo, useState } from 'react'
import { ArrowRight, Clock3, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

type Story = {
  category: string
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  image: string
}

const stories: Story[] = [
  {
    category: 'Technology',
    title: 'The quiet infrastructure reshaping the AI race',
    excerpt: 'Inside the small teams building the compute, models, and tools that will define the next decade.',
    author: 'Maya Chen',
    date: 'Dec 16, 2026',
    readTime: '8 min',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85',
  },
  {
    category: 'Culture',
    title: 'Why local studios are making a global comeback',
    excerpt: 'From independent games to neighborhood cinema, creativity is finding its way back to smaller stages.',
    author: 'Eliot Park',
    date: 'Dec 15, 2026',
    readTime: '6 min',
    image: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'Science',
    title: 'A new generation of ocean explorers',
    excerpt: 'Researchers are mapping the deep sea with autonomous craft and a sense of urgency.',
    author: 'Nora James',
    date: 'Dec 14, 2026',
    readTime: '5 min',
    image: 'https://images.unsplash.com/photo-1551244072-5d12893278ab?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'Business',
    title: 'The companies choosing patience over speed',
    excerpt: 'A different kind of startup is rejecting hypergrowth in favor of durable, focused businesses.',
    author: 'Theo Wilson',
    date: 'Dec 13, 2026',
    readTime: '7 min',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'Design',
    title: 'The objects that make everyday life feel human',
    excerpt: 'Meet the designers replacing cold efficiency with warmth, tactility, and a little surprise.',
    author: 'Leila Santos',
    date: 'Dec 12, 2026',
    readTime: '4 min',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85',
  },
  {
    category: 'Travel',
    title: 'A slower guide to the high desert',
    excerpt: 'Two quiet roads, one unhurried week, and a landscape that rewards looking closely.',
    author: 'Samira Bell',
    date: 'Dec 10, 2026',
    readTime: '9 min',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
  },
]

const categories = ['All', 'Technology', 'Culture', 'Science', 'Business', 'Design', 'Travel']

function StoryImage({ src, alt, className }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`overflow-hidden bg-muted ${className ?? ''}`}>
      <img
        src={src}
        alt={alt}
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
      />
    </div>
  )
}

export default function BlogPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const visibleStories = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return stories.filter((story) => {
      const inCategory = category === 'All' || story.category === category
      const matchesQuery = !normalized ||
        `${story.title} ${story.excerpt} ${story.category}`.toLowerCase().includes(normalized)
      return inCategory && matchesQuery
    })
  }, [category, query])

  return (
    <div className="pb-14">
      <header className="mb-8 border-b pb-5">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.24em] text-muted-foreground">
              Independent daily
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">The Current</h1>
          </div>
          <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
            <span>Thursday</span>
            <span aria-hidden="true">·</span>
            <span>December 17, 2026</span>
          </div>
        </div>
      </header>

      <div className="mb-8 flex flex-col gap-3 border-b pb-4 sm:flex-row sm:items-center sm:justify-between">
        <nav className="flex gap-1 overflow-x-auto" aria-label="Story categories">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm transition-colors ${
                category === item
                  ? 'bg-foreground text-background'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {item}
            </button>
          ))}
        </nav>
        <label className="relative block w-full sm:w-52">
          <Search className="absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
          <span className="sr-only">Search stories</span>
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            className="h-9 pl-8"
          />
        </label>
      </div>

      {category === 'All' && !query && (
        <section className="mb-12 grid gap-6 border-b pb-12 lg:grid-cols-[1.55fr_0.75fr]">
          <article className="group">
            <StoryImage
              src={stories[0].image}
              alt="Server hardware and circuit boards"
              className="mb-5 aspect-[16/8.5] rounded-sm"
            />
            <div className="max-w-3xl">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {stories[0].category}
              </p>
              <h2 className="text-3xl font-semibold leading-[1.05] tracking-[-0.035em] sm:text-[2.8rem]">
                {stories[0].title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-7 text-muted-foreground">
                {stories[0].excerpt}
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
                <span className="font-medium text-foreground">{stories[0].author}</span>
                <span aria-hidden="true">·</span>
                <span>{stories[0].readTime} read</span>
              </div>
            </div>
          </article>

          <aside className="flex flex-col border-t lg:border-l lg:border-t-0 lg:pl-6">
            {stories.slice(1, 4).map((story, index) => (
              <article
                key={story.title}
                className={`group py-5 ${index > 0 ? 'border-t' : ''}`}
              >
                <div className="mb-3 flex items-center justify-between">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                    {story.category}
                  </p>
                  <span className="text-xs text-muted-foreground">{story.date}</span>
                </div>
                <h3 className="text-xl font-semibold leading-tight tracking-[-0.025em]">
                  {story.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {story.excerpt}
                </p>
              </article>
            ))}
          </aside>
        </section>
      )}

      <section>
        <div className="mb-5 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              {category === 'All' ? 'Latest stories' : `${category} stories`}
            </p>
          </div>
          <span className="text-xs text-muted-foreground">{visibleStories.length} articles</span>
        </div>

        {visibleStories.length ? (
          <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {(category === 'All' && !query ? visibleStories.slice(1) : visibleStories).map((story) => (
              <article key={story.title} className="group">
                <StoryImage
                  src={story.image}
                  alt=""
                  className="mb-4 aspect-[16/10] rounded-sm"
                />
                <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">
                  {story.category}
                </p>
                <h3 className="text-xl font-semibold leading-[1.15] tracking-[-0.025em]">
                  {story.title}
                </h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted-foreground">
                  {story.excerpt}
                </p>
                <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <span>{story.author}</span>
                  <span aria-hidden="true">·</span>
                  <Clock3 className="size-3" />
                  <span>{story.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed py-16 text-center">
            <p className="font-medium">No stories found</p>
            <p className="mt-1 text-sm text-muted-foreground">Try a different category or search.</p>
          </div>
        )}
      </section>

      <section className="mt-14 rounded-2xl bg-foreground px-6 py-8 text-background sm:px-10 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] opacity-60">The Sunday Edition</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">One thoughtful read, every week.</h2>
            <p className="mt-2 text-sm leading-6 opacity-70">
              A concise collection of our best stories, interviews, and ideas.
            </p>
          </div>
          {subscribed ? (
            <div className="rounded-full border border-background/20 px-5 py-3 text-sm font-medium">
              You’re on the list
            </div>
          ) : (
            <form
              className="flex w-full max-w-md gap-2"
              onSubmit={(event) => {
                event.preventDefault()
                setSubscribed(true)
              }}
            >
              <label className="flex-1">
                <span className="sr-only">Email address</span>
                <Input
                  type="email"
                  required
                  placeholder="Email address"
                  className="h-11 border-background/20 bg-background text-foreground"
                />
              </label>
              <Button
                type="submit"
                className="h-11 bg-background px-4 text-foreground hover:bg-background/90"
              >
                Subscribe
                <ArrowRight className="size-4" />
              </Button>
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
