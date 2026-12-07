import { Star, ArrowUpRight } from "lucide-react";

export default function TrainerCard({ trainer, onSelect }) {
  return (
    <article className="trainer-card">
      <div className="trainer-photo">
        <img src={trainer.image} alt={trainer.name} />
        <span className="rating"><Star size={14} fill="currentColor" /> {trainer.rating}</span>
      </div>
      <div className="trainer-info">
        <span className="trainer-specialty">{trainer.specialty}</span>
        <h3>{trainer.name}</h3>
        <div className="trainer-bottom">
          <span>{trainer.experience}</span>
          <button className="round-arrow" onClick={() => onSelect(trainer)} aria-label={`${trainer.name} haqida`}><ArrowUpRight size={18} /></button>
        </div>
      </div>
    </article>
  );
}