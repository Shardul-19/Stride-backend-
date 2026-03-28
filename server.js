<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<meta name="viewport" content="width=device-width, initial-scale=1.0"/>
<title>Stride Engineering — Industrial Components</title>
<link rel="preconnect" href="https://fonts.googleapis.com"/>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&family=Barlow:wght@300;400;500&display=swap" rel="stylesheet"/>
<style>
  /* ─── Reset & Base ─────────────────────────── */
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --orange: #E8520A;
    --orange-dim: #b33e06;
    --steel: #1a1f26;
    --steel-mid: #252c35;
    --steel-light: #323b47;
    --gold: #c9a14a;
    --text: #dde3ec;
    --text-muted: #8a9ab5;
    --white: #f4f7fb;
    --radius: 4px;
    --transition: 0.25s cubic-bezier(.4,0,.2,1);
  }
  html { scroll-behavior: smooth; }
  body {
    font-family: 'Barlow', sans-serif;
    background: var(--steel);
    color: var(--text);
    line-height: 1.6;
    overflow-x: hidden;
  }

  /* ─── Scrollbar ──────────────────────────────── */
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: var(--steel); }
  ::-webkit-scrollbar-thumb { background: var(--orange); border-radius: 3px; }

  /* ─── Nav ────────────────────────────────────── */
  nav {
    position: fixed; top: 0; width: 100%; z-index: 100;
    background: rgba(22,27,34,0.95);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid rgba(232,82,10,0.2);
    display: flex; align-items: center; justify-content: space-between;
    padding: 0 2rem; height: 64px;
  }
  .nav-brand {
    font-family: 'Barlow Condensed', sans-serif;
    font-weight: 900; font-size: 1.4rem; letter-spacing: 2px;
    color: var(--white); text-decoration: none;
  }
  .nav-brand span { color: var(--orange); }
  .nav-links { display: flex; gap: 2rem; list-style: none; }
  .nav-links a {
    font-size: 0.82rem; font-weight: 500; letter-spacing: 1.5px;
    text-transform: uppercase; color: var(--text-muted); text-decoration: none;
    transition: color var(--transition);
  }
  .nav-links a:hover { color: var(--orange); }
  .nav-cta {
    background: var(--orange); color: white;
    padding: 0.45rem 1.2rem; border: none; border-radius: var(--radius);
    font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
    font-size: 0.85rem; letter-spacing: 1.5px; text-transform: uppercase;
    cursor: pointer; text-decoration: none; transition: background var(--transition);
  }
  .nav-cta:hover { background: var(--orange-dim); }

  /* ─── Hero ───────────────────────────────────── */
  #home {
    min-height: 100vh;
    background: linear-gradient(135deg, #0d1117 0%, #1a1f26 50%, #1c1408 100%);
    display: flex; align-items: center; justify-content: center;
    position: relative; overflow: hidden; padding-top: 64px;
  }
  .hero-grid {
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(232,82,10,0.07) 1px, transparent 1px),
      linear-gradient(90deg, rgba(232,82,10,0.07) 1px, transparent 1px);
    background-size: 60px 60px;
    mask-image: radial-gradient(ellipse at center, black 40%, transparent 80%);
  }
  .hero-content { position: relative; text-align: center; max-width: 860px; padding: 2rem; }
  .hero-badge {
    display: inline-flex; align-items: center; gap: 0.5rem;
    background: rgba(232,82,10,0.1); border: 1px solid rgba(232,82,10,0.3);
    padding: 0.3rem 1rem; border-radius: 20px;
    font-size: 0.78rem; letter-spacing: 2px; text-transform: uppercase;
    color: var(--orange); margin-bottom: 1.5rem;
  }
  .hero-badge::before { content: '●'; font-size: 0.5rem; animation: pulse 2s infinite; }
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
  h1 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(2.8rem, 7vw, 5.5rem);
    font-weight: 900; line-height: 0.95;
    text-transform: uppercase; letter-spacing: -1px;
    color: var(--white); margin-bottom: 1.2rem;
  }
  h1 em { color: var(--orange); font-style: normal; }
  .hero-sub {
    font-size: 1.05rem; color: var(--text-muted); max-width: 500px;
    margin: 0 auto 2.5rem;
  }
  .hero-btns { display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap; }
  .btn-primary {
    background: var(--orange); color: white;
    padding: 0.85rem 2rem; border: none; border-radius: var(--radius);
    font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
    font-size: 1rem; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; text-decoration: none; transition: all var(--transition);
  }
  .btn-primary:hover { background: var(--orange-dim); transform: translateY(-2px); }
  .btn-outline {
    background: transparent; color: var(--white);
    padding: 0.85rem 2rem; border: 1px solid rgba(255,255,255,0.2); border-radius: var(--radius);
    font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
    font-size: 1rem; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; text-decoration: none; transition: all var(--transition);
  }
  .btn-outline:hover { border-color: var(--orange); color: var(--orange); }
  .hero-stats {
    display: flex; justify-content: center; gap: 3rem;
    margin-top: 4rem; padding-top: 2rem;
    border-top: 1px solid rgba(255,255,255,0.08);
  }
  .hero-stat { text-align: center; }
  .hero-stat strong {
    display: block;
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 2rem; font-weight: 900; color: var(--orange);
  }
  .hero-stat span { font-size: 0.78rem; color: var(--text-muted); letter-spacing: 1px; text-transform: uppercase; }

  /* ─── Section commons ──────────────────────── */
  section { padding: 6rem 2rem; }
  .section-label {
    font-size: 0.72rem; letter-spacing: 3px; text-transform: uppercase;
    color: var(--orange); font-weight: 600; margin-bottom: 0.5rem;
  }
  .section-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: clamp(2rem, 4vw, 3rem); font-weight: 900;
    text-transform: uppercase; color: var(--white); line-height: 1;
    margin-bottom: 1rem;
  }
  .section-sub { color: var(--text-muted); max-width: 520px; font-size: 0.95rem; }
  .container { max-width: 1200px; margin: 0 auto; }

  /* ─── About ─────────────────────────────────── */
  #about { background: var(--steel-mid); }
  .about-grid {
    display: grid; grid-template-columns: 1fr 1fr;
    gap: 4rem; align-items: center;
  }
  .about-img {
    position: relative; border-radius: var(--radius);
    overflow: hidden; aspect-ratio: 4/3;
  }
  .about-img img { width: 100%; height: 100%; object-fit: cover; }
  .about-img::after {
    content: ''; position: absolute; inset: 0;
    border: 2px solid var(--orange); border-radius: var(--radius);
    transform: translate(12px, 12px); z-index: -1;
  }
  .kv-list { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2rem; }
  .kv-item {
    background: var(--steel-light); padding: 1.2rem;
    border-radius: var(--radius); border-left: 3px solid var(--orange);
  }
  .kv-item strong {
    display: block; font-family: 'Barlow Condensed', sans-serif;
    font-size: 1.5rem; font-weight: 900; color: var(--orange);
  }
  .kv-item span { font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: 1px; }

  /* ─── Products ──────────────────────────────── */
  #products { background: var(--steel); }
  .products-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 1.5rem; margin-top: 3rem;
  }
  .product-card {
    background: var(--steel-mid); border-radius: var(--radius);
    overflow: hidden; cursor: pointer;
    border: 1px solid rgba(255,255,255,0.05);
    transition: all var(--transition);
    position: relative;
  }
  .product-card:hover {
    transform: translateY(-6px);
    border-color: rgba(232,82,10,0.4);
    box-shadow: 0 20px 40px rgba(0,0,0,0.4);
  }
  .product-img-wrap { position: relative; overflow: hidden; aspect-ratio: 16/10; }
  .product-img-wrap img {
    width: 100%; height: 100%; object-fit: cover;
    transition: transform 0.5s ease;
  }
  .product-card:hover .product-img-wrap img { transform: scale(1.08); }
  .product-cat {
    position: absolute; top: 0.8rem; left: 0.8rem;
    background: rgba(232,82,10,0.9); color: white;
    font-size: 0.65rem; letter-spacing: 1.5px; text-transform: uppercase;
    font-weight: 600; padding: 0.2rem 0.6rem; border-radius: 2px;
  }
  .product-info { padding: 1.4rem; }
  .product-info h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 1.25rem; font-weight: 700; text-transform: uppercase;
    color: var(--white); margin-bottom: 0.4rem;
  }
  .product-info p { font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.5; }
  .product-footer {
    display: flex; justify-content: space-between; align-items: center;
  }
  .btn-view-more {
    background: transparent; border: 1px solid rgba(232,82,10,0.4);
    color: var(--orange); padding: 0.45rem 1rem; border-radius: var(--radius);
    font-size: 0.78rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;
    cursor: pointer; transition: all var(--transition);
  }
  .btn-view-more:hover { background: var(--orange); color: white; }
  .btn-quote-small {
    background: var(--orange); color: white;
    border: none; padding: 0.45rem 1rem; border-radius: var(--radius);
    font-size: 0.78rem; font-weight: 600; letter-spacing: 1px; text-transform: uppercase;
    cursor: pointer; transition: background var(--transition);
  }
  .btn-quote-small:hover { background: var(--orange-dim); }

  /* ─── Gallery ──────────────────────────────── */
  #gallery { background: var(--steel-mid); }
  .gallery-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem; margin-top: 3rem;
  }
  .gallery-item { position: relative; overflow: hidden; border-radius: var(--radius); aspect-ratio: 4/3; }
  .gallery-item img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.5s ease; }
  .gallery-item:hover img { transform: scale(1.1); }
  .gallery-item .gallery-overlay {
    position: absolute; inset: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%);
    display: flex; align-items: flex-end; padding: 1rem;
    opacity: 0; transition: opacity var(--transition);
  }
  .gallery-item:hover .gallery-overlay { opacity: 1; }
  .gallery-overlay span {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 1rem; font-weight: 700; text-transform: uppercase;
    letter-spacing: 1px; color: white;
  }

  /* ─── Quote Form ────────────────────────────── */
  #quote { background: var(--steel); }
  .quote-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 3rem; }
  .form-group { margin-bottom: 1.2rem; }
  .form-group label {
    display: block; font-size: 0.75rem; letter-spacing: 1.5px;
    text-transform: uppercase; color: var(--text-muted); margin-bottom: 0.5rem;
  }
  .form-group input,
  .form-group select,
  .form-group textarea {
    width: 100%; background: var(--steel-light);
    border: 1px solid rgba(255,255,255,0.08); border-radius: var(--radius);
    padding: 0.75rem 1rem; color: var(--white);
    font-family: 'Barlow', sans-serif; font-size: 0.9rem;
    transition: border-color var(--transition);
  }
  .form-group input:focus,
  .form-group select:focus,
  .form-group textarea:focus {
    outline: none; border-color: var(--orange);
  }
  .form-group select { cursor: pointer; }
  .form-group select option { background: var(--steel-mid); }
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
  .quote-side { display: flex; flex-direction: column; gap: 1.5rem; }
  .quote-why {
    background: var(--steel-mid); padding: 2rem; border-radius: var(--radius);
    border-left: 3px solid var(--orange);
  }
  .quote-why h3 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 1.3rem; font-weight: 700; text-transform: uppercase; color: var(--white);
    margin-bottom: 1rem;
  }
  .why-item {
    display: flex; gap: 0.8rem; align-items: flex-start;
    margin-bottom: 0.8rem;
  }
  .why-icon { color: var(--orange); font-size: 1.1rem; margin-top: 0.1rem; flex-shrink: 0; }
  .why-item p { font-size: 0.88rem; color: var(--text-muted); }
  .why-item strong { color: var(--text); }
  .btn-submit {
    width: 100%; background: var(--orange); color: white;
    border: none; padding: 1rem 2rem; border-radius: var(--radius);
    font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
    font-size: 1.1rem; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; transition: all var(--transition);
  }
  .btn-submit:hover { background: var(--orange-dim); }
  .btn-submit:disabled { opacity: 0.5; cursor: not-allowed; }

  /* ─── Contact ───────────────────────────────── */
  #contact { background: var(--steel-mid); }
  .contact-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 4rem; margin-top: 3rem; }
  .contact-info-list { display: flex; flex-direction: column; gap: 1.5rem; }
  .contact-info-item { display: flex; gap: 1rem; align-items: flex-start; }
  .contact-icon {
    width: 44px; height: 44px; background: rgba(232,82,10,0.1);
    border: 1px solid rgba(232,82,10,0.3); border-radius: var(--radius);
    display: flex; align-items: center; justify-content: center;
    font-size: 1.1rem; flex-shrink: 0;
  }
  .contact-info-item h4 {
    font-size: 0.75rem; letter-spacing: 1.5px; text-transform: uppercase;
    color: var(--text-muted); margin-bottom: 0.25rem;
  }
  .contact-info-item p { color: var(--text); font-size: 0.95rem; }

  /* ─── Footer ─────────────────────────────────── */
  footer {
    background: #0d1117; padding: 3rem 2rem;
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .footer-inner {
    max-width: 1200px; margin: 0 auto;
    display: flex; flex-wrap: wrap; justify-content: space-between; gap: 2rem;
  }
  .footer-brand p { font-size: 0.85rem; color: var(--text-muted); max-width: 280px; margin-top: 0.5rem; }
  .footer-col h4 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase;
    color: var(--orange); margin-bottom: 1rem;
  }
  .footer-col ul { list-style: none; }
  .footer-col ul li { margin-bottom: 0.5rem; }
  .footer-col ul a {
    color: var(--text-muted); text-decoration: none; font-size: 0.88rem;
    transition: color var(--transition);
  }
  .footer-col ul a:hover { color: var(--orange); }
  .footer-bottom {
    max-width: 1200px; margin: 2rem auto 0;
    padding-top: 1.5rem; border-top: 1px solid rgba(255,255,255,0.06);
    text-align: center; font-size: 0.8rem; color: var(--text-muted);
  }

  /* ─── Toast ─────────────────────────────────── */
  .toast {
    position: fixed; bottom: 2rem; right: 2rem;
    background: #1e2a1e; border: 1px solid #2e5c2e;
    color: #7dcc7d; padding: 1rem 1.5rem; border-radius: var(--radius);
    font-size: 0.88rem; z-index: 9999; transform: translateY(100px);
    opacity: 0; transition: all 0.3s ease;
    display: flex; gap: 0.6rem; align-items: center;
  }
  .toast.error { background: #2a1e1e; border-color: #5c2e2e; color: #cc7d7d; }
  .toast.show { transform: translateY(0); opacity: 1; }

  /* ─── PRODUCT MODAL ──────────────────────────── */
  .modal-overlay {
    position: fixed; inset: 0; z-index: 500;
    background: rgba(0,0,0,0.85); backdrop-filter: blur(6px);
    display: flex; align-items: center; justify-content: center;
    padding: 1rem; opacity: 0; pointer-events: none;
    transition: opacity 0.3s ease;
  }
  .modal-overlay.open { opacity: 1; pointer-events: all; }
  .modal {
    background: var(--steel-mid); border-radius: 8px;
    width: 100%; max-width: 900px; max-height: 90vh;
    overflow-y: auto; position: relative;
    border: 1px solid rgba(232,82,10,0.2);
    transform: translateY(30px) scale(0.97);
    transition: transform 0.3s ease;
  }
  .modal-overlay.open .modal { transform: translateY(0) scale(1); }
  .modal-close {
    position: sticky; top: 1rem; left: 100%;
    width: 36px; height: 36px; border-radius: 50%;
    background: rgba(0,0,0,0.5); border: 1px solid rgba(255,255,255,0.15);
    color: var(--text); font-size: 1.2rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center;
    z-index: 10; margin: 1rem 1rem -2rem auto;
    transition: background var(--transition);
  }
  .modal-close:hover { background: var(--orange); border-color: var(--orange); }
  .modal-hero { position: relative; height: 280px; overflow: hidden; }
  .modal-hero img { width: 100%; height: 100%; object-fit: cover; }
  .modal-hero::after {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(to bottom, transparent 40%, var(--steel-mid));
  }
  .modal-hero-badge {
    position: absolute; top: 1rem; left: 1.5rem; z-index: 2;
    background: var(--orange); color: white;
    font-size: 0.7rem; letter-spacing: 2px; text-transform: uppercase;
    font-weight: 700; padding: 0.25rem 0.7rem; border-radius: 2px;
  }
  .modal-body { padding: 2rem; }
  .modal-title {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 2rem; font-weight: 900; text-transform: uppercase;
    color: var(--white); margin-bottom: 0.3rem;
  }
  .modal-tagline { color: var(--orange); font-size: 0.95rem; margin-bottom: 1.2rem; }
  .modal-desc { color: var(--text-muted); font-size: 0.92rem; line-height: 1.7; margin-bottom: 2rem; }
  .modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem; }
  .modal-section h4 {
    font-family: 'Barlow Condensed', sans-serif;
    font-size: 0.85rem; letter-spacing: 2px; text-transform: uppercase;
    color: var(--orange); margin-bottom: 0.8rem;
    padding-bottom: 0.5rem; border-bottom: 1px solid rgba(232,82,10,0.2);
  }
  .spec-row {
    display: flex; justify-content: space-between;
    padding: 0.4rem 0; border-bottom: 1px solid rgba(255,255,255,0.05);
    font-size: 0.85rem;
  }
  .spec-row .spec-label { color: var(--text-muted); }
  .spec-row .spec-value { color: var(--white); font-weight: 500; text-align: right; max-width: 55%; }
  .app-tags { display: flex; flex-wrap: wrap; gap: 0.4rem; }
  .app-tag {
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.1);
    padding: 0.25rem 0.6rem; border-radius: 3px;
    font-size: 0.78rem; color: var(--text-muted);
  }
  .modal-meta { display: flex; gap: 2rem; margin-bottom: 2rem; }
  .modal-meta-item { display: flex; flex-direction: column; gap: 0.2rem; }
  .modal-meta-item span:first-child { font-size: 0.7rem; text-transform: uppercase; letter-spacing: 1.5px; color: var(--text-muted); }
  .modal-meta-item span:last-child { font-weight: 600; color: var(--gold); font-size: 0.92rem; }
  .modal-footer {
    display: flex; gap: 1rem; padding-top: 1.5rem;
    border-top: 1px solid rgba(255,255,255,0.06);
  }
  .btn-modal-quote {
    flex: 1; background: var(--orange); color: white;
    border: none; padding: 0.9rem; border-radius: var(--radius);
    font-family: 'Barlow Condensed', sans-serif; font-weight: 700;
    font-size: 1rem; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; transition: background var(--transition);
  }
  .btn-modal-quote:hover { background: var(--orange-dim); }
  .btn-modal-close {
    background: transparent; color: var(--text-muted);
    border: 1px solid rgba(255,255,255,0.1); padding: 0.9rem 1.5rem;
    border-radius: var(--radius); cursor: pointer;
    font-size: 0.85rem; letter-spacing: 1px; text-transform: uppercase;
    transition: all var(--transition);
  }
  .btn-modal-close:hover { border-color: var(--orange); color: var(--orange); }
  .modal-loading {
    display: flex; flex-direction: column; align-items: center;
    justify-content: center; min-height: 300px; gap: 1rem;
  }
  .spinner {
    width: 40px; height: 40px;
    border: 3px solid rgba(232,82,10,0.2);
    border-top-color: var(--orange);
    border-radius: 50%; animation: spin 0.8s linear infinite;
  }
  @keyframes spin { to { transform: rotate(360deg); } }

  /* ─── Responsive ─────────────────────────────── */
  @media (max-width: 768px) {
    .nav-links { display: none; }
    .about-grid, .quote-grid, .contact-grid, .modal-grid { grid-template-columns: 1fr; }
    .gallery-grid { grid-template-columns: repeat(2, 1fr); }
    .form-row { grid-template-columns: 1fr; }
    .hero-stats { flex-wrap: wrap; gap: 1.5rem; }
    .kv-list { grid-template-columns: 1fr; }
    .modal-meta { flex-wrap: wrap; gap: 1rem; }
    .modal-footer { flex-direction: column; }
  }
</style>
</head>
<body>

<!-- ─── NAV ─────────────────────────────────────── -->
<nav>
  <a class="nav-brand" href="#home">STRIDE <span>ENG.</span></a>
  <ul class="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#products">Products</a></li>
    <li><a href="#gallery">Gallery</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
  <a class="nav-cta" href="#quote">Get Quote</a>
</nav>

<!-- ─── HERO ─────────────────────────────────────── -->
<section id="home">
  <div class="hero-grid"></div>
  <div class="hero-content">
    <div class="hero-badge">GST Verified · Pune, Maharashtra</div>
    <h1>Industrial<br/><em>Components</em><br/>Crafted Right</h1>
    <p class="hero-sub">Specializing in Steel Casting, Pulleys, Shafts &amp; Compressor Spare Parts for industries that demand nothing but the best.</p>
    <div class="hero-btns">
      <a class="btn-primary" href="#products">View Products</a>
      <a class="btn-outline" href="#quote">Request Quote</a>
    </div>
    <div class="hero-stats">
      <div class="hero-stat"><strong>6 – 40L</strong><span>Annual Turnover</span></div>
      <div class="hero-stat"><strong>6+</strong><span>Product Lines</span></div>
      <div class="hero-stat"><strong>GST</strong><span>Verified Manufacturer</span></div>
    </div>
  </div>
</section>

<!-- ─── ABOUT ─────────────────────────────────────── -->
<section id="about">
  <div class="container">
    <div class="about-grid">
      <div class="about-img">
        <img src="https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?w=600&h=450&fit=crop&q=80" alt="Manufacturing"/>
      </div>
      <div>
        <p class="section-label">About Us</p>
        <h2 class="section-title">Your Trusted<br/>Manufacturing Partner</h2>
        <p class="section-sub">Stride Engineering is a leading manufacturer of elevator diverter pulleys, shafts &amp; shaft key castings based in Pune, Maharashtra. We specialize in high-quality industrial components serving diverse industries across India.</p>
        <div class="kv-list">
          <div class="kv-item"><strong>Manufacturer</strong><span>Nature of Business</span></div>
          <div class="kv-item"><strong>Proprietorship</strong><span>Legal Status</span></div>
          <div class="kv-item"><strong>6 – 40 L</strong><span>Annual Turnover</span></div>
          <div class="kv-item"><strong>GST ✓</strong><span>27AADPR5364G1ZB</span></div>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ─── PRODUCTS ───────────────────────────────────── -->
<section id="products">
  <div class="container">
    <p class="section-label">Our Products</p>
    <h2 class="section-title">High-Quality<br/>Manufacturing Solutions</h2>
    <p class="section-sub">Click any product to see full specifications, applications, and ordering info.</p>
    <div class="products-grid" id="productsGrid">
      <!-- Filled by JS -->
      <div style="color:var(--text-muted);padding:2rem">Loading products…</div>
    </div>
  </div>
</section>

<!-- ─── GALLERY ────────────────────────────────────── -->
<section id="gallery">
  <div class="container">
    <p class="section-label">Gallery</p>
    <h2 class="section-title">Manufacturing<br/>Excellence</h2>
    <div class="gallery-grid">
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1565106430482-8f6e74349ca1?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Steel Casting</span></div></div>
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1581092918484-8313e1f7e8d3?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Flywheel Manufacturing</span></div></div>
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Heavy Duty Pulleys</span></div></div>
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1513828583688-c52646db42da?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Shaft Manufacturing</span></div></div>
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Compressor Components</span></div></div>
      <div class="gallery-item"><img src="https://images.unsplash.com/photo-1599551503011-b32d67f41c50?w=600&h=400&fit=crop&q=80" alt=""/><div class="gallery-overlay"><span>Quality Inspection</span></div></div>
    </div>
  </div>
</section>

<!-- ─── QUOTE ──────────────────────────────────────── -->
<section id="quote">
  <div class="container">
    <p class="section-label">Request a Quote</p>
    <h2 class="section-title">Get Customized<br/>Pricing</h2>
    <div class="quote-grid">
      <form id="quoteForm">
        <div class="form-row">
          <div class="form-group"><label>Full Name *</label><input type="text" name="name" required placeholder="Your name"/></div>
          <div class="form-group"><label>Email *</label><input type="email" name="email" required placeholder="you@company.com"/></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Phone *</label><input type="tel" name="phone" required placeholder="+91 98765 43210"/></div>
          <div class="form-group"><label>Company</label><input type="text" name="company" placeholder="Your company"/></div>
        </div>
        <div class="form-row">
          <div class="form-group">
            <label>Product Category *</label>
            <select name="product" required id="quoteProduct">
              <option value="">Select a product</option>
              <option>JCL 316 Stainless Steel Casting</option>
              <option>FLYWHEEL</option>
              <option>Heavy Duty Pulley</option>
              <option>Shaft & Shaft Key</option>
              <option>Compressor Spare Parts</option>
              <option>CI Mold Casting</option>
              <option>Other</option>
            </select>
          </div>
          <div class="form-group"><label>Quantity</label><input type="text" name="quantity" placeholder="e.g. 50 units"/></div>
        </div>
        <div class="form-group"><label>Specifications & Requirements *</label><textarea name="specifications" rows="4" required placeholder="Describe material grade, dimensions, tolerance, surface finish, end-use…"></textarea></div>
        <div class="form-group"><label>Required By Date</label><input type="date" name="required_by"/></div>
        <button type="submit" class="btn-submit" id="quoteSubmitBtn">Submit Quote Request</button>
      </form>
      <div class="quote-side">
        <div class="quote-why">
          <h3>Why Choose Stride?</h3>
          <div class="why-item"><div class="why-icon">✔</div><p><strong>GST Verified</strong> — registered manufacturer (27AADPR5364G1ZB)</p></div>
          <div class="why-item"><div class="why-icon">✔</div><p><strong>Fast Turnaround</strong> — competitive lead times for most product categories</p></div>
          <div class="why-item"><div class="why-icon">✔</div><p><strong>Custom Solutions</strong> — we accommodate non-standard dimensions and alloys</p></div>
          <div class="why-item"><div class="why-icon">✔</div><p><strong>Quality Inspection</strong> — 100% dimensional and hardness testing before dispatch</p></div>
          <div class="why-item"><div class="why-icon">✔</div><p><strong>Pune-based</strong> — strategic location for logistics across Maharashtra and India</p></div>
        </div>
        <div class="quote-why" style="border-left-color:var(--gold);">
          <h3 style="color:var(--gold)">Response Time</h3>
          <p style="color:var(--text-muted);font-size:0.88rem">We typically respond to all quote requests within <strong style="color:var(--white)">24 business hours</strong>. For urgent requirements, mention it in the specifications field.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ─── CONTACT ────────────────────────────────────── -->
<section id="contact">
  <div class="container">
    <p class="section-label">Contact Us</p>
    <h2 class="section-title">Get In Touch</h2>
    <div class="contact-grid">
      <div class="contact-info-list">
        <div class="contact-info-item">
          <div class="contact-icon">📍</div>
          <div><h4>Address</h4><p>Pune, Maharashtra, India</p></div>
        </div>
        <div class="contact-info-item">
          <div class="contact-icon">📧</div>
          <div><h4>Email</h4><p>info@strideengineering.com</p></div>
        </div>
        <div class="contact-info-item">
          <div class="contact-icon">🏢</div>
          <div><h4>GST Number</h4><p>27AADPR5364G1ZB</p></div>
        </div>
        <div class="contact-info-item">
          <div class="contact-icon">⏰</div>
          <div><h4>Business Hours</h4><p>Mon – Sat: 9:00 AM – 6:00 PM</p></div>
        </div>
      </div>
      <form id="contactForm">
        <div class="form-row">
          <div class="form-group"><label>Name *</label><input type="text" name="name" required placeholder="Your name"/></div>
          <div class="form-group"><label>Email *</label><input type="email" name="email" required placeholder="you@company.com"/></div>
        </div>
        <div class="form-row">
          <div class="form-group"><label>Phone</label><input type="tel" name="phone" placeholder="+91 ..."/></div>
          <div class="form-group"><label>Subject *</label><input type="text" name="subject" required placeholder="Inquiry about…"/></div>
        </div>
        <div class="form-group"><label>Message *</label><textarea name="message" rows="5" required placeholder="Your message…"></textarea></div>
        <button type="submit" class="btn-submit" id="contactSubmitBtn">Send Message</button>
      </form>
    </div>
  </div>
</section>

<!-- ─── FOOTER ─────────────────────────────────────── -->
<footer>
  <div class="footer-inner">
    <div class="footer-brand">
      <div class="nav-brand" style="font-size:1.2rem">STRIDE <span style="color:var(--orange)">ENG.</span></div>
      <p>Excellence in manufacturing industrial components. Your trusted partner for quality castings, pulleys, shafts, and compressor spare parts.</p>
    </div>
    <div class="footer-col">
      <h4>Quick Links</h4>
      <ul>
        <li><a href="#home">Home</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#products">Products</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Products</h4>
      <ul>
        <li><a href="#products">Steel Casting</a></li>
        <li><a href="#products">Flywheel</a></li>
        <li><a href="#products">Heavy Duty Pulley</a></li>
        <li><a href="#products">Shaft & Shaft Key</a></li>
        <li><a href="#products">Compressor Spare Parts</a></li>
        <li><a href="#products">CI Mold Casting</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="#">Pune, Maharashtra</a></li>
        <li><a href="mailto:info@strideengineering.com">info@strideengineering.com</a></li>
        <li><a href="#">GST: 27AADPR5364G1ZB</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">© 2024 Stride Engineering. All rights reserved.</div>
</footer>

<!-- ─── PRODUCT MODAL ──────────────────────────────── -->
<div class="modal-overlay" id="productModal" role="dialog" aria-modal="true">
  <div class="modal" id="modalContent">
    <div class="modal-loading">
      <div class="spinner"></div>
      <p style="color:var(--text-muted);font-size:0.85rem">Loading product details…</p>
    </div>
  </div>
</div>

<!-- ─── TOAST ───────────────────────────────────────── -->
<div class="toast" id="toast"></div>

<script>
  // ─── Config ────────────────────────────────────────
  const API = ''; // Same origin. Change to 'http://localhost:3001' if serving separately

  // ─── Toast ─────────────────────────────────────────
  function showToast(msg, type = 'success') {
    const t = document.getElementById('toast');
    t.textContent = (type === 'success' ? '✅ ' : '❌ ') + msg;
    t.className = `toast ${type} show`;
    setTimeout(() => { t.className = 'toast'; }, 4000);
  }

  // ─── Products ────────────────────────────────────────
  async function loadProducts() {
    const grid = document.getElementById('productsGrid');
    try {
      const res = await fetch(`${API}/api/products`);
      const { data } = await res.json();
      grid.innerHTML = data.map(p => `
        <div class="product-card" data-id="${p.id}" onclick="openModal('${p.id}')">
          <div class="product-img-wrap">
            <img src="${p.image}" alt="${p.name}" loading="lazy"/>
            <span class="product-cat">${p.category}</span>
          </div>
          <div class="product-info">
            <h3>${p.name}</h3>
            <p>${p.tagline}</p>
            <div class="product-footer">
              <button class="btn-view-more" onclick="event.stopPropagation();openModal('${p.id}')">View Details</button>
              <button class="btn-quote-small" onclick="event.stopPropagation();setQuoteProduct('${p.name}')">Get Quote</button>
            </div>
          </div>
        </div>
      `).join('');
    } catch(e) {
      grid.innerHTML = `<p style="color:var(--text-muted)">Could not load products. Make sure the backend server is running.</p>`;
    }
  }

  function setQuoteProduct(name) {
    const sel = document.getElementById('quoteProduct');
    for (let opt of sel.options) {
      if (opt.text.toLowerCase().includes(name.toLowerCase().slice(0, 10))) {
        sel.value = opt.value; break;
      }
    }
    document.getElementById('quote').scrollIntoView({ behavior: 'smooth' });
  }

  // ─── Modal ────────────────────────────────────────
  const overlay = document.getElementById('productModal');
  const modalContent = document.getElementById('modalContent');

  async function openModal(id) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    modalContent.innerHTML = `<div class="modal-loading"><div class="spinner"></div><p style="color:var(--text-muted);font-size:0.85rem">Loading…</p></div>`;

    try {
      const res = await fetch(`${API}/api/products/${id}`);
      const { data: p } = await res.json();
      modalContent.innerHTML = `
        <button class="modal-close" onclick="closeModal()" aria-label="Close">✕</button>
        <div class="modal-hero">
          <img src="${p.image}" alt="${p.name}"/>
          <span class="modal-hero-badge">${p.category}</span>
        </div>
        <div class="modal-body">
          <h2 class="modal-title">${p.name}</h2>
          <p class="modal-tagline">${p.tagline}</p>
          <p class="modal-desc">${p.description}</p>
          <div class="modal-meta">
            <div class="modal-meta-item"><span>Lead Time</span><span>⏱ ${p.leadTime}</span></div>
            <div class="modal-meta-item"><span>Min. Order</span><span>📦 ${p.moq}</span></div>
          </div>
          <div class="modal-grid">
            <div class="modal-section">
              <h4>Technical Specifications</h4>
              ${p.specifications.map(s => `
                <div class="spec-row">
                  <span class="spec-label">${s.label}</span>
                  <span class="spec-value">${s.value}</span>
                </div>
              `).join('')}
            </div>
            <div class="modal-section">
              <h4>Applications</h4>
              <div class="app-tags">
                ${p.applications.map(a => `<span class="app-tag">${a}</span>`).join('')}
              </div>
            </div>
          </div>
          <div class="modal-footer">
            <button class="btn-modal-quote" onclick="closeModal();setQuoteProduct('${p.name}')">
              Request a Quote for This Product
            </button>
            <button class="btn-modal-close" onclick="closeModal()">Close</button>
          </div>
        </div>
      `;
    } catch(e) {
      modalContent.innerHTML = `<div class="modal-loading"><p style="color:var(--text-muted)">Failed to load product. Is the backend running?</p><button class="btn-modal-close" onclick="closeModal()" style="margin-top:1rem;padding:0.7rem 1.5rem;border-radius:4px;border:1px solid rgba(255,255,255,0.1);background:transparent;color:var(--text-muted);cursor:pointer">Close</button></div>`;
    }
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // ─── Quote Form ───────────────────────────────────
  document.getElementById('quoteForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = document.getElementById('quoteSubmitBtn');
    btn.disabled = true; btn.textContent = 'Submitting…';
    const fd = new FormData(this);
    const body = Object.fromEntries(fd.entries());
    try {
      const res = await fetch(`${API}/api/quotes`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Quote request submitted! We\'ll get back to you within 24 hours.');
        this.reset();
      } else {
        showToast(data.error || 'Submission failed', 'error');
      }
    } catch(err) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Submit Quote Request';
    }
  });

  // ─── Contact Form ─────────────────────────────────
  document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = document.getElementById('contactSubmitBtn');
    btn.disabled = true; btn.textContent = 'Sending…';
    const fd = new FormData(this);
    const body = Object.fromEntries(fd.entries());
    try {
      const res = await fetch(`${API}/api/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      const data = await res.json();
      if (data.success) {
        showToast('Message sent successfully!');
        this.reset();
      } else {
        showToast(data.error || 'Submission failed', 'error');
      }
    } catch(err) {
      showToast('Network error. Please try again.', 'error');
    } finally {
      btn.disabled = false; btn.textContent = 'Send Message';
    }
  });

  // ─── Init ─────────────────────────────────────────
  loadProducts();
</script>
</body>
</html>
