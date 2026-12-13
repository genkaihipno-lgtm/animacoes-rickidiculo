# Som da demonstração do soco (30 s), todo sintetizado: python som.py -> mix.wav
# Cada passo numerado toca duas notas, um degrau acima do anterior. O zumbido do raio X some logo antes do CREC.
import os, sys
import numpy as np
AQUI = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(AQUI, "..", "estudio", "audio"))
from dsp import SR, ns, rng, lp, hp, bp, pan, st, place, fades, make_ir, convolve_st, integrated, colored, norm_to, true_peak, write_wav
import sfx_gen as G

DUR = 30.0; N = ns(DUR); Q = lambda f: f / 30.0; r = rng(1312)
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

def osso_crec():
    t = t_(.5); c = sum(np.where(t >= a, np.exp(-np.clip(t-a, 0, 9)/.006), 0)*g for a, g in ((0, 1), (.018, .7), (.041, .5), (.07, .3)))
    return fades(bp(colored(len(t), r, 0), 900, 6500)*c + .5*tom(170, .5)*np.exp(-t/.04), .0003, .05)
def soco():
    t = t_(.5); return fades(tom(70*(1+1.6*np.exp(-t/.018)), .5)*np.exp(-t/.09) + .7*bp(colored(len(t), r, .4), 250, 2400)*np.exp(-t/.014), .0004, .05)
def passo(f, n): ev(marimba(n), f, -20); ev(marimba(n*1.5), f+4, -21)   # cada passo numerado sobe um degrau

# gancho, recuo e soco
ev(marimba(392), 1, -21); ev(marimba(494), 5, -21); ev(marimba(587), 9, -20)
ev(G.whoosh(.55, r, .5, 250, 1500), 34, -25); ev(G.whoosh(.22, r, .8, 500, 5000), 60, -19); ev(soco(), 66, -12.5, .1, .25); ev(osso_crec(), 67, -22)
for i in range(4): ev(pop(620-60*i), 76+i*8, -25)
# entra na mão
ev(G.whoosh(.9, r, .5, 300, 2500), 108, -23); ev(sino(1175), 146, -23, 0, .4)
passo(160, 392); ev(pop(560), 176, -22)
passo(244, 440); ev(G.whoosh(.35, r, .7, 250, 1800), 262, -23, -.3)
ev(marimba(660), 294, -21, .3); ev(G.whoosh(.35, r, .7, 250, 1800)[..., ::-1], 296, -23, .3)
passo(356, 494)
# o osso range cada vez mais, e tudo some antes do estalo
k = 366.0
while k < 428: ev(argola(380 + 4*(k-366)), k, -29 + (k-366)*.07, .2, .2); k += 7 - (k-366)*.06
ev(G.whoosh(.5, r, .5, 250, 1800), 436, -24); passo(450, 587)
for i in range(3): ev(pop(420), 466+i*9, -25, -.2)
d = Q(84); t = t_(d); u = t/d
ev(fades((tom(110*2**(1.3*u), d) + .5*tom(165*2**(1.3*u), d))*(.1+u**1.6)*(1+.25*np.sin(2*np.pi*np.cumsum(5+10*u)/SR)), .1, .01), 446, -22)
ev(osso_crec(), 531, -19)                       # a trinca abre por dentro
ev(osso_crec(), 566, -12, .1, .3); ev(soco(), 566, -18)
for i, n in enumerate((392, 330, 262)): ev(marimba(n, .5, .15), 588+i*7, -21)
# parede intacta
ev(G.whoosh(.4, r, .5, 300, 2500), 636, -24); ev(marimba(330), 644, -21); ev(marimba(330), 652, -21); ev(sino(1318, .7, .2), 664, -24)
# comparação: 22 quadros até bater, depois 80 de gráfico
ev(G.whoosh(.35, r, .6, 300, 2500), 700, -24); ev(G.whoosh(.35, r, .8, 400, 4000), 710, -22)
ev(osso_crec(), 730, -16, -.1); ev(pop(260), 740, -19)
d = Q(72); t = t_(d); ev(fades(lp(colored(len(t), r, 1), 420)*np.sin(np.pi*t/d), .05, .1), 722, -27)
for i, n in enumerate((523, 659, 784)): ev(sino(n), 796+i*3, -20, 0, .35)
# pergunta
ev(G.whoosh(.5, r, .3, 400, 3000), 822, -23)
for i, n in enumerate((392, 523, 587, 784)): ev(marimba(n), 830+i*3, -20, (i-1.5)*.12)
ev(sino(740, 1.6, .6), 862, -23, 0, .4)
# zumbido leve do raio X (cala antes do estalo) e campinho do lado de fora
T = np.arange(N)/SR
rx = np.interp(T, [0, Q(136), Q(156), Q(540), Q(558), Q(574), Q(600), Q(632), Q(644), Q(698), Q(712), Q(818), Q(828), 30], [0, 0, 1, 1, 0, 0, .8, .8, 0, 0, .8, .8, 0, 0])
ev_ = fades((np.sin(2*np.pi*98*T) + .6*np.sin(2*np.pi*147*T) + .25*np.sin(2*np.pi*294*T))*(1+.15*np.sin(2*np.pi*.6*T)), .01, .01)
seco += norm_to(st(ev_), -33, "integrated")[:, :N]*rx
fora = np.interp(T, [0, Q(60), Q(70), Q(112), Q(140), Q(636), Q(645), Q(698), Q(706), Q(826), Q(834), 30], [.9, .9, .5, .6, 0, 0, .9, .9, 0, 0, .9, .6])
passaro = G.bird_chirps(DUR, r, .5); passaro = st(passaro) if np.ndim(passaro) == 1 else passaro; brisa = G.breeze(DUR, r, 1.0, .2, 800); brisa = st(brisa) if np.ndim(brisa) == 1 else brisa
seco += (norm_to(passaro, -38, "integrated")[:, :N] + norm_to(brisa, -38, "integrated")[:, :N])*fora

x = seco + convolve_st(molhado, make_ir(.8, 5, early=[(.03, .4, -.5), (.06, .3, .6)], density_lp=5000))[:, :N]*.5
x *= 10**((-16.5 - integrated(x))/20); teto = 10**(-3/20)
env = np.abs(x).max(0); jan = ns(.004); env = np.maximum.reduce([np.roll(env, k) for k in range(-jan, jan+1, 8)])
g = np.minimum(1, teto/np.maximum(env, 1e-9)); k = np.hanning(jan*2+1); x = lp(np.clip(x*np.convolve(g, k/k.sum(), "same"), -teto, teto), 17000)
x[:, -ns(.15):] *= np.linspace(1, 0, ns(.15))
write_wav(os.path.join(AQUI, "mix.wav"), x); print("LUFS", round(integrated(x), 1), "pico", round(true_peak(x), 1))
for a_, b_ in ((0, 2), (2.1, 3), (5, 15), (15, 18.7), (18.8, 21), (23, 27.4), (27.4, 30)): print(a_, b_, round(20*np.log10(np.sqrt((x[:, ns(a_):ns(b_)]**2).mean())+1e-9), 1), "dB rms")
