import cv2, numpy as np
picks = [(1,150),(1,165),(1,2312),(2,3590),(3,1196),(3,1690),(4,1569),(4,3060),(2,1980),(1,1318)]
tiles = []
for r, f in picks:
    cap = cv2.VideoCapture(f"videos/ref{r}.mp4"); cap.set(cv2.CAP_PROP_POS_FRAMES, f); ok, im = cap.read()
    im = cv2.resize(im, (540, 960)); cv2.putText(im, f"ref{r} q{f}", (8, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0,0,255), 2); tiles.append(im)
row1, row2 = np.hstack(tiles[:5]), np.hstack(tiles[5:])
cv2.imwrite("estudo_rostos.jpg", np.vstack([row1, row2]), [cv2.IMWRITE_JPEG_QUALITY, 85])
