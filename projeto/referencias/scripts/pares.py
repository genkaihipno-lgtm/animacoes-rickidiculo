import os, cv2, numpy as np
for r in (2,3,4):
    fs = sorted(os.listdir(f"ref{r}/folhas"))
    fs = [f for f in fs if f.startswith("folha_")]
    for k in range(0, len(fs), 2):
        ims = [cv2.imread(f"ref{r}/folhas/{f}") for f in fs[k:k+2]]
        w = max(i.shape[1] for i in ims)
        ims = [cv2.copyMakeBorder(i, 0, 0, 0, w - i.shape[1], cv2.BORDER_CONSTANT, value=(255,255,255)) for i in ims]
        im = np.vstack(ims); im = cv2.resize(im, (int(im.shape[1]*0.8), int(im.shape[0]*0.8)))
        cv2.imwrite(f"ref{r}/folhas/par_{k//2:02d}.jpg", im, [cv2.IMWRITE_JPEG_QUALITY, 78])
