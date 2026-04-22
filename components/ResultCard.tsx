import "./ResultCard.css";

const ResultCard = () => {
  return (
    <div className="result-card">
      <p className="title">Your Result</p>

      <div className="circle">
        <h1>76</h1>
        <p>of 100</p>
      </div>

      <h2>Great</h2>

      <p className="desc">
        You scored higher than 65% of the people who have taken these tests.
      </p>
    </div>
  );
};

export default ResultCard;