export default function StatCard({ label, value }) {
  return (
    <article className="card stat-card">
      <p>{label}</p>
      <strong>{value}</strong>
    </article>
  );
}
