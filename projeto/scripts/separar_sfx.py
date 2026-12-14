"""Separa os melhores sons de luta, batalha e ficção científica em projeto/sons/ (esta pasta vai para o GitHub).

    python projeto/scripts/separar_sfx.py       (precisa da biblioteca baixada e do ffmpeg)

Cada som sai com nome em português, sem silêncio no começo, pico em -1,5 dB, .ogg de 48 kHz. Todos são CC0.
Grava também projeto/sons/LISTA.json: categoria, arquivo, duração, quando chega a batida (para encaixar no quadro) e a origem.
"""
import glob, json, os, re, subprocess, sys
import numpy as np

sys.stdout.reconfigure(encoding="utf-8")
PROJ = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
BIB, SAI, R = os.path.join(PROJ, "biblioteca"), os.path.join(PROJ, "sons"), 48000
O, K = "opengameart/", "kenney/"
# categoria, nome, busca (glob dentro da biblioteca), quantos no máximo, duração máxima em s
ESCOLHA = [
    ("1-golpes", "soco-forte", K + "impact-sounds/Audio/impactPunch_heavy_*.ogg", 5, 1),
    ("1-golpes", "soco-medio", K + "impact-sounds/Audio/impactPunch_medium_*.ogg", 5, 1),
    ("1-golpes", "soco-estalado", O + "37-hitspunches/*/hits/hit*.flac", 12, 1.5),
    ("1-golpes", "soco-seco", O + "punch/**/qubodupPunch0*.flac", 5, 1),
    ("1-golpes", "tapa", O + "40-wet-towel*/**/wet_towel_on_body-0[1-8].flac", 8, 1),
    ("1-golpes", "pancada", O + "thwack-sounds/*/**/thwack-*.wav", 10, 1),
    ("1-golpes", "bloqueio", O + "10-impactshield-blocks/*/**/impact.[0-9]*.ogg", 10, 1.5),
    ("1-golpes", "corpo-no-chao", O + "12-wet-towel*/**/wet_towel_on_floor-0*.flac", 6, 1),
    ("1-golpes", "gemido-esforco", O + "15-vocal*/**/slightscream-*.flac", 8, 1),
    ("2-golpe-no-ar", "vento-golpe", O + "swish-bamboo*/**/swosh-[01]*.flac", 14, 1),
    ("2-golpe-no-ar", "vento-longo", O + "swish-bamboo*/**/swosh-3[0-5].flac", 5, 2),
    ("2-golpe-no-ar", "mega-vento", O + "wind-hit-time-morph/**/qubodup-megaswosh*.wav", 2, 1.5),
    ("2-golpe-no-ar", "camera-lenta", O + "wind-hit-time-morph/**/qubodup-slomo1.wav", 1, 2),
    ("3-espada", "espada", O + "20-sword*/**/sword.[0-9]*.ogg", 6, 1.5),
    ("3-espada", "espadas-batendo", O + "20-sword*/**/sword_clash.[0-9]*.ogg", 6, 1.5),
    ("4-energia", "carregar", O + "electricity-game-sound-pack/charge*.wav", 2, 8),
    ("4-energia", "ligar-poder", O + "electricity-game-sound-pack/powerup.wav", 1, 3),
    ("4-energia", "desligar-poder", O + "electricity-game-sound-pack/powerdown.wav", 1, 3),
    ("4-energia", "faisca", O + "electricity-game-sound-pack/snaploop.wav", 1, 5),
    ("4-energia", "modo-furia", O + "rage-mode/rage.wav", 1, 5),
    ("4-energia", "sobrecarga", O + "overloading-sound/overloading.wav", 1, 6),
    ("4-energia", "dreno", O + "energy-drain/**/qubodup-PowerDrain.flac", 1, 3.5),
    ("4-energia", "congelar", O + "freeze-spell-0/freeze.wav", 1, 3),
    ("4-energia", "magia", O + "magic-spell-sfx/magical_[1-7].ogg", 7, 3),
    ("4-energia", "campo-de-forca", K + "sci-fi-sounds/Audio/forceField_*.ogg", 5, 2),
    ("4-energia", "escudo", O + "space-ship-shield-sounds/*/**/*.wav", 9, 2),
    ("4-energia", "campo-loop", O + "seamless-energy-emission-loop/movingshield_sound.ogg", 1, 6),
    ("5-ficcao", "teleporte", O + "teleport*/**/*teleport*.wav", 2, 2),
    ("5-ficcao", "teleporte-eletrico", O + "electricity-game-sound-pack/teleport_1.wav", 1, 2),
    ("5-ficcao", "portal", O + "portal-sound/**/porta.ogg", 1, 2),
    ("5-ficcao", "raio", O + "50-free-scifi*/**/blg_beam_*.wav", 3, 2),
    ("5-ficcao", "laser-grande", K + "sci-fi-sounds/Audio/laserLarge_*.ogg", 5, 1),
    ("5-ficcao", "laser-digital", O + "63-digital*/**/laser[1-9].mp3", 5, 2.2),
    ("5-ficcao", "canhao-laser", O + "doomsday*/doomsday_laser_cannon_short.wav", 1, 4),
    ("5-ficcao", "robo", O + "50-free-scifi*/**/blg_a_robo_*.wav", 8, 1),
    ("5-ficcao", "nave-passando", O + "50-free-scifi*/**/blg_alien_starship_flyby_*.wav", 5, 2),
    ("5-ficcao", "energia-zumbido", O + "50-free-scifi*/**/blg_energy_field_*.wav", 6, 2),
    ("5-ficcao", "dobra-espacial", O + "warp-engine*/*16bit.wav", 1, 9),
    ("5-ficcao", "maquina-desligando", O + "machine-shutting-down/MachinePowerOff.ogg", 1, 3),
    ("5-ficcao", "alarme", O + "30-cc0-sfx-loops/**/alarm_*.ogg", 3, 3),
    ("5-ficcao", "computador", K + "sci-fi-sounds/Audio/computerNoise_*.ogg", 2, 5),
    ("6-batalha", "explosao", K + "sci-fi-sounds/Audio/explosionCrunch_*.ogg", 5, 3),
    ("6-batalha", "explosao-grande", O + "chunky-explosion/*.mp3", 1, 6),
    ("6-batalha", "explosao-grave", K + "sci-fi-sounds/Audio/lowFrequency_explosion_*.ogg", 2, 3),
    ("6-batalha", "explosao-longe", O + "explosion-somewhere-far/*.mp3", 1, 4),
    ("6-batalha", "explosao-abafada", O + "muffled-distant-explosion/*.wav", 1, 6),
    ("6-batalha", "desabamento", O + "cave-in/cave_in_-_starninjas.ogg", 1, 5),
    ("6-batalha", "tremor", O + "rumbling-sound-effects/rumbling*.wav", 2, 6),
    ("6-batalha", "vidro-quebrando", O + "75-cc0*/**/bfh1_glass_breaking_*.ogg", 6, 1.5),
    ("6-batalha", "coisa-quebrando", O + "75-cc0*/**/bfh1_breaking_*.ogg", 3, 2),
    ("6-batalha", "metal-caindo", O + "75-cc0*/**/bfh1_metal_falling_*.ogg", 5, 2),
    ("6-batalha", "metal-batida", K + "impact-sounds/Audio/impactMetal_heavy_*.ogg", 5, 1.5),
    ("7-perseguicao", "arrancada", O + "car-acceleration/car acceleration.wav", 1, 5),
    ("7-perseguicao", "motor-loop", O + "racing-car-engine-sound-loops/loop_*.wav", 6, 1.5),
    ("7-perseguicao", "carro-ligando", O + "car-sound-effects*/**/[Cc]ar_[Ee]ngine_[Ss]tart_[Uu]p*.ogg", 1, 3),
    ("7-perseguicao", "porta-carro", O + "car-sound-effects*/**/[Cc]ar_[Dd]oor_*.ogg", 2, 1),
    ("7-perseguicao", "passo-pedra", O + "fantozzis*/**/Fantozzi-Stone*.flac", 6, 1),
    ("7-perseguicao", "pulo-queda", O + "jump-landing/Jump [123].wav", 3, 1),
    ("7-perseguicao", "arrastar", O + "scrapes/**/scrape-*.wav", 8, 2),
    ("7-perseguicao", "chuva", O + "amb-rain-loop-1/amb_rain_loop_1.wav", 1, 20),
    ("7-perseguicao", "chuva-trovao", O + "rain-long-thunder/rain-thunder.ogg", 1, 30),
    ("7-perseguicao", "multidao", O + "crowd-shouting*/*.*", 1, 12),
]


