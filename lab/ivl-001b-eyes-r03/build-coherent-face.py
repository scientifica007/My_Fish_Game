from pathlib import Path
from PIL import Image
import numpy as np, cv2
root=Path(__file__).resolve().parent
src=root/'source-art'
base=np.array(Image.open(root/'fish.webp').convert('RGBA')).astype(np.float32)/255
boxes={'fear':(866,160,1225,558),'anger':(867,179,1224,552),'courage':(867,180,1223,552),'boldness':(867,176,1227,551),'determination':(867,181,1225,551),'achievement':(868,162,1228,554)}
def smooth(t):
 t=np.clip(t,0,1);return t*t*(3-2*t)
def prem(a):return np.dstack((a[:,:,:3]*a[:,:,3:4],a[:,:,3]))
def unprem(a):return np.dstack((np.divide(a[:,:,:3],a[:,:,3:4],out=np.zeros_like(a[:,:,:3]),where=a[:,:,3:4]>1e-6),a[:,:,3]))
Y,X=np.mgrid[:700,:1400];basep=prem(base)
for n,(x,y,x2,y2) in boxes.items():
 sx=367/(x2-x);sy=396/(y2-y);M=np.array([[sx,0,898-x*sx],[0,sy,143-y*sy]],np.float32)
 srcart=np.array(Image.open(src/(n+'.webp')).convert('RGBA')).astype(np.float32)/255
 warp=cv2.warpAffine(prem(srcart),M,(1400,700),flags=cv2.INTER_LINEAR)
 old=np.zeros((700,1400),np.float32);old[140:540,898:1265]=np.array(Image.open(src/(n+'-patch.png')))[:,:,3]/255
 m=np.maximum(old,smooth((X-1060)/45)*smooth((Y-113)/20)*smooth((566-Y)/20))*smooth((1320-X)/18)
 out=basep*(1-m[:,:,None])+warp*m[:,:,None]
 # Preserve the original upper silhouette left of the far brow: avoid a thin double forehead edge.
 top=(1-smooth((Y-157)/18))*(1-smooth((X-1100)/25))
 a=out[:,:,3]*(1-top)+base[:,:,3]*top
 straight=unprem(out)
 # Where no new color exists use the original color, not black.
 straight[:,:,:3]=np.where(out[:,:,3:4]>1e-6,straight[:,:,:3],base[:,:,:3]);straight[:,:,3]=a
 out=np.uint8(np.clip(straight,0,1)*255+.5)
 tile=out[110:570,860:1320]
 Image.fromarray(tile).save(root/(n+'-patch.png'))
