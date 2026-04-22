import "./SummaryItem.css";

const SummaryItem = () => {
  return (
    <div>
      <div className="summary-item reaction">
        <div className="summary-left">
          <span className="icon">⚡</span>
          <span className="category">Reaction</span>
        </div>
        <div className="summary-right">
          <span className="score">80</span>
          <span className="total"> / 100</span>
        </div>
      </div>

      <div className="summary-item memory">
        <div className="summary-left">
          <span className="icon">🧠</span>
          <span className="category">Memory</span>
        </div>
        <div className="summary-right">
          <span className="score">92</span>
          <span className="total"> / 100</span>
        </div>
      </div>

      <div className="summary-item verbal">
        <div className="summary-left">
          <span className="icon">💬</span>
          <span className="category">Verbal</span>
        </div>
        <div className="summary-right">
          <span className="score">61</span>
          <span className="total"> / 100</span>
        </div>
      </div>

      <div className="summary-item visual">
        <div className="summary-left">
          <span className="icon">👁️</span>
          <span className="category">Visual</span>
        </div>
        <div className="summary-right">
          <span className="score">73</span>
          <span className="total"> / 100</span>
        </div>
      </div>
    </div>
  );
};

export default SummaryItem;