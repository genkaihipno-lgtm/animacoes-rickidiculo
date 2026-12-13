# mede o quanto a tela muda de um quadro para o outro (quadro parado = movimento em degraus)
import subprocess,sys
v=sys.argv[1]; w,h=108,192
d=subprocess.run(['ffmpeg','-v','error','-i',v,'-vf',f'scale={w}:{h},format=gray','-f','rawvideo','-'],capture_output=True).stdout
import numpy as np
a=np.frombuffer(d,np.uint8).reshape(-1,h,w).astype(int); m=np.abs(np.diff(a,axis=0))[:,40:].mean((1,2))
for n in sys.argv[2:]:
    n,i,f=n.split(':'); s=m[int(i):int(f)]; print(f'{n:10} quadros={len(s)} parados={100*(s<0.12).mean():.0f}% media={s.mean():.2f} pico={s.max():.1f}')
