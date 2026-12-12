from pathlib import Path
from PIL import Image
import cv2,numpy as np
root=Path(__file__).resolve().parent
base=np.array(Image.open(root/'fish.webp').convert('RGBA'))
boxes={'fear':(866,160,1225,558),'anger':(867,179,1224,552),'courage':(867,180,1223,552),'boldness':(867,176,1227,551),'determination':(867,181,1225,551),'achievement':(868,162,1228,554)}
Y,X=np.mgrid[110:570,860:1320]
roi=(X>=1105)&(X<1280)&(Y>=180)&(Y<=350)
for n,(x,y,x2,y2) in boxes.items():
 a=np.array(Image.open(root/'source-art'/(n+'.webp')).convert('RGBA')).astype(np.float32)/255
 a[:,:,:3]*=a[:,:,3:4]
 sx,sy=367/(x2-x),396/(y2-y)
 M=np.array([[sx,0,898-x*sx],[0,sy,143-y*sy]],np.float32)
 w=cv2.warpAffine(a,M,(1400,700),flags=cv2.INTER_LINEAR)[110:570,860:1320]
 w[:,:,:3]=np.divide(w[:,:,:3],w[:,:,3:4],out=np.zeros_like(w[:,:,:3]),where=w[:,:,3:4]>1e-6)
 tile=np.array(Image.open(root/(n+'-patch.png')).convert('RGBA'))
 expected=np.uint8(np.clip(w,0,1)*255+.5)
 # Original eye cannot leak through at a full expression; source eye is a single coherent painting.
 print(n,'max alpha delta',np.max(np.abs(tile[:,:,3][roi].astype(int)-expected[:,:,3][roi].astype(int)))); assert np.max(np.abs(tile[:,:,3][roi].astype(int)-expected[:,:,3][roi].astype(int)))<=1,n
 opaque=roi&(expected[:,:,3]>0)
 assert np.max(np.abs(tile[:,:,:3][opaque].astype(int)-expected[:,:,:3][opaque].astype(int)))<=1,n
 assert np.count_nonzero(np.any(tile[:,:,:3]!=base[110:570,860:1320,:3],axis=2)&roi&(tile[:,:,3]>245))>1000,n
 print(n,'PASS: source far-eye RGBA reproduced; original eye not retained')
