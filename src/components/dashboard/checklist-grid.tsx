import { checklistGroups } from "@/features/checklist/checklist-data";

export function ChecklistGrid() {
  return (
    <section className="checklist-grid" aria-label="Base project checklist">
      {checklistGroups.map((group, index) => (
        <article className="check-card" key={group.title}>
          <span className="card-index">{String(index + 1).padStart(2, "0")}</span>
          <h3>{group.title}</h3>
          <p>{group.description}</p>
          <ul>
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}
