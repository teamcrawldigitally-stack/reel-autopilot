"""holdMs keeps a scene on screen after its last word: the scene gets longer, later words shift."""
import json, os, subprocess, sys, tempfile, wave
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def tone(path, ms):
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "lavfi", "-i", f"sine=frequency=220:duration={ms/1000}", "-ar", "48000", "-ac", "1", path], check=True)

def build(hold):
    d = tempfile.mkdtemp()
    clips = os.path.join(d, "clips"); os.makedirs(clips)
    tone(os.path.join(clips, "01.wav"), 1200); tone(os.path.join(clips, "02.wav"), 1200)
    script = {"scenes": [{"voiceover": "एक दो", **({"holdMs": hold} if hold else {})}, {"voiceover": "तीन चार"}]}
    sp = os.path.join(d, "s.json"); json.dump(script, open(sp, "w"), ensure_ascii=False)
    out = os.path.join(d, "out")
    subprocess.run([sys.executable, "pipeline/voiceover.py", "--script", sp, "--config", "config/pages/astro24x7.json", "--out-dir", out, "--clips-dir", clips], cwd=ROOT, check=True, capture_output=True)
    return json.load(open(os.path.join(out, "timeline.json")))

def test_hold_extends_scene():
    a, b = build(0), build(700)
    assert abs((b["scenes"][0]["endMs"] - a["scenes"][0]["endMs"]) - 700) < 40
    assert abs((b["scenes"][1]["startMs"] - a["scenes"][1]["startMs"]) - 700) < 40
    assert abs((b["durationMs"] - a["durationMs"]) - 700) < 40

if __name__ == "__main__":
    test_hold_extends_scene(); print("ok")
