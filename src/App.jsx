import { useMemo, useState } from "react";
import { Activity, ArrowRight, Bell, Check, ChevronDown, Dumbbell, Menu, Search, Sparkles, Users, X } from "lucide-react";
import ExerciseCard from "./components/ExerciseCard";
import TrainerCard from "./components/TrainerCard";
import { exercises } from "./data/exercises";
import { trainers } from "./data/trainers";

export default function App() {
  const [activeTab, setActiveTab] = useState("exercises");
  const [filter, setFilter] = useState("Barchasi");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [saved, setSaved] = useState([]);

  const categories = ["Barchasi", "Kardio", "Kuch", "Yoga", "Tiklanish"];
  const visibleExercises = useMemo(() => exercises.filter((item) => {
    const matchesCategory = filter === "Barchasi" || item.category === filter;
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) || item.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  }), [filter, search]);

  const closeModal = () => setSelected(null);
  const toggleSaved = (id) => setSaved((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);

  return (
    <div className="app-shell">
      <header className="navbar">
        <a className="brand" href="#home" onClick={() => setActiveTab("exercises")}><span className="brand-mark"><Activity size={21} /></span>smart<span>fit</span></a>
        <nav className={mobileMenu ? "nav-links open" : "nav-links"}>
          <button className={activeTab === "exercises" ? "nav-link active" : "nav-link"} onClick={() => {setActiveTab("exercises");setMobileMenu(false);}}>Mashqlar</button>
          <button className={activeTab === "trainers" ? "nav-link active" : "nav-link"} onClick={() => {setActiveTab("trainers");setMobileMenu(false);}}>Murabbiylar</button>
          <a className="nav-link" href="#about" onClick={() => setMobileMenu(false)}>Biz haqimizda</a>
        </nav>
        <div className="nav-actions"><button className="icon-button" aria-label="Bildirishnomalar"><Bell size={18} /></button><button className="profile-chip"><span className="avatar-small">M</span><span>Profil</span><ChevronDown size={15} /></button></div>
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menyuni ochish">{mobileMenu ? <X /> : <Menu />}</button>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> SOG‘LOM HAYOT SARI BIR QADAM</div>
            <h1>Bugun boshlang.<br /><em>O‘zingizni</em> yangilang.</h1>
            <p>Harakat, kuch va muvozanat — barchasi bir joyda. Maqsadingizga mos mashg‘ulotni tanlang va o‘z sur’atingizda rivojlaning.</p>
            <div className="hero-buttons"><button className="primary-button" onClick={() => {setActiveTab("exercises");document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"});}}>Mashqlarni ko‘rish <ArrowRight size={17} /></button><button className="text-button" onClick={() => {setActiveTab("trainers");document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"});}}>Murabbiylar <ArrowRight size={16} /></button></div>
            <div className="hero-stats"><div><strong>06<span>+</span></strong><small>Mashg‘ulot turi</small></div><i /><div><strong>03</strong><small>Professional murabbiy</small></div><i /><div><strong>100<span>%</span></strong><small>Sizning sur’atingiz</small></div></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrap"><img src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=90" alt="Zamonaviy sport zal" /><div className="image-shade" /></div>
            <div className="floating-card float-top"><span className="float-icon"><Sparkles size={17} /></span><div><b>Yangi maqsadlar</b><small>Har kuni kichik qadam</small></div></div>
            <div className="floating-card float-bottom"><div className="pulse-icon"><Activity size={18} /></div><div><b>Faol hayot</b><small>O‘zingiz uchun vaqt</small></div><span className="live-dot" /></div>
            <div className="hero-number">01 <span>/ 02</span></div>
          </div>
        </section>

        <section className="catalog-section" id="catalog">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> SMARTFIT PLATFORMASI</div><h2>{activeTab === "exercises" ? "O‘zingizga mos mashqni tanlang" : "Sizning murabbiylaringiz"}</h2><p>{activeTab === "exercises" ? "Har bir maqsad uchun o‘ylangan mashg‘ulotlar." : "Tajribali mutaxassislar bilan yangi natijalarga intiling."}</p></div>
            <div className="tab-switch"><button className={activeTab === "exercises" ? "tab active" : "tab"} onClick={() => setActiveTab("exercises")}><Dumbbell size={16} /> Mashqlar</button><button className={activeTab === "trainers" ? "tab active" : "tab"} onClick={() => setActiveTab("trainers")}><Users size={16} /> Murabbiylar</button></div>
          </div>

          {activeTab === "exercises" ? <>
            <div className="catalog-tools"><div className="filters">{categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={filter === category ? "filter active" : "filter"}>{category}</button>)}</div><label className="search-box"><Search size={17} /><input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Mashq qidirish..." /></label></div>
            <div className="exercise-grid">{visibleExercises.map((exercise) => <ExerciseCard key={exercise.id} exercise={exercise} onSelect={setSelected} />)}</div>
            {visibleExercises.length === 0 && <div className="empty-state">Mos mashq topilmadi. Boshqa so‘z bilan qidirib ko‘ring.</div>}
          </> : <div className="trainer-grid">{trainers.map((trainer) => <TrainerCard key={trainer.id} trainer={trainer} onSelect={setSelected} />)}</div>}
        </section>

        <section className="quote-banner" id="about"><div className="quote-symbol">“</div><div><span className="eyebrow">SIZNING YO‘LINGIZ — SIZNING QOIDALARINGIZ</span><h2>Mukammallik emas, <em>izchillik</em> muhim.</h2><p>O‘zingizga vaqt ajrating. Har bir kichik harakat — katta o‘zgarishning boshlanishi.</p></div><div className="quote-decoration"><Activity size={80} /></div></section>
      </main>

      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark"><Activity size={19} /></span>smart<span>fit</span></a><span>© 2026 SmartFit. Sog‘lom hayot sari.</span><a href="#home">Yuqoriga qaytish ↑</a></footer>

      {selected && <div className="modal-backdrop" onClick={closeModal}><div className="detail-modal" onClick={(e) => e.stopPropagation()}><button className="modal-close" onClick={closeModal}><X size={20} /></button><img src={selected.image} alt={selected.title || selected.name} /><div className="modal-body"><span className="eyebrow"><span className="eyebrow-line" /> SMARTFIT</span><h2>{selected.title || selected.name}</h2><p>{selected.description || selected.bio}</p>{selected.duration ? <div className="modal-facts"><span>{selected.duration}</span><span>{selected.level}</span><span>{selected.calories}</span></div> : <div className="modal-facts"><span>{selected.specialty}</span><span>{selected.experience}</span><span>★ {selected.rating}</span></div>}<button className="primary-button modal-action" onClick={() => toggleSaved(selected.id)}>{saved.includes(selected.id) ? <><Check size={17} /> Saqlandi</> : <>Saqlab qo‘yish <ArrowRight size={17} /></>}</button></div></div></div>}
    </div>
  );
}