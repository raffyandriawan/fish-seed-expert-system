/*
 * Rule base for the Fish Seed Health Expert System.
 * Direct port of the original Python CLI (cli/sistem_pakar_bibit_ikan.py).
 * Pure functions, no DOM: usable in the browser (window.Expert) and in Node.
 *
 * Status strings stay in Indonesian on purpose: they are the keys the
 * original program used. The UI translates them for display.
 */
(function (root, factory) {
  if (typeof module === "object" && module.exports) {
    module.exports = factory();
  } else {
    root.Expert = factory();
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const IDEAL_TEMP_MIN = 27;
  const IDEAL_TEMP_MAX = 30;
  const tempIdeal = (t) => t >= IDEAL_TEMP_MIN && t <= IDEAL_TEMP_MAX;

  /**
   * Seed condition.
   * head:    1 pointed, 2 plump
   * agility: 1 agile,   2 sluggish
   * skin:    1 glossy,  2 dull
   * defect:  1 red fin, 2 white snout, 3 none
   * cf*:     certainty weight of each answer (1.0 / 0.8 / 0.5)
   */
  function seedCondition(a) {
    const { head, agility, skin, defect, cfHead, cfAgility, cfSkin, cfDefect } = a;

    if (defect === 1 || defect === 2) {
      return { status: "Tidak Sehat", cf: 0.9 * cfDefect, rule: "B1" };
    }
    if (skin === 2) {
      return { status: "Tidak Sehat", cf: 0.8 * cfSkin, rule: "B2" };
    }
    if (head === 2 && skin === 1 && defect === 3) {
      return {
        status: "Sehat",
        cf: 0.85 * Math.min(cfHead, cfSkin, cfDefect),
        rule: "B3",
      };
    }
    if (head === 1 && agility === 1 && skin === 1 && defect === 3) {
      return {
        status: "Sehat",
        cf: 0.9 * Math.min(cfHead, cfAgility, cfSkin, cfDefect),
        rule: "B4",
      };
    }
    if (head === 1 && agility === 2 && skin === 1 && defect === 3) {
      return {
        status: "Tidak Sehat",
        cf: 0.75 * Math.min(cfHead, cfAgility, cfSkin, cfDefect),
        rule: "B5",
      };
    }
    return { status: "Tidak Valid", cf: 1.0, rule: "B0" };
  }

  /** Pond condition. ph: 1 high, 2 neutral, 3 low. temp in degrees Celsius. */
  function pondCondition(ph, temp) {
    if (ph === 1 || ph === 3) {
      return tempIdeal(temp)
        ? { status: "Cukup Baik", cf: 0.9, rule: "K1" }
        : { status: "Buruk", cf: 0.9, rule: "K2" };
    }
    if (ph === 2) {
      return tempIdeal(temp)
        ? { status: "Baik", cf: 1.0, rule: "K3" }
        : { status: "Cukup Baik", cf: 0.8, rule: "K4" };
    }
    return { status: "Tidak Valid", cf: 1.0, rule: "K0" };
  }

  /** Final recommendation. feed: 1 pellet, 2 egg, 3 intestine, 4 worm. */
  function finalResult(seedStatus, pondStatus, feed, cfSeed, cfPond) {
    const cf = cfSeed * cfPond;

    if (seedStatus === "Sehat" && pondStatus === "Baik") {
      return { status: "Sangat Baik", cf, rule: "H1" };
    }
    if (seedStatus === "Sehat" && pondStatus === "Cukup Baik") {
      return feed === 1
        ? { status: "Sangat Baik", cf, rule: "H2" }
        : { status: "Baik", cf, rule: "H3" };
    }
    if (seedStatus === "Sehat" && pondStatus === "Buruk") {
      return { status: "Baik", cf, rule: "H4" };
    }
    if (seedStatus === "Tidak Sehat" && pondStatus === "Baik") {
      return feed === 1
        ? { status: "Netral", cf, rule: "H5" }
        : { status: "Tidak Baik", cf, rule: "H6" };
    }
    if (seedStatus === "Tidak Sehat" && pondStatus === "Cukup Baik") {
      return feed === 1 || feed === 2
        ? { status: "Tidak Baik", cf, rule: "H7" }
        : { status: "Sangat Tidak Baik", cf, rule: "H8" };
    }
    if (seedStatus === "Tidak Sehat" && pondStatus === "Buruk") {
      return { status: "Sangat Tidak Baik", cf, rule: "H9" };
    }
    return { status: "Tidak Diketahui", cf: 1.0, rule: "H0" };
  }

  /** Run the whole inference chain. */
  function consult(input) {
    const seed = seedCondition(input);
    const pond = pondCondition(input.ph, input.temp);
    const result = finalResult(seed.status, pond.status, input.feed, seed.cf, pond.cf);
    return { seed, pond, result };
  }

  return { seedCondition, pondCondition, finalResult, consult };
});