def ler(p):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", p, "-ac", "1", "-ar", str(R), "-f", "f32le", "-"], capture_output=True)
    return np.frombuffer(r.stdout, dtype=np.float32).copy()


if __name__ == "__main__":
    lista = []
    for cat, nome, busca, n, dmax in ESCOLHA:
        achou, vistos = [], set()
        for p in sorted(glob.glob(os.path.join(BIB, busca), recursive=True)):
            b = os.path.basename(p).lower()
            if b in vistos or "preview" in b or os.path.isdir(p) or not b.endswith((".wav", ".ogg", ".mp3", ".flac")):
                continue
            vistos.add(b); achou.append(p)
        if not achou:
            print("NADA:", nome, busca); continue
        for i, p in enumerate(achou[:n], 1):
            x = ler(p); pico = np.max(np.abs(x)) if len(x) else 0
            if pico < 1e-3:
                print("VAZIO:", p); continue
            ini = max(0, int(np.argmax(np.abs(x) > pico * 0.03)) - int(0.004 * R)); x = x[ini: ini + int(dmax * R)]
            fim = len(x) - int(np.argmax(np.abs(x[::-1]) > pico * 0.004)); x = x[: fim + int(0.02 * R)]
            x = x / np.max(np.abs(x)) * 0.84
            fade = min(len(x) // 4, int((0.25 if ini + dmax * R else 0.02) * R) if len(x) >= dmax * R - 10 else int(0.01 * R))
            if fade > 1:
                x[-fade:] *= np.linspace(1, 0, fade)
            arq = f"{cat}/{nome}{'-%02d' % i if min(n, len(achou)) > 1 else ''}.ogg"
            os.makedirs(os.path.join(SAI, cat), exist_ok=True)
            subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(R), "-ac", "1", "-i", "-", "-c:a", "libvorbis", "-q:a", "6",
                            os.path.join(SAI, arq)], input=x.astype(np.float32).tobytes(), check=True)
            e = np.sqrt(np.convolve(x.astype(np.float64) ** 2, np.ones(480) / 480, "same"))
            lista.append({"arq": arq, "dur": round(len(x) / R, 2), "batida": round(float(e.argmax()) / R, 3),
                          "origem": os.path.relpath(p, BIB).replace("\\", "/")})
    json.dump(lista, open(os.path.join(SAI, "LISTA.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(len(lista), "sons")
