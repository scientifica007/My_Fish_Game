from pathlib import Path
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parent
base=np.array(Image.open(root/'fish.webp').convert('RGBA'))[140:540,898:1265]
y,x=np.mgrid[0:400,0:367]
roi=(x>=246)&(y<=229)&(base[:,:,3]>245)
assert roi.any()
patches=[]
for f in sorted(root.glob('*-patch.png')):
    a=np.array(Image.open(f).convert('RGBA'))
    assert a.shape==(400,367,4)
    assert np.all(a[:,:,3][roi]==0),f.name
    assert np.any(a[:,:,3]>0),f.name
    patches.append(a)
    print(f.name,'PASS',int(roi.sum()),'protected eye pixels')
# The shader blends deltas relative to the original. Test mixed and partial weights.
assert len(patches)==6
for weights in [np.full(6,1/6),np.array([.4,.6,0,0,0,0]),np.array([0,0,0,0,0,.5])]:
    rgb=base[:,:,:3].astype(float)
    for w,a in zip(weights,patches):
        rgb+=w*(a[:,:,3:4]/255)*(a[:,:,:3].astype(float)-base[:,:,:3])
    assert np.array_equal(rgb[roi],base[:,:,:3][roi])
print('3 mixed/partial expression cases PASS: protected pixels identical to original')
