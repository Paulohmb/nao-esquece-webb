import './App.css'
import LembreteCard from './components/LembreteCard.jsx'
import { lembretes } from './data/lembretes.js'
import TesteEvento from './components/TesteEvento.jsx'

export default function App() {
  return (
    <main className="p-6 bg-base-200 min-h-screen">

      <h1 className="text-3xl font-bold">
        Não esquece!
      </h1>

      <p className="mb-4">Meus lembretes</p>

      <TesteEvento />

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lembretes.map((l) => (
          <LembreteCard
            key={l.id}
            titulo={l.titulo}
            prioridade={l.prioridade}
            status={l.status}
          />
        ))}
      </section>
      <TesteEvento/>
    </main>
  )
}