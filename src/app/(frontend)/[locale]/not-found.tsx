import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-shell error-page">
      <span className="error-code">404</span>
      <div>
        <span className="eyebrow">Sayfa bulunamadı</span>
        <h1>Bu yol faydalı bir sisteme çıkmıyor.</h1>
        <p>Sayfa taşınmış, adres eksik ya da bağlantı hatalı olabilir.</p>
        <div className="button-row">
          <Link className="button button--signal" href="/tr">
            Ana sayfaya dön
          </Link>
          <Link className="button" href="/tr/projects">
            Projeleri incele
          </Link>
        </div>
      </div>
    </div>
  );
}
