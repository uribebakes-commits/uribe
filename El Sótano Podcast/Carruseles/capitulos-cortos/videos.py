"""python3 videos.py → resultados/slide-03.mp4, slide-06.mp4, slide-07.mp4
Cada video: el clip en blanco y negro (mismo tratamiento que las fotos de slides.html),
recortado a 1080×1350 (o dos mitades de 1080×675) y el texto de resultados/capas/ encima.
Correr antes: node render.js (genera las capas de texto)."""
import subprocess, os

D = os.path.dirname(os.path.abspath(__file__))
V = os.path.join(D, 'recursos', 'videos')
R = os.path.join(D, 'resultados')


def trato(w, h, pos, oscuro):
    # cubrir w×h, recortar en la posición vertical pos (como object-position), blanco y negro y oscurecer
    k = 0.84 * (1 - oscuro)
    return (f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}:(iw-{w})/2:(ih-{h})*{pos},"
            f"fps=30,hue=s=0,eq=contrast=1.18,colorchannelmixer=rr={k:.3f}:gg={k:.3f}:bb={k:.3f},setsar=1")


SLIDES = {
    3: {'clips': [('v3a-armando.mp4', 0, None, 676, 0.38, 0.30), ('v3b-amigos.mp4', 0, None, 674, 0.36, 0.30)], 'dur': 4.4},
    6: {'clips': [('v6-risa.mp4', 6.8, None, 1350, 0.35, 0.25)], 'dur': 3.5},
    7: {'clips': [('v7-camara.mp4', 0, None, 1350, 0.45, 0.25)], 'dur': 4.7},
}

for n, s in SLIDES.items():
    ins, fil = [], []
    for i, (f, ss, _, h, pos, osc) in enumerate(s['clips']):
        ins += ['-ss', str(ss), '-t', str(s['dur']), '-i', os.path.join(V, f)]
        fil.append(f"[{i}:v]{trato(1080, h, pos, osc)}[v{i}]")
    k = len(s['clips'])
    base = f"[v0][v1]vstack=2[b]" if k == 2 else "[v0]null[b]"
    fil.append(base)
    ins += ['-i', os.path.join(R, 'capas', f'slide-{n:02d}.png')]
    fil.append(f"[b][{k}:v]overlay=0:0,format=yuv420p[out]")
    ins += ['-f', 'lavfi', '-t', str(s['dur']), '-i', 'anullsrc=r=48000:cl=stereo']
    out = os.path.join(R, f'slide-{n:02d}.mp4')
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', *ins, '-filter_complex', ';'.join(fil),
                    '-map', '[out]', '-map', f'{k + 1}:a', '-c:v', 'libx264', '-crf', '18', '-preset', 'medium',
                    '-c:a', 'aac', '-shortest', '-movflags', '+faststart', '-t', str(s['dur']), out], check=True)
    print('✓', os.path.relpath(out, D))
