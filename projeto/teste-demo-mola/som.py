# Som da demonstração da mola (26 s), todo sintetizado. Rodar nesta pasta: python som.py -> mix.wav
# Ideia: o som conta a mesma história. Sobe e SOME antes de soltar; na câmera lenta cada volta que cai dá um toque,
# e o tom desce com a "notícia"; o acorde só resolve no "CHEGOU!". A pergunta final fica sem resolver.
import os, sys
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "estudio", "audio"))
from dsp import SR, ns, rng, lp, hp, bp, pan, st, place, fades, make_ir, convolve_st, integrated, colored, norm_to, true_peak, write_wav
import sfx_gen as G

DUR = 26.0; N = ns(DUR); Q = lambda f: f / 30.0; r = rng(2612)
seco, molhado = np.zeros((2, N)), np.zeros((2, N))
t_ = lambda d: np.arange(ns(d)) / SR
def tom(f, d): return np.sin(2 * np.pi * np.cumsum(np.broadcast_to(f, t_(d).shape)) / SR)
def ev(x, f, lufs, p=0.0, rev=0.15):
    y = norm_to(pan(x, p) if np.ndim(x) == 1 else x, lufs); place(seco, y, Q(f)); place(molhado, y, Q(f), rev)
def marimba(f, d=0.5, rel=0.13):
    t = t_(d); return fades(np.sin(2*np.pi*f*t)*np.exp(-t/rel) + 0.35*np.sin(2*np.pi*f*3.93*t)*np.exp(-t/(rel*.3)), 0.001, 0.03)
def sino(f, d=1.2, rel=0.4):
    t = t_(d); return fades(sum(a*np.sin(2*np.pi*f*m*t)*np.exp(-t/(rel/(1+.6*i))) for i, (m, a) in enumerate([(1, 1), (2.0, .5), (3.01, .25), (5.4, .12)])), 0.001, 0.05)
def argola(f): # uma volta da mola batendo na outra: plástico com um restinho de metal
    t = t_(0.09); return fades(tom(f, .09)*np.exp(-t/.014) + .5*tom(f*2.63, .09)*np.exp(-t/.02) + .6*bp(colored(len(t), r, .2), 1500, 7000)*np.exp(-t/.005), .0004, .01)
def pop(f=520):
    t = t_(.09); return fades(tom(f*(1+.8*np.exp(-t/.012)), .09)*np.exp(-t/.022), .001, .01)
def bonc():
    t = t_(.4); return fades(tom(230*(1+1.1*np.exp(-t/.02)), .4)*np.exp(-t/.07) + .6*tom(640, .4)*np.exp(-t/.03) + .4*bp(colored(len(t), r, .2), 600, 3000)*np.exp(-t/.01), .0006, .03)

# ---- física igual à da cena: em que quadro cada volta é alcançada ----------------------------------------------------------
L, GR = 1.12, 9.8; TC = (2*L/(3*GR))**.5; FIM = 232 + TC*30
tempo_de = lambda u: np.sqrt(4*L*(u*u/2 - u**3/3)/GR) # s depois da soltura em que a notícia chega ao pedaço u

# ---- gancho e aposta ----------------------------------------------------------------------------------------------------------
ev(marimba(392), 1, -21); ev(marimba(523), 5, -21); ev(G.whoosh(.9, r, .5, 250, 1500), 26, -27); ev(marimba(587), 33, -21); ev(marimba(784), 38, -20)
for i, f in enumerate((80, 85, 90)): ev(pop(420+70*i), f, -20, (i-1)*.2)
for i, f in enumerate((76, 106, 136)): ev(marimba(660, .2, .05), f, -24)
ev(marimba(880, .3, .08), 166, -22); ev(pop(300), 121, -22, -.4)
# ---- tensão: sobe e some ---------------------------------------------------------------------------------------------------------
d = Q(34); t = t_(d); u = t/d
ev(fades((tom(150*2**(1.5*u), d) + .5*tom(225*2**(1.5*u), d) + .25*u*bp(colored(len(t), r, .5), 700, 5000))*(.08+u**1.7)*(1+.3*np.sin(2*np.pi*np.cumsum(5+12*u)/SR)), .05, .012), 190, -20)
# ---- soltou (velocidade real) -------------------------------------------------------------------------------------------------------
for k in range(1, 30): ev(argola(1500 - 25*k), 232 + tempo_de(k/30)*30, -29 + k*.18, 0, .08)
ev(bonc(), FIM+1, -14.5, -.05, .25); ev(argola(700), FIM+9, -24); ev(argola(760), FIM+17, -29)
for i, (f, n) in enumerate(((268, 330), (274, 262))): ev(marimba(n, .5, .14), f, -22)
# ---- volta: tudo de trás para frente --------------------------------------------------------------------------------------------------
z = G.whoosh(Q(20), r, .85, 300, 4000)[..., ::-1]; ev(z, 292, -21)
tt = t_(Q(20)); ev(fades(tom(300+900*(tt/tt[-1])**2 + 60*np.sin(2*np.pi*14*tt), Q(20)), .02, .02), 292, -27)
# ---- câmera lenta: grave de sopro e cada volta como gota ----------------------------------------------------------------------------------
a, b = 312, 426; q0, q1 = 232-1.2, FIM-1
mapa = lambda s: a + (232 + s*30 - q0)/(q1-q0)*(b-a)
d = Q(124); t = t_(d); ev(fades((tom(55, d) + .5*tom(82.4, d) + .5*lp(colored(len(t), r, 1), 260))*(1+.12*np.sin(2*np.pi*.7*t)), .25, .3), 312, -25, 0, .3)
for k in range(1, 22):
    f = mapa(tempo_de(k/22))
    if f < 424: ev(argola(900 - 14*k), f, -27, .12*(-1)**k, .5)
