"""Create a forward-looking relaxed face tile from the approved original and courage pose.
Only eye interiors and the mouth/cheek region are edited; alpha is preserved.
Requires Pillow, NumPy, OpenCV for regeneration, not at runtime.
"""
from pathlib import Path
import cv2
import numpy as np
from PIL import Image
root=Path(__file__).resolve().parent
crop=np.array(Image.open(root/'fish.webp').convert('RGBA'))[110:570,860:1320].copy()
Y,X=np.mgrid[:460,:460].astype(np.float32)
mx=X.copy()
# Fixed interior eye contours. Inverse monotone mapping moves iris toward snout;
# neither eyelid outline nor head silhouette is intentionally moved.
eyes=[([(136,180,199),(145,153,219),(158,141,231),(178,131,241),(198,126,247),(220,126,250),(240,132,248),(251,146,243),(258,184,232),(263,214,223)],.26), ([(116,316,329),(123,306,342),(137,301,354),(155,301,362),(175,306,368),(195,314,369),(214,325,365),(226,338,358),(232,347,351)],.25)]
for rows,shift in eyes:
    for y in range(rows[0][0],rows[-1][0]+1):
        l,r=[np.interp(y,[p[0] for p in rows],[p[i] for p in rows]) for i in (1,2)]
        w=r-l
        xx=np.arange(max(0,int(np.ceil(l))),min(460,int(np.floor(r))+1))
        t=(xx-l)/w
        a=shift*min(1,(y-rows[0][0])/12,(rows[-1][0]-y)/10)
        z=t.copy()
        for _ in range(18):
            z=np.clip(z-(z+a*np.sin(np.pi*z)-t)/(1+a*np.pi*np.cos(np.pi*z)),0,1)
        mx[y,xx]=l+w*z
out=cv2.remap(crop,mx,Y,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
out[:,:,3]=crop[:,:,3]
# Replace the broad camera-facing grin with the existing painted closed smile.
# Feather only surrounding skin and preserve the original alpha.
smile=np.array(Image.open(root/'courage-patch.png').convert('RGBA'))
def smooth(x):
    x=np.clip(x,0,1)
    return x*x*(3-2*x)
m=smooth((Y-260)/25)*smooth((X-170)/30)*smooth((388-X)/21)*smooth((415-Y)/32)*(smile[:,:,3]>248)*(crop[:,:,3]>248)
out[:,:,:3]=np.rint(out[:,:,:3]*(1-m[:,:,None])+smile[:,:,:3]*m[:,:,None]).astype(np.uint8)
# Remove the former grin's residual corner in the cheek, without sampling the far eye.
corner=np.zeros((460,460),np.uint8)
cv2.ellipse(corner,(362,267),(13,17),28,0,360,255,-1)
corner[(Y<246)|(crop[:,:,3]<250)]=0
filled=cv2.inpaint(out[:,:,:3].copy(),corner,5,cv2.INPAINT_TELEA)
feather=cv2.GaussianBlur(corner.astype(np.float32)/255,(7,7),1.5)*(crop[:,:,3]>248)
out[:,:,:3]=np.rint(out[:,:,:3]*(1-feather[:,:,None])+filled*feather[:,:,None]).astype(np.uint8)
Image.fromarray(out).save(root/'swim-patch.png')
