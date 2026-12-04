export default function LembreteCard({
    titulo,
    prioridade,
    status,
    onConcluir
}) {
    return (
        <article className="card bg-base-100 shadow-sm">
            <div className="card-body">

                <h2 className="card-title">{titulo}</h2>

                <p>Prioridade: {prioridade}</p>

                <span className="badge badge-outline">
                    {status}
                </span>

                <button
                    className="btn btn-primary"
                    onClick={onConcluir}
                    disabled={status === 'CONCLUIDO'}
                >
                    {status === 'CONCLUIDO' ? 'Concluído' : 'Concluir'}
                </button>

            </div>
        </article>
    );
}