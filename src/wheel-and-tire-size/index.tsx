import Sets from "@/wheel-and-tire-size/sets";
import {SetsProvider} from "@/wheel-and-tire-size/sets-context";

export function WheelAndTireSizeCalculator() {
  return (
      <SetsProvider>
        <div>
          <Sets />
        </div>
      </SetsProvider>
  );
}
