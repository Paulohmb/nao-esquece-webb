export default function TesteEvento(){
    function avisar(){
        console.log('Clique recebido!')
    }
     return <button onClick={avisar}>
        Testar clique
     </button>
}