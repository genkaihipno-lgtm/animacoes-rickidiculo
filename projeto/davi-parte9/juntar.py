# Junta os blocos do render, põe o som (mix.wav) e confere. Rodar em projeto/davi-parte9 depois do render.ps1.
import subprocess, glob, os
bs = sorted(glob.glob("blocos/b_*.mp4"))
tot = 0
for b in bs:
    n = int(subprocess.run(["ffprobe", "-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames",
                            "-of", "csv=p=0", b], capture_output=True, text=True).stdout.strip())
    if n != 131 and b != bs[-1]: print("BLOCO COM QUADROS FALTANDO:", b, n)
    tot += n
print("blocos", len(bs), "quadros", tot, "(esperado 7230)")
open("blocos/lista.txt", "w").write("".join(f"file '{os.path.basename(b)}'\n" for b in bs))
subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", "blocos/lista.txt", "-vf", "setpts=N/30/TB", "-r", "30", "-c:v", "libx264", "-crf", "16", "-preset", "medium", "-pix_fmt", "yuv420p", "video_mudo.mp4"], check=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", "video_mudo.mp4", "-i", "mix.wav", "-map", "0:v:0", "-map", "1:a:0", "-c:v", "copy",
                "-af", "volume=-0.8dB", "-c:a", "aac", "-b:a", "256k", "-shortest", "-movflags", "+faststart", "davi_parte9_sem_limite.mp4"], check=True)
print(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,width,height,nb_frames,duration", "-of", "compact",
                      "davi_parte9_sem_limite.mp4"], capture_output=True, text=True).stdout)
