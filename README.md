# Fish Seed Health Expert System

A rule-based expert system that assesses the health of fish seed (bibit ikan) and predicts the growth outcome, using **certainty factors** to express how sure the result is. Originally a Python command-line program built for an Expert Systems course; this repository adds a bilingual (Indonesian / English) web version.

**Live demo:** `https://raffyandriawan.github.io/fish-seed-expert-system/` *(available once GitHub Pages is enabled)*

![Healthy example](screenshots/02_healthy.png)

## About the project

- **Type:** group project, [course name], [semester / year], Sriwijaya University.
- **Knowledge source:** the rules were formed from an interview with a fish farmer (pembudidaya).
- **My role:** I helped write the code and shape the rules.

## How it works

Inference runs in three steps, each one a small rule base:

1. **Seed condition** from head shape, agility, skin color and visible defects (red fin, white snout). Result: *Healthy* or *Unhealthy*.
2. **Pond condition** from water pH and temperature (ideal range 27–30 °C). Result: *Good*, *Fair* or *Poor*.
3. **Growth recommendation** from seed condition, pond condition and feed type. Result: from *Very good* to *Very bad*.

For every observed trait, the user states how sure they are: **Sure (1.0), Unsure (0.8), Very unsure (0.5)**. Each rule has its own base certainty, multiplied by the *lowest* confidence among the traits it uses; the final certainty is the seed certainty times the pond certainty. The page also shows which rule fired (B = seed, K = pond, H = final) and why.

## Run it

**Web version:** open `index.html` in a browser. No build step, no dependencies.

**CLI version:**

```
python cli/sistem_pakar_bibit_ikan.py
```

## Testing

`tests/equivalence.py` runs the JavaScript rule base and the Python rule base against the same 163,296 input combinations (all trait values, all confidence levels, boundary temperatures, all feeds) and checks that status and certainty are identical.

```
python tests/equivalence.py
```

## A bug found while porting

The original Python code was missing a `return` in one branch (unhealthy seed + good pond + non-pellet feed), so that case silently fell through and reported "Tidak Diketahui" (unknown). It is fixed in both versions and now returns "Tidak Baik" (bad). Temperature input in the CLI is also validated now.

## Structure

```
├── index.html, style.css, app.js   # web interface
├── expert.js                       # rule base (no DOM, also runs in Node)
├── cli/sistem_pakar_bibit_ikan.py  # original CLI, with the fixes above
├── tests/                          # equivalence test, screenshot script
└── screenshots/
```

## Author

**Muhammad Raffy Andriawan** · Informatics Engineering, Sriwijaya University
[LinkedIn](https://www.linkedin.com/in/raffyandriawan) · [GitHub](https://github.com/raffyandriawan)
