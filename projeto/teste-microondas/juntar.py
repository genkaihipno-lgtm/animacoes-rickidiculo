import subprocess, glob, os
bs = sorted(glob.glob("blocos/b_*.mp4"))
open("blocos/lista.txt","w").write("".join(f"file '{os.path.basename(b)}'\n" for b in bs))
subprocess.run(["ffmpeg","-y","-v","error","-f","concat","-safe","0","-i","blocos/lista.txt","-c","copy","video_mudo.mp4"],check=True)
subprocess.run(["ffmpeg","-y","-v","error","-i","video_mudo.mp4","-i","mix.wav","-map","0:v:0","-map","1:a:0","-c:v","copy","-c:a","aac","-b:a","256k","-shortest","agua_sem_bolha.mp4"],check=True)
print(subprocess.run(["ffprobe","-v","error","-show_entries","stream=codec_type,width,height,nb_frames,duration","-of","compact","agua_sem_bolha.mp4"],capture_output=True,text=True).stdout)
