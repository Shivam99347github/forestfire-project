export default function CAView({ simulation }) {
  return (
    <div className="grid">
      {simulation.flat().map((cell, idx) => (
        <div
          key={idx}
          className={
            cell === 0 ? "cell-empty" : cell === 1 ? "cell-tree" : "cell-burning"
          }
        />
      ))}
    </div>
  );
}
