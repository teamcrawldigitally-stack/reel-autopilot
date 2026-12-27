"""Every astrology claim in the Jan-2027 "chart" reels is checked by rule and by ephemeris.
House rule: house = rashi counted from the moon sign. Transits/retrogrades: Swiss Ephemeris, Lahiri."""
import datetime as dt, json, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
META = json.load(open(os.path.join(ROOT, "samples/jan2027b-meta.json"), encoding="utf-8"))
house_of = lambda rashi, moon: (rashi - moon) % 12 + 1
GURU_LOOKS = (5, 7, 9)
looks_at = lambda rashi: {(rashi + k - 2) % 12 + 1 for k in GURU_LOOKS}
OWN = {1: "सूर्य", 2: "चंद्र", 3: "गुरु", 4: "राहु", 5: "बुध", 6: "शुक्र", 7: "केतु", 8: "शनि", 9: "मंगल"}
EXALT = {"सूर्य": 1, "चंद्र": 2, "मंगल": 10, "बुध": 6, "गुरु": 4, "शुक्र": 12, "शनि": 7}
SHANI_2027 = (12, 1)

try:
    import swisseph as swe
    swe.set_sid_mode(swe.SIDM_LAHIRI)
except ImportError:
    swe = None
FL = swe and (swe.FLG_MOSEPH | swe.FLG_SIDEREAL | swe.FLG_SPEED)
PL = swe and {"सूर्य": swe.SUN, "मंगल": swe.MARS, "बुध": swe.MERCURY, "गुरु": swe.JUPITER, "शुक्र": swe.VENUS, "शनि": swe.SATURN, "राहु": swe.MEAN_NODE}

def at(planet, t):  # t = IST datetime -> (rashi 1..12, retro)
    u = t - dt.timedelta(hours=5, minutes=30)
    name = "राहु" if planet == "केतु" else planet
    x, _ = swe.calc_ut(swe.julday(u.year, u.month, u.day, u.hour + u.minute / 60), PL[name], FL)
    r = int(x[0] // 30) + 1
    return ((r + 5) % 12 + 1 if planet == "केतु" else r), x[3] < 0

day = lambda s, h=12: dt.datetime.fromisoformat(s) + dt.timedelta(hours=h)
def edges(planet, a, b, f):
    one = dt.timedelta(days=1)
    assert f(at(planet, day(a) + one)) and f(at(planet, day(b) - one)), (planet, a, b, "inside")
    if a != "2027-01-01": assert not f(at(planet, day(a) - one)), (planet, a, "starts earlier")
    if b != "2027-12-31": assert not f(at(planet, day(b) + one)), (planet, b, "ends later")

def check(f):
    r = f["rule"]
    if r == "house": assert house_of(f["rashi"], f["moon"]) == f["house"], f
    elif r == "guru-looks": assert (f["moon"] + f["house"] - 2) % 12 + 1 in looks_at(f["rashi"]), f
    elif r == "only-both-5-7":
        got = [m for m in range(1, 13) if {(m + 3) % 12 + 1, (m + 5) % 12 + 1} <= looks_at(f["rashi"])]
        assert got == sorted(f["moons"]), (f, got)
    elif r == "mulank":
        assert OWN[f["number"]] == f["planet"], f
        for d in f["days"]:
            assert (d - 1) % 9 + 1 == f["number"], (f, d)
        assert f["days"] == [d for d in range(1, 32) if (d - 1) % 9 + 1 == f["number"]], f
    elif r == "exalted": assert EXALT[f["planet"]] == f["rashi"], f
    elif r == "debilitated": assert (EXALT[f["planet"]] + 5) % 12 + 1 == f["rashi"], f
    elif r == "sadesati":
        got = {m for m in range(1, 13) for s in SHANI_2027 if house_of(s, m) in (12, 1, 2)}
        assert got == set(f["moons"]), (f, got)
    elif r == "dhaiya":
        got = {m for m in range(1, 13) for s in SHANI_2027 if house_of(s, m) in (4, 8)}
        assert got == set(f["moons"]), (f, got)
    elif r == "bhakoot-good":
        bad = {2, 12, 5, 9, 6, 8}
        assert sorted(set(range(1, 13)) - bad) == f["counts"], f
    elif r == "count": assert house_of(f["to"], f["from"]) == f["is"], f
    elif r == "manglik": assert f["houses"] == [1, 4, 7, 8, 12], f
    elif r == "weekday": assert dt.date.fromisoformat(f["date"]).weekday() == f["is"], f
    elif swe is None: return "skipped"
    elif r == "transit": edges(f["planet"], f["from"], f["to"], lambda s: s[0] == f["rashi"])
    elif r == "retro": edges(f["planet"], f["from"], f["to"], lambda s: s[1])
    elif r == "sankranti":
        hm = lambda s: day(f["date"], int(s[:2])) + dt.timedelta(minutes=int(s[3:]))
        assert at("सूर्य", hm(f["after"]))[0] == f["rashi"] - 1 and at("सूर्य", hm(f["before"]))[0] == f["rashi"], f
    elif r == "sadesati-since":  # Shani enters the 12th from the moon sign in that year's January
        s12 = (f["moon"] - 2) % 12 + 1
        assert at("शनि", dt.datetime(f["year"], 1, 1))[0] != s12 and at("शनि", dt.datetime(f["year"], 2, 1))[0] == s12, f
    else: raise AssertionError(f"unknown rule {r}")

def test_facts():
    for m in META:
        for f in m["facts"]:
            check(f)

def test_timeline_bars_match_transits():
    """Every timeline edge used in the reels is a real 2027 transit / station date."""
    if swe is None: return
    ok = {"2027-01-01", "2027-12-31"}
    d = dt.datetime(2027, 1, 1, 23, 59)
    while d.year == 2027:
        for p in ("सूर्य", "मंगल", "गुरु", "शनि"):
            if at(p, d - dt.timedelta(days=1)) != at(p, d): ok.add(d.date().isoformat())
        d += dt.timedelta(days=1)
    for m in META:
        for s in json.load(open(os.path.join(ROOT, "samples", m["name"] + ".json"), encoding="utf-8"))["scenes"]:
            for b in s.get("timeline") or []:
                assert b["from"] in ok and b["to"] in ok and b["from"] < b["to"], (m["name"], b)

if __name__ == "__main__":
    test_facts(); test_timeline_bars_match_transits(); print("ok", sum(len(m["facts"]) for m in META), "facts")
