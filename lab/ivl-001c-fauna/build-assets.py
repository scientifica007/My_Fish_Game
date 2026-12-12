from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
items=[('blue-tang','Blue tang','fish',2.2,'tail-wave'),('butterflyfish','Butterflyfish','fish',1.8,'tail-wave'),('silver-fish','Silver schooling fish','fish',1.0,'school-tail-wave'),('sea-turtle','Sea turtle','turtle',4.5,'flipper-stroke'),('jellyfish','Jellyfish','jellyfish',2.2,'bell-pulse'),('seahorse','Seahorse','seahorse',1.1,'upright-drift')]
source=Image.open(root/'source-sheet.png').convert('RGBA'); assert source.size==(1536,1024)
cell=528; atlas=Image.new('RGBA',(3*cell,2*cell)); records=[]
(root/'assets').mkdir(exist_ok=True)
for i,(name,title,kind,width,motion) in enumerate(items):
    x,y=(i%3)*512,(i//3)*512
    a=np.array(source.crop((x,y,x+512,y+512)))
    # Preserve translucent fins and tentacles; remove only nearly invisible pixels.
    a[a[:,:,3]<=8]=0
    assert not any(np.any(edge[:,3]) for edge in (a[0],a[-1],a[:,0],a[:,-1])),name
    im=Image.fromarray(a); box=im.getbbox(); assert box
    im=im.crop(box); w,h=im.size
    assert w<=cell-16 and h<=cell-16
    path=root/'assets'/f'{name}.png'; im.save(path)
    ax=(i%3)*cell+(cell-w)//2; ay=(i//3)*cell+(cell-h)//2; atlas.paste(im,(ax,ay))
    records.append(dict(id=name,title=title,kind=kind,file=f'assets/{name}.png',rect=[ax,ay,w,h],size=[w,h],anchor=[.5,.5],suggestedWorldWidth=width,orientation='upright' if kind in ('jellyfish','seahorse') else 'right',motionProposal=motion,collision='undefined',sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
atlas.save(root/'atlas.png')
manifest=dict(version='0.6.5',atlas='atlas.png',atlasSize=list(atlas.size),cellSize=cell,alpha='straight',mipmaps=False,textureFilter='linear',assets=records)
(root/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
