"""Repaint eye interiors with separated iris sprites, without stretching original eye pixels.
The head and eyelid contours are retained; the rest of the v0.5.1 smile is unchanged.
Usage: python build-swim-face.py [path to original v0.5.1 swim-patch.png]
"""
from pathlib import Path
from PIL import Image
import numpy as np, sys
root=Path(__file__).resolve().parent
source=Path(sys.argv[1]) if len(sys.argv)>1 else root/'swim-patch-v051.png'
base=np.array(Image.open(root/'fish.webp').convert('RGBA'))[110:570,860:1320].copy()
out=np.array(Image.open(source).convert('RGBA'))
# Start again from the original eye contours, not the warped old gaze.
out[:260]=base[:260]
# Restore the complete eye area, including its lower boundary.
out[260:266,:270]=base[260:266,:270]
scl=np.zeros_like(base);scl[30:430,38:405]=np.array(Image.open(root/'sclera.png').convert('RGBA'))
ir=np.array(Image.open(root/'irises.png').convert('RGBA'))
# Position both pupils toward the snout; keep them within the fixed eye aperture.
# The far eye is narrower by perspective and is partially occluded at the right.
Y,X=np.mgrid[:460,:460]
for far,box,center,size in [(False,(85,131,180,237),(225,202),(70,92)),(True,(253,108,327,207),(354,175),(44,78))]:
 x1,y1,x2,y2=box
 im=Image.fromarray(ir[y1:y2,x1:x2]).resize(size,Image.Resampling.LANCZOS)
 layer=Image.new('RGBA',(460,460));layer.paste(im,(round(center[0]-size[0]/2),round(center[1]-size[1]/2)))
 pupil=np.array(layer).astype(np.float32)/255
 mask=scl[:,:,3].astype(np.float32)/255
 mask*= (X>285) if far else (X<285)
 # Add subtle shading near lid edges while retaining a clean white eye.
 white=scl[:,:,:3].astype(np.float32)/255
 rgb=white*(1-pupil[:,:,3:4])+pupil[:,:,:3]*pupil[:,:,3:4]
 out[:,:,:3]=np.rint(np.clip(out[:,:,:3]/255*(1-mask[:,:,None])+rgb*mask[:,:,None],0,1)*255).astype(np.uint8)
out[:,:,3]=base[:,:,3]
Image.fromarray(out).save(root/'swim-patch.png')