for i, n in enumerate((523, 659, 784)): ev(sino(n), 372+i*3, -20, 0, .35)  # a certa acende
ev(G.whoosh(Q(14), r, .8, 300, 2500)[..., ::-1], 426, -26)
# ---- a notícia desce: cinco recados, cada um mais grave, sobre um acorde que espera ------------------------------------------------------------
lento = lambda s: 464 + s/TC*(620-464)
for i in range(5):
    u = 1 - np.sqrt(1 - i/4) if i < 4 else .985
    f = lento(tempo_de(u)) + (1 if i == 0 else 0); n = (880, 784, 659, 587, 494)[i]
    ev(pop(n*.9), f, -20, -.35, .2); ev(marimba(n, .4, .12), f+2, -20, -.35, .25)
d = Q(168); t = t_(d); ev(fades(sum(tom(n*(1+.002*np.sin(2*np.pi*.5*t+n)), d) for n in (196, 293.7, 392*1.0)) * (.35+.65*(t/d)**2), .5, .04), 452, -29, 0, .3)
# ---- chegou! -----------------------------------------------------------------------------------------------------------------------------------
for i, n in enumerate((523, 659, 784, 1047)): ev(sino(n), 621+i*2, -18, 0, .35)
ev(bonc(), 628, -14, -.05, .25); ev(argola(700), 641, -25)
for i, n in enumerate((392, 440, 392, 523)): ev(marimba(n, .3, .08), 652+i*5, -22)
# ---- pergunta nova: fica no ar ---------------------------------------------------------------------------------------------------------------------
ev(G.whoosh(.5, r, .3, 400, 3000), 688, -23)
for i, n in enumerate((392, 523, 587, 784)): ev(marimba(n), 697+i*3, -20, (i-1.5)*.12)
ev(G.whoosh(1.1, r, .6, 250, 1400), 716, -28); ev(sino(740, 1.6, .6), 752, -23, 0, .4)

# ---- ambiente do campinho, que cala antes de soltar e na câmera lenta -------------------------------------------------------------------------------
T = np.arange(N)/SR
vol = np.interp(T, [0, Q(190), Q(222), Q(236), Q(260), Q(292), Q(312), Q(426), Q(450), Q(600), Q(625), Q(760), 26], [.9, .8, .02, .3, .9, .3, .04, .04, .4, .3, .9, .9, .6])
passaro = G.bird_chirps(DUR, r, .5); passaro = st(passaro) if np.ndim(passaro) == 1 else passaro; brisa = G.breeze(DUR, r, 1.0, .2, 800); brisa = st(brisa) if np.ndim(brisa) == 1 else brisa
seco += (norm_to(passaro, -38, "integrated")[:, :N] + norm_to(brisa, -38, "integrated")[:, :N]) * vol

x = seco + convolve_st(molhado, make_ir(.8, 5, early=[(.03, .4, -.5), (.06, .3, .6)], density_lp=5000))[:, :N]*.5
x *= 10**((-16.5 - integrated(x))/20); teto = 10**(-3/20)
env = np.abs(x).max(0); jan = ns(.004); env = np.maximum.reduce([np.roll(env, k) for k in range(-jan, jan+1, 8)])
g = np.minimum(1, teto/np.maximum(env, 1e-9)); k = np.hanning(jan*2+1); x = lp(np.clip(x*np.convolve(g, k/k.sum(), "same"), -teto, teto), 17000)
x[:, -ns(.15):] *= np.linspace(1, 0, ns(.15))
write_wav(os.path.join(AQUI, "mix.wav"), x); print("LUFS", round(integrated(x), 1), "pico", round(true_peak(x), 1))
for a_, b_ in ((0, 7), (6.3, 7.7), (7.5, 8.5), (10.4, 14), (14.5, 20.6), (20.6, 23), (23, 26)): print(a_, b_, round(20*np.log10(np.sqrt((x[:, ns(a_):ns(b_)]**2).mean())+1e-9), 1), "dB rms")
