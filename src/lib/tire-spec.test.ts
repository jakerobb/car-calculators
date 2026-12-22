import {describe, expect, it} from "vitest";
import {TireSpec} from "./tire-spec";

describe("TireSpec", () => {
  it("works out a passenger car size", () => {
    // 275 mm wide, with a sidewall 40% of that: 110 mm, or 4.33 in, above and below a 17 in wheel.
    const tire = TireSpec.fromPassengerCarStandard(275, 40, 17, "Y");
    expect(tire.profileHeightMillimeters).toBeCloseTo(110, 3);
    expect(tire.tireDiameterInches).toBeCloseTo(25.66, 2);
    expect(tire.tireCircumferenceInches).toBeCloseTo(80.62, 2);
  });

  it("works out an inch size, such as 31x10.5R15", () => {
    const tire = TireSpec.fromInchMeasurements(31, 10.5, 15, "S");
    expect(tire.profileHeightInches).toBeCloseTo(8, 5);
    expect(tire.profileHeightPercentage).toBeCloseTo(76.19, 2);
    expect(tire.sectionWidthMillimeters).toBeCloseTo(266.7, 3);
  });

  it("gets the same tire from a metric size as from its measurements", () => {
    const standard = TireSpec.fromPassengerCarStandard(275, 40, 17, "Y");
    const metric = TireSpec.fromMetricMeasurements(275, standard.tireDiameterMillimeters!, 17, "Y");
    expect(metric.profileHeightPercentage).toBeCloseTo(40, 5);
    expect(metric.tireCircumferenceInches).toBeCloseTo(standard.tireCircumferenceInches!, 5);
  });

  it("copies without sharing anything", () => {
    const original = TireSpec.fromPassengerCarStandard(275, 40, 17, "Y");
    const copy = TireSpec.copy(original, {wheelDiameterInches: 18});
    expect(copy.tireDiameterInches).toBeCloseTo(26.66, 2);
    expect(original.wheelDiameterInches).toBe(17);
  });
});
