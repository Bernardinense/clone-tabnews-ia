import ConfettiOnLoad from "./confetti-on-load";

async function getPublishedContentCount() {
  try {
    const response = await fetch(
      "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new",
      { cache: "no-store" },
    );

    if (!response.ok) return null;

    const total = response.headers.get("x-pagination-total-rows");
    if (total === null || !/^\d+$/.test(total)) return null;

    return Number(total);
  } catch {
    return null;
  }
}

export default async function Page() {
  const total = await getPublishedContentCount();

  return (
    <main className="page">
      <ConfettiOnLoad />
      <section className="content" aria-labelledby="page-title">
        <p className="eyebrow">TabNews</p>
        <h1 id="page-title">Home quebrada de propósito</h1>
        <p className="description">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto
        </p>
        <div className="stat">
          {total === null ? (
            <p>O total de conteúdos está indisponível no momento.</p>
          ) : (
            <p>
              <strong>{new Intl.NumberFormat("pt-BR").format(total)}</strong>
              <span> conteúdos publicados no TabNews</span>
            </p>
          )}
        </div>
        <a className="official-link" href="https://www.tabnews.com.br/">
          Visitar o TabNews oficial <span aria-hidden="true">↗</span>
        </a>
      </section>
    </main>
  );
}
