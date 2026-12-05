"""Compare expert.js with the Python CLI over every input combination."""
import importlib.util, itertools, json, subprocess, sys, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
spec = importlib.util.spec_from_file_location("cli", root / "cli" / "sistem_pakar_bibit_ikan.py")
cli = importlib.util.module_from_spec(spec); spec.loader.exec_module(cli)

CF = [1.0, 0.8, 0.5]
temps = [0, 26.9, 27, 28.5, 30, 30.1, 50]
cases = []
for h, a, s, d in itertools.product([1,2],[1,2],[1,2],[1,2,3]):
    for ch, ca, cs, cd in itertools.product(CF, repeat=4):
        for ph, t, f in itertools.product([1,2,3], temps, [1,2,3,4]):
            cases.append(dict(head=h, agility=a, skin=s, defect=d, cfHead=ch, cfAgility=ca,
                              cfSkin=cs, cfDefect=cd, ph=ph, temp=t, feed=f))
json.dump(cases, open("/tmp/cases.json", "w"))
js = subprocess.run(["node", "-e", """
const E=require('./expert.js');const c=require('/tmp/cases.json');
console.log(JSON.stringify(c.map(x=>E.consult(x))));"""], cwd=root, capture_output=True, text=True, check=True)
res = json.loads(js.stdout)
bad = 0
for c, r in zip(cases, res):
    sb, sc = cli.tentukan_kondisi_bibit(c["head"], c["agility"], c["skin"], c["defect"], c["cfHead"], c["cfAgility"], c["cfSkin"], c["cfDefect"])
    pb, pc = cli.tentukan_kondisi_kolam(c["ph"], c["temp"])
    fb, fc = cli.tentukan_hasil_akhir(sb, pb, c["feed"], sc, pc)
    py = [(sb, sc), (pb, pc), (fb, fc)]
    jv = [(r[k]["status"], r[k]["cf"]) for k in ("seed", "pond", "result")]
    for (s1, c1), (s2, c2) in zip(py, jv):
        if s1 != s2 or abs(c1 - c2) > 1e-12:
            bad += 1; print("MISMATCH", c, py, jv); break
    if bad > 5: break
print(f"{len(cases)} combinations, mismatches: {bad}")
sys.exit(1 if bad else 0)
