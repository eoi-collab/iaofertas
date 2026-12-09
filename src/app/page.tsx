import Link from "next/link";
import { Music2, Tag, ExternalLink, Clock3, Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";
import type { TikTokPost } from "@/lib/types";

export const revalidate = 60;

async function getPosts(): Promise<TikTokPost[]> {
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("tiktok_posts")
    .select("id, video_id, title, description, cover_image_url, share_url, published_at, category")
    .eq("is_published", true)
    .order("published_at", { ascending: false })
    .limit(60);

  if (error) {
    console.error("No se pudieron cargar las publicaciones:", error.message);
    return [];
  }

  return (data ?? []) as TikTokPost[];
}

function formatDate(value: string | null) {
  if (!value) return "Fecha no disponible";
  return new Intl.DateTimeFormat("es-CL", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

export default async function Home() {
  const posts = await getPosts();
  const categories = ["Todos", "Comida", "Tecnología", "Bancos", "Supermercados", "Mercado Libre", "Otros"];

  return (
    <main>
      <header className="topbar">
        <Link className="brand" href="/" aria-label="IA Ofertas inicio">
          <span className="brand-mark"><Tag size={23} strokeWidth={2.8} /></span>
          <span>IA <b>OFERTAS</b><small>CHILE</small></span>
        </Link>
        <nav className="top-links">
          <a href="#publicaciones">Últimas ofertas</a>
          <a href="#categorias">Categorías</a>
          <a className="social-link" href="https://www.tiktok.com/@iaofertaschile" target="_blank" rel="noreferrer">
            <Music2 size={17} /> TikTok
          </a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15} /> AHORRA CON IA OFERTAS</div>
          <h1>Las ofertas que buscas.<br /><span>Los ahorros que mereces.</span></h1>
          <p>Reunimos los descuentos y promociones que compartimos en nuestras redes para que encuentres tu próxima oportunidad de ahorrar.</p>
          <a className="primary-btn" href="#publicaciones">Ver últimas ofertas <ExternalLink size={16} /></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="discount-orbit orbit-one">%</div>
          <div className="discount-orbit orbit-two">OFERTAS</div>
          <div className="hero-tag"><span>AHORRA</span><strong>MÁS</strong><small>EN CHILE</small></div>
          <div className="hero-spark spark-one">✦</div>
          <div className="hero-spark spark-two">✧</div>
        </div>
      </section>

      <section className="category-section" id="categorias">
        <div className="section-heading">
          <div><span className="eyebrow">EXPLORA</span><h2>Encuentra tu oferta</h2></div>
          <span className="muted">Descuentos de distintas categorías</span>
        </div>
        <div className="category-list">
          {categories.map((category, index) => (
            <a className={`category-chip ${index === 0 ? "active" : ""}`} href="#publicaciones" key={category}>
              {category}
            </a>
          ))}
        </div>
      </section>

      <section className="posts-section" id="publicaciones">
        <div className="section-heading">
          <div><span className="eyebrow">DIRECTO DESDE NUESTRAS REDES</span><h2>Últimas publicaciones</h2></div>
          <a className="text-link" href="https://www.tiktok.com/@iaofertaschile" target="_blank" rel="noreferrer">
            Ver TikTok <ExternalLink size={15} />
          </a>
        </div>

        {posts.length > 0 ? (
          <div className="post-grid">
            {posts.map((post) => (
              <article className="post-card" key={post.video_id}>
                <a className="cover-wrap" href={post.share_url} target="_blank" rel="noreferrer">
                  {post.cover_image_url ? (
                    <img src={post.cover_image_url} alt={post.title || "Publicación de IA Ofertas"} loading="lazy" />
                  ) : (
                    <div className="cover-placeholder"><Tag size={34} /><span>IA OFERTAS</span></div>
                  )}
                  <span className="cover-play"><Music2 size={18} /></span>
                </a>
                <div className="post-content">
                  <div className="post-meta">
                    <span>{post.category || "Ofertas"}</span>
                    <span><Clock3 size={13} />{formatDate(post.published_at)}</span>
                  </div>
                  <h3>{post.title || "Nueva publicación de IA Ofertas"}</h3>
                  <p>{post.description || "Revisa esta publicación y descubre todos los detalles de la promoción."}</p>
                  <a className="post-button" href={post.share_url} target="_blank" rel="noreferrer">
                    Ver publicación <ExternalLink size={15} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-icon"><Music2 size={28} /></div>
            <h3>Pronto verás aquí las publicaciones de IA Ofertas</h3>
            <p>Estamos preparando la conexión con TikTok. Cuando se active la sincronización, tus publicaciones aparecerán automáticamente en este espacio.</p>
            <a className="primary-btn" href="https://www.tiktok.com/@iaofertaschile" target="_blank" rel="noreferrer">
              Visitar TikTok <ExternalLink size={16} />
            </a>
          </div>
        )}
      </section>

      <section className="follow-banner">
        <div>
          <span className="eyebrow">NO TE PIERDAS NINGUNA OFERTA</span>
          <h2>¡Síguenos y ahorra con nosotros!</h2>
          <p>Publicamos oportunidades y descuentos para aprovechar en Chile.</p>
        </div>
        <a className="follow-button" href="https://www.tiktok.com/@iaofertaschile" target="_blank" rel="noreferrer">
          <Music2 size={18} /> Seguir en TikTok
        </a>
      </section>

      <footer className="footer">
        <Link className="brand footer-brand" href="/">
          <span className="brand-mark"><Tag size={20} /></span>
          <span>IA <b>OFERTAS</b><small>CHILE</small></span>
        </Link>
        <p>Ofertas compartidas por IA Ofertas. Verifica siempre las condiciones y vigencia en el comercio antes de comprar.</p>
        <span>© {new Date().getFullYear()} IA Ofertas Chile</span>
      </footer>
    </main>
  );
}
