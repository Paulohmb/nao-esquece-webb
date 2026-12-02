import './App.css'
import LembreteCard
 from './components/LembreteCard.jsx'
 export default function App(){
  return(
    <main>
      <h1>Nao esquece!</h1>
      <p>Meus lembretes</p>
      <LembreteCard
      titulo="Revisar Git"
      prioridade="ALTA"
      status="PENDENTE" />
      <LembreteCard
      titulo="Estudar React"
      prioridade="MEDIA"
      status="CONCLUIDO" />
      <span className="badge badge-primary">
        daisyUI ativo
      </span>
    </main>
  )
 }