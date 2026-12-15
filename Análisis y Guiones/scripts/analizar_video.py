"""Análisis técnico de un video (propio o de referencia) para escribir guiones.

  python "Análisis y Guiones/scripts/analizar_video.py" "Análisis y Guiones/Videos/mi-video.mp4"
  python ... video.mp4 --umbral 0.30 --transcribir --vocab "Uribe Bakes, cookies, Uribelarrea"

Crea  Análisis y Guiones/Análisis/<nombre>/  con:
  datos.json          duración, resolución, fps, cortes (tiempos), ritmo, loudness, silencios
  trabajo/planos.jpg  hoja de contactos: 1 fotograma por plano (para que Claude "vea" el video)
  trabajo/f_XXX.jpg   los fotogramas sueltos
  trabajo/words.json  transcripción palabra por palabra (solo con --transcribir)

Después Claude completa  analisis.md  a partir de la plantilla (Plantillas/plantilla-analisis.md).
"""
import argparse, json, re, subprocess, sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parents[1]
SKILL_REELS = RAIZ.parent / ".claude/skills/editar-reels-claude/scripts"


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def probe(video):
    out = run(["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(video)])
    d = json.loads(out.stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    a = next((s for s in d["streams"] if s["codec_type"] == "audio"), None)
    num, den = (v.get("avg_frame_rate", "0/1").split("/") + ["1"])[:2]
    rot = 0
    for sd in v.get("side_data_list", []):
        rot = int(sd.get("rotation", 0) or 0)
    w, h = v.get("width", 0), v.get("height", 0)
    if abs(rot) == 90:
        w, h = h, w
    return {
        "duracion_s": round(float(d["format"].get("duration", 0)), 2),
        "ancho": w, "alto": h,
        "formato": "vertical" if h > w else ("horizontal" if w > h else "cuadrado"),
        "fps": round(float(num) / float(den), 2) if float(den) else None,
        "tiene_audio": a is not None,
    }


def cortes(video, umbral):
    out = run(["ffmpeg", "-hide_banner", "-i", str(video), "-filter:v",
               f"select='gt(scene,{umbral})',showinfo", "-an", "-f", "null", "-"])
    ts = [float(m) for m in re.findall(r"pts_time:([\d.]+)", out.stderr)]
    limpio = []
    for t in ts:  # descarta cortes a menos de 0.25 s (flashes, falsos positivos)
        if not limpio or t - limpio[-1] > 0.25:
            limpio.append(round(t, 2))
    return limpio


def audio(video):
    out = run(["ffmpeg", "-hide_banner", "-i", str(video), "-vn",
               "-af", "silencedetect=noise=-35dB:d=0.4,ebur128=peak=true", "-f", "null", "-"])
    lufs = re.findall(r"I:\s+(-?[\d.]+) LUFS", out.stderr)
    ss = [float(x) for x in re.findall(r"silence_start: (-?[\d.]+)", out.stderr)]
    se = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out.stderr)]
    return {
        "lufs_integrado": float(lufs[-1]) if lufs else None,
        "silencios": [[round(a, 2), round(b, 2)] for a, b in zip(ss, se)],
    }


def fotogramas(video, tiempos, carpeta):
    carpeta.mkdir(parents=True, exist_ok=True)
    for f in carpeta.glob("f_*.jpg"):
        f.unlink()
    rutas = []
    for i, t in enumerate(tiempos):
        p = carpeta / f"f_{i:03d}.jpg"
        run(["ffmpeg", "-y", "-v", "error", "-ss", f"{t:.2f}", "-i", str(video),
             "-frames:v", "1", "-vf", "scale=360:-2", str(p)])
        if p.exists():
            rutas.append(p)
    if rutas:
        cols = 6
        filas = (len(rutas) + cols - 1) // cols
        run(["ffmpeg", "-y", "-v", "error", "-pattern_type", "glob", "-i", str(carpeta / "f_*.jpg"),
             "-vf", f"scale=360:-2,drawtext=text='%{{n}}':x=10:y=10:fontsize=28:fontcolor=yellow:box=1:boxcolor=black@0.6,"
                    f"tile={cols}x{filas}:padding=4:color=black",
             "-frames:v", "1", str(carpeta / "planos.jpg")])
    return rutas


def transcribir(video, carpeta, vocab):
    wav = carpeta / "audio16k.wav"
    run(["ffmpeg", "-y", "-v", "error", "-i", str(video), "-vn", "-ac", "1", "-ar", "16000", str(wav)])
    script = SKILL_REELS / "transcribe.py"
    r = subprocess.run([sys.executable, str(script), "--audio", str(wav), "--out", str(carpeta / "words.json"),
                        "--lang", "es", "--vocab", vocab], cwd=SKILL_REELS)
    if r.returncode != 0:
        print("⚠ No se pudo transcribir (¿falta openai-whisper/torch?). El resto del análisis está listo.")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("--umbral", type=float, default=0.30, help="sensibilidad de detección de cortes (0.2 = más sensible)")
    ap.add_argument("--transcribir", action="store_true")
    ap.add_argument("--vocab", default="Uribe Bakes, cookies, Versalles, Uribelarrea")
    ap.add_argument("--max-fotogramas", type=int, default=36)
    a = ap.parse_args()

    video = Path(a.video).resolve()
    destino = RAIZ / "Análisis" / video.stem
    trabajo = destino / "trabajo"
    trabajo.mkdir(parents=True, exist_ok=True)

    info = probe(video)
    cs = cortes(video, a.umbral)
    dur = info["duracion_s"]
    limites = [0.0] + cs + [dur]
    planos = [round(b - a_, 2) for a_, b in zip(limites, limites[1:]) if b - a_ > 0.05]
    info["cortes_s"] = cs
    info["n_planos"] = len(planos)
    info["duracion_planos_s"] = planos
    info["plano_promedio_s"] = round(sum(planos) / len(planos), 2) if planos else None
    info["cortes_por_minuto"] = round(len(cs) / dur * 60, 1) if dur else None
    if info["tiene_audio"]:
        info.update(audio(video))

    # un fotograma a mitad de cada plano (o muestreo parejo si hay demasiados)
    medios = [round((a_ + b) / 2, 2) for a_, b in zip(limites, limites[1:]) if b - a_ > 0.05]
    if len(medios) > a.max_fotogramas:
        paso = len(medios) / a.max_fotogramas
        medios = [medios[int(i * paso)] for i in range(a.max_fotogramas)]
    if len(medios) < 6:  # video casi sin cortes: muestreo cada ~duración/12
        medios = [round(dur * (i + 0.5) / 12, 2) for i in range(12)]
    info["fotogramas_s"] = medios
    fotogramas(video, medios, trabajo)

    (destino / "datos.json").write_text(json.dumps(info, indent=2, ensure_ascii=False), encoding="utf-8")
    if a.transcribir and info["tiene_audio"]:
        transcribir(video, trabajo, a.vocab)

    print(f"Video: {video.name}  ·  {dur}s  ·  {info['ancho']}x{info['alto']} ({info['formato']})  ·  {info['fps']} fps")
    print(f"Planos: {info['n_planos']}  ·  promedio {info['plano_promedio_s']}s  ·  {info['cortes_por_minuto']} cortes/min")
    if info.get("lufs_integrado") is not None:
        print(f"Audio: {info['lufs_integrado']} LUFS  ·  {len(info.get('silencios', []))} silencios > 0.4s")
    print(f"Listo → {destino}")


if __name__ == "__main__":
    main()
