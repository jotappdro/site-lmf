// Funções que ligam os arquivos de src/content (editados pelo painel) às páginas.

// Mostra em destaque os trechos escritos **assim** no painel.
export const TextoComDestaque = ({ texto }: { texto: string }) => (
  <>
    {texto.split(/\*\*(.+?)\*\*/g).map((parte, i) =>
      i % 2 ? (
        <span key={i} className="font-bold text-primary">
          {parte}
        </span>
      ) : (
        parte
      )
    )}
  </>
);

// Aceita qualquer link comum do YouTube e devolve o endereço do player.
export const linkDoPlayer = (link: string) => {
  const id = link.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/)?.[1];
  const inicio = link.match(/[?&](?:t|start)=(\d+)/)?.[1];
  return id ? `https://www.youtube.com/embed/${id}${inicio ? `?start=${inicio}` : ''}` : '';
};
