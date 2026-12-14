import Calculator from "./Calculator";
import WorkedComparison from "../../_components/WorkedComparison";

export default function Page() {
  return (
    <>
      <Calculator />
      <WorkedComparison pathname="/holiday-tracker" />
    </>
  );
}
