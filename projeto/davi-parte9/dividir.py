# Divide o vídeo da parte 9 em duas (o TikTok do dono aceita no máximo 3 min por post).
# Corte em 141,6 s (quadro 4248): logo depois de "...o androide dispara o alarme." e antes de "Na terceira noite".
# Rodar em projeto/davi-parte9 depois do juntar.py:  python dividir.py
import subprocess
CUT, END = 141.6, 241.0
def parte(nome, a, b):
    d = b - a
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(a), "-t", str(d), "-i", "video_mudo.mp4", "-ss", str(a), "-t", str(d), "-i", "mix.wav",
                    "-map", "0:v:0", "-map", "1:a:0", "-c:v", "libx264", "-crf", "21", "-preset", "medium", "-pix_fmt", "yuv420p",
                    "-af", f"volume=-0.8dB,afade=t=in:d=0.03,afade=t=out:st={d - 0.25:.2f}:d=0.25", "-c:a", "aac", "-b:a", "192k",
                    "-movflags", "+faststart", nome], check=True)
    print(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "stream=codec_type,nb_frames,duration", "-of", "compact", nome],
                         capture_output=True, text=True).stdout)
parte("davi_parte9_sem_limite_P1.mp4", 0, CUT)
parte("davi_parte9_sem_limite_P2.mp4", CUT, END)
