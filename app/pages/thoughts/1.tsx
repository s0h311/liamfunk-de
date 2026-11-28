import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/thoughts/1')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='prose dark:prose-invert'>
      <h1>Honest Guide: Choosing a Development Stack in 2027</h1>

      <p>WIP 🚧</p>
    </main>
  )
}
