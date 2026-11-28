import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className='prose dark:prose-invert'>
      <h1>
        I build <i>intuitive</i> solutions for complex problems.
      </h1>
      <h2>The Beginnings</h2>
      <p>
        I started with programming when I was around 10 due to an unglamarous reason: I was utterly bad at computer
        games. So I wrote hacks (little programs) that made me rich in{' '}
        <a
          href='https://en.wikipedia.org/wiki/Dragon_City'
          target='_blank'
        >
          Dragon City
        </a>{' '}
        or enabled me to shoot through walls in{' '}
        <a
          href='https://en.wikipedia.org/wiki/Counter-Strike'
          target='_blank'
        >
          Counter Strike
        </a>
        .
      </p>
      <h2>Work</h2>
      <h3>Rock Science</h3>
      <p>
        I run a digital product studio called{' '}
        <a
          href='https://rock-science.com'
          target='_blank'
        >
          Rock Science
        </a>
        . As a solo developer, I try to understand complex business problems and build intuitive solutions for them.
      </p>
      <h2>Thoughts</h2>
      I want to write down my thoughts on various topics. If I actually stick to it, it might have a good impact on my
      mind and if I'm lucky enough, inspire you, the reader. These are topics that I research throughly, think about it
      on long walks and are most importantly likely to have practical implications.
      <figure>
        <figcaption>Latest publications</figcaption>

        <ul>
          <li>
            <a href='/thoughts/1'>Honest Guide: Choosing a Development Stack in 2027</a>
          </li>
        </ul>
      </figure>
      <h2>Travel</h2>
      <p>WIP 🚧</p>
      <h2>Books</h2>
      <p>
        I like reading books. Sometimes for fun but mostly to understand the world around us. Truman once said{' '}
        <i>"Not all readers are leaders, but all leaders are readers." </i> Well there must be at least some wisdom
        behind it. Reading, when done correctly, can prevent mistakes in the game of life that only gives you limited
        playing time. It's a way of learning from others, making others wisdom partially your own. Reading is not about
        finishing a book. It's also about finding material worth reading, deciding how much effort you want to put and
        being ok with quitting a book. More on this topic:{' '}
        <a
          href='https://fs.blog/reading/'
          target='_blank'
        >
          Farnam Street on reading
        </a>
      </p>
      <figure>
        <figcaption>Latest books I read</figcaption>

        <ul>
          <li>Thinking, Fast and Slow - Daniel Kahneman</li>
          <li>Outliers: The Story of Success - Malcolm Gladwell</li>
          <li>One Day - David Nicholls</li>
          <li>Moral Ambition - Rutger Bregman</li>
        </ul>
      </figure>
      <h2>Music</h2>
      <p>WIP 🚧</p>
    </main>
  )
}
