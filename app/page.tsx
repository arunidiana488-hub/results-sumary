import ResultCard from "../components/ResultCard";
import SummaryItem from "../components/SummaryItem";
import ContinueButton from "../components/ContinueButton";

export default function Home() {
  return (
    <main className="container">
      <div className="card">

        <div className="left">
          <ResultCard />
        </div>

        <div className="right">
          <h3 className="summary-title">Summary</h3>
          <SummaryItem />
          <ContinueButton />
        </div>

      </div>
    </main>
  );
}