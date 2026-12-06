import cv2, numpy as np
cap = cv2.VideoCapture("videos/ref1.mp4"); cap.set(cv2.CAP_PROP_POS_FRAMES, 150); ok, im = cap.read()
band = im[1300:1500]; hsv = cv2.cvtColor(band, cv2.COLOR_BGR2HSV)
yel = band[(hsv[...,0] > 15) & (hsv[...,0] < 35) & (hsv[...,1] > 120) & (hsv[...,2] > 180)]
wh = band[(hsv[...,1] < 30) & (hsv[...,2] > 230)]
print("amarelo", np.median(yel, 0)[::-1] if len(yel) else None, "branco", np.median(wh, 0)[::-1] if len(wh) else None)
rows = np.where(((hsv[...,1] < 30) & (hsv[...,2] > 230)).sum(1) > 20)[0]
print("linhas de texto y:", 1300 + rows.min(), 1300 + rows.max(), "-> centro %.1f%% da altura" % ((1300 + (rows.min()+rows.max())/2)/1920*100))
for r, f in ((1, 150), (2, 1300), (4, 2300)):
    c = cv2.VideoCapture(f"videos/ref{r}.mp4"); c.set(cv2.CAP_PROP_POS_FRAMES, f); ok, im = c.read()
    print(f"ref{r} q{f} cantos (vinheta):", [int(im[y, x].mean()) for y, x in ((20, 20), (960, 540), (1900, 1060))])
