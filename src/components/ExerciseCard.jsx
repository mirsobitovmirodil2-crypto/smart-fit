import { Clock3, Flame, ArrowUpRight } from "lucide-react";

export default function ExerciseCard({ exercise, onSelect }) {
  return (
    <article className="exercise-card">
      <button className="image-button" onClick={() => onSelect(exercise)} aria-label={`${exercise.title} haqida`}>
        <img src={exercise.image} alt={exercise.title} />
        <span className="category-pill">{exercise.category}</span>
        <span className="image-arrow"><ArrowUpRight size={18} /></span>
      </button>
      <div className="exercise-content">
        <div className="card-topline"><span>{exercise.level}</span><span className="tiny-dot" /></div>
        <h3>{exercise.title}</h3>
        <p>{exercise.description}</p>
        <div className="exercise-meta">
          <span><Clock3 size={15} />{exercise.duration}</span>
          <span><Flame size={15} />{exercise.calories}</span>
        </div>
      </div>
    </article>
  );
}