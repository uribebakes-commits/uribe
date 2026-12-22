"""python3 videos.py → resultados/slide-NN.mp4 para las slides con video (Instagram, 1080×1350, sin sonido). Correr antes: node render.js"""
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(D, 'resultados')
for n, v in json.load(open(os.path.join(R, 'videos.json'))).items():
    n = int(n); out = os.path.join(R, f'slide-{n:02d}.mp4')
    fil = "[0:v]fps=30,scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350[b];[b][1:v]overlay=0:0,format=yuv420p[out]"
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', os.path.join(D, 'videos', v), '-i', os.path.join(R, 'capas', f'slide-{n:02d}.png'),
                    '-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo', '-filter_complex', fil, '-map', '[out]', '-map', '2:a',
                    '-c:v', 'libx264', '-crf', '19', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', out], check=True)
    print('✓', os.path.relpath(out, D))
