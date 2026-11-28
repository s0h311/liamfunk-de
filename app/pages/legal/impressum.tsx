import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/legal/impressum')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <main className='prose dark:prose-invert'>
      <h1>Angaben gemäß § 5 DDG</h1>

      <p>
        Liam Funk <br />
        Oldachstr. 8 <br />
        22307 Hamburg <br />
        Deutschland
      </p>

      <h2>Kontakt</h2>

      <p>
        E-Mail: hi@liamfunk.de
        <br />
        Telefon: +49 151 6271 2892
      </p>

      <h2>Umsatzsteuer-Identifikationsnummer oder Wirtschafts-Identifikationsnummer</h2>

      <p>Nicht vorhanden</p>
    </main>
  )
}
