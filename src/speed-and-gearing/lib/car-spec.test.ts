import {expect, it} from "vitest";
import {CarSpec} from "./car-spec";

const preferences = {rpmInterval: 100, topGearCruiseMph: null, avoidRpm: null} as unknown as Parameters<CarSpec["compute"]>[0];

it("works out speed in each gear", () => {
  const car = CarSpec.copy(CarSpec.presets["LS1 T56 Camaro SS / Trans Am WS6"]);
  const {mphTable} = car.compute(preferences);

  // 6200 rpm / (2.66 x 3.42) = 681.5 wheel rpm; x 80.62 in around, x 60 / 63360 in per mile = 52.0 mph.
  const redline = mphTable[mphTable.length - 1];
  expect(redline.rpm).toBe(6200);
  expect(redline.mphByGear[0].mph).toBeCloseTo(52.0, 1);
  expect(mphTable[0].rpm).toBe(700);
  expect(car.gears![1].shiftFromPreviousGearRpm).toBeCloseTo(6200 * 1.78 / 2.66, 3);
});

it("caps top speed at the tires' speed rating", () => {
  const car = CarSpec.copy(CarSpec.presets["LS1 T56 Camaro SS / Trans Am WS6"]);
  car.compute(preferences);
  expect(car.topSpeed()).toBe(186);
});
