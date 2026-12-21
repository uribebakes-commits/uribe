"""python3 videos.py → resultados/slide-NN.mp4 para las slides con video de fondo (las marca plantilla.html).
Mismo tratamiento que la foto: recorte 4:5, desenfoque suave, velo chocolate y el texto encima. Correr antes: node render.js"""
import json, os, subprocess
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.join(D, 'resultados')
for n, v in json.load(open(os.path.join(R, 'videos.json'))).items():
    n = int(n); out = os.path.join(R, f'slide-{n:02d}.mp4')
    blur = f",gblur=sigma={v['blur']}" if v['blur'] else ''
    fil = (f"[0:v]fps=30,scale=1080:1350:force_original_aspect_ratio=increase,crop=1080:1350{blur},format=rgba[b];"
           f"color=c=0x1E130D@{v['velo']}:s=1080x1350:r=30,format=rgba[c];[b][c]overlay=shortest=1[d];"
           f"[d][1:v]overlay=0:0,format=yuv420p[out]")
    subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-y', '-ss', str(v['desde']), '-t', str(v['dur']), '-i', os.path.join(D, 'videos', v['src']),
                    '-i', os.path.join(R, 'capas', f'slide-{n:02d}.png'), '-f', 'lavfi', '-t', str(v['dur']), '-i', 'anullsrc=r=48000:cl=stereo',
                    '-filter_complex', fil, '-map', '[out]', '-map', '2:a', '-c:v', 'libx264', '-crf', '19', '-c:a', 'aac',
                    '-t', str(v['dur']), '-movflags', '+faststart', out], check=True)
    print('✓', os.path.relpath(out, D))
