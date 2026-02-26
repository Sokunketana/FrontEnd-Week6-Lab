export default function Statistic({ average, min, max }) {
  return (
    <div className="mx-2 mt-3 mb-2 rounded-xl bg-white px-4 py-2 text-[black]">
      <div className="grid grid-cols-3 text-center">
        <div>
          <p className="statistic-item">Average</p>
          <p className="text-3xl">{average.toFixed(0)}</p>
        </div>
        <div>
          <p className="statistic-item">Min</p>
          <p className="text-3xl">{min}</p>
        </div>
        <div>
          <p className="statistic-item">Max</p>
          <p className="text-3xl">{max}</p>
        </div>
      </div>
    </div>
  );
}
