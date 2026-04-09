import PadelCourt from "./PadelCourt";
import { courtLiveData } from "@/data/courts";

export default function CourtGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 lg:gap-6">
      {courtLiveData.map((data, i) => (
        <PadelCourt key={data.courtId} data={data} delay={i * 80} />
      ))}
    </div>
  );
}
