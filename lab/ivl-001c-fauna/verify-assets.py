from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
m=json.loads((root/'manifest.json').read_text()); atlas=Image.open(root/m['atlas']).convert('RGBA'); cell=m['cellSize']
assert list(atlas.size)==m['atlasSize']==[3*cell,2*cell]
assert len(m['assets'])==6 and len({a['id'] for a in m['assets']})==6
for i,a in enumerate(m['assets']):
    p=root/a['file']; assert hashlib.sha256(p.read_bytes()).hexdigest()==a['sha256']
    im=Image.open(p).convert('RGBA'); x,y,w,h=a['rect']; assert im.size==(w,h)==tuple(a['size'])
    assert im.tobytes()==atlas.crop((x,y,x+w,y+h)).tobytes()
    col,row=i%3,i//3
    assert min(x-col*cell,y-row*cell,(col+1)*cell-x-w,(row+1)*cell-y-h)>=8
    alpha=np.array(im)[:,:,3]; assert np.any(alpha==0) and alpha.max()>245
    assert a['anchor']==[.5,.5]
    for width in (32,64,128):
        thumb=im.resize((width,round(h*width/w)),Image.Resampling.LANCZOS)
        assert np.array(thumb)[:,:,3].max()>230
    print(a['id'],'PASS: hash, atlas roundtrip, padding, alpha, anchor, thumbnail opacity')
# Verify partially transparent pixels in jellyfish were retained, not made opaque.
source=np.array(Image.open(root/'source-sheet.png').convert('RGBA'))[512:1024,512:1024,3]
expected=source[(source>8)&(source<245)].size
actual=np.array(Image.open(root/'assets/jellyfish.png'))[:,:,3]
assert expected==np.count_nonzero((actual>8)&(actual<245)) and expected>0
print('Jellyfish intermediate alpha retained:',expected,'pixels PASS')
print('Atlas decoded RGBA8 bytes:',atlas.width*atlas.height*4)
