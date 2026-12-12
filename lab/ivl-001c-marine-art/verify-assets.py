from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
m=json.loads((root/'manifest.json').read_text()); atlas=Image.open(root/m['atlas']).convert('RGBA')
assert list(atlas.size)==m['atlasSize']
assert len(m['assets'])==6 and len({a['id'] for a in m['assets']})==6
for i,a in enumerate(m['assets']):
    p=root/a['file']; assert hashlib.sha256(p.read_bytes()).hexdigest()==a['sha256']
    im=Image.open(p).convert('RGBA'); x,y,w,h=a['rect']; assert im.size==(w,h)==tuple(a['size'])
    assert im.tobytes()==atlas.crop((x,y,x+w,y+h)).tobytes()
    col,row=i%3,i//3
    assert x-col*512>=8 and y-row*512>=8 and (col+1)*512-x-w>=8 and (row+1)*512-y-h>=8
    alpha=np.array(im)[:,:,3]; assert np.any(alpha==0) and np.any(alpha>245)
    print(a['id'],'PASS: hash, atlas roundtrip, padding, alpha')
arch=np.array(Image.open(root/'assets/rock-arch.png'))[:,:,3]
h,w=arch.shape; opening=arch[int(.55*h):int(.65*h),int(.45*w):int(.55*w)]
assert np.mean(opening==0)>.95
print('Arch central opening PASS')
print('Atlas decoded RGBA8 bytes:',atlas.width*atlas.height*4)
