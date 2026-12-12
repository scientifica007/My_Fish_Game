from pathlib import Path
from PIL import Image
import numpy as np
root=Path(__file__).resolve().parent
base=np.array(Image.open(root/'fish.webp').convert('RGBA'))[110:570,860:1320]
pose=np.array(Image.open(root/'swim-patch.png').convert('RGBA'))
assert pose.shape==(460,460,4) and np.array_equal(base[:,:,3],pose[:,:,3])
y,x=np.mgrid[:460,:460]
for x1,x2,y1,y2,minimum in [(145,235,178,245,15),(310,365,150,219,3)]:
    roi=(x>=x1)&(x<=x2)&(y>=y1)&(y<=y2)
    def center(a):
        m=roi&(a[:,:,0]<85)&(a[:,:,1]<65)&(a[:,:,2]<65)
        return x[m].mean()
    shift=center(pose)-center(base)
    assert shift>minimum
    print('dark pupil-region centroid shift:',round(shift,2),'px toward snout')
print('Original alpha identical; both eye regions shift toward snout. This is a pixel proxy, not a perceptual gaze test.')
