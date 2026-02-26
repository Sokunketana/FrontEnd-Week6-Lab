import Statistic from "./Statistic";

export default function Score({ courseName, courseResults }) {
  //Calcualte average, min and max score for the statistic component
  const average = courseResults.reduce((acc, result) => acc + result.score, 0) / courseResults.length;
  const min = Math.min(...courseResults.map((result) => result.score));
  const max = Math.max(...courseResults.map((result) => result.score));
  return (
    <>
      <div className="scores">
        <h1>{courseName}</h1>
        <table>
          <thead>
            <tr>
              <th>First name</th>
              <th>Last name</th>
              <th>Score</th>
            </tr>
          </thead>
          <tbody>
            {courseResults.map((result, index) => (
              <tr key={index}>
                <td>{result.firstName}</td>
                <td>{result.lastName}</td>
                <td className={result.score < 50 ? "warning" : ""}>
                  {result.score}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {/* TODO: Add average min and max score */}

        <Statistic average={average} min={min} max={max} />
      </div>
    </>
  );
}
