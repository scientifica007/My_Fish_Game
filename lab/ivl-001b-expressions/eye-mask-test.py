from PIL import Image
import numpy as np
from pathlib import Path
root=Path(__file__).resolve().parent
base=np.asarray(Image.open(root/'fish.webp').convert('RGBA'))[140:540,898:1265]
y,x=np.mgrid[140:540,898:1265]
roi=(x>=1145)&(y>=195)&(y<=315)&(base[:,:,3]>245)
assert roi.any()
for f in sorted(root.glob('*-patch.png')):
    a=np.asarray(Image.open(f).convert('RGBA'))
    assert a.shape==(400,367,4)
    assert (a[:,:,3][roi]==255).all(),f.name
    print(f.name, 'PASS', int(roi.sum()), 'fully opaque core pixels')
