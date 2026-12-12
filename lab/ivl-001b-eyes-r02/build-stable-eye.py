"""Generate v0.4.3 patches from the v0.4.2 directory, not recursively."""
from pathlib import Path
import sys
from PIL import Image
import numpy as np
src,dst=map(Path,sys.argv[1:3]); assert src.resolve()!=dst.resolve()
y,x=np.mgrid[0:400,0:367]
def smooth(v):
    v=np.clip(v,0,1);return v*v*(3-2*v)
mask=smooth((x-219)/27)*smooth((255-y)/26)
for f in sorted(src.glob('*-patch.png')):
    p=np.array(Image.open(f).convert('RGBA'));assert p.shape==(400,367,4)
    p[:,:,3]=np.rint(p[:,:,3]*(1-mask)).astype('uint8')
    Image.fromarray(p).save(dst/f.name)
