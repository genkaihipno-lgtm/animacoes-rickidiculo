import re, subprocess, os, sys
src, dst, mix = sys.argv[1], sys.argv[2], sys.argv[3]
for d, f in re.findall(r'os\.path\.join\(FS, "([^"]+)", "([^"]+)"\)', open(mix, encoding="utf8").read()):
    os.makedirs(os.path.join(dst, "freesound", d), exist_ok=True)
    out = os.path.join(dst, "freesound", d, os.path.splitext(f)[0] + ".mp3")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", os.path.join(src, "freesound", d, f), "-b:a", "192k", out], check=True)
    print(out)
