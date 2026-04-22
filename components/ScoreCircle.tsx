import "./ScoreCircle.css";

const ScoreCircle = () => {
  return (
    <div className="circle-container">
      <div className="circle">
        <span className="score-number">80</span>
        <span className="score-max">/100</span>
      </div>
    </div>
  );
};

export default ScoreCircle;