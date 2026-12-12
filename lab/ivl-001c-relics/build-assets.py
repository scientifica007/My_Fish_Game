from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
items=[('shell-closed','Closed scallop','shell','discovery',1.8),('shell-open','Open empty scallop','shell','discovery',1.8),('ancient-key','Ancient golden key','relic','collectible',.9),('ancient-amphora','Ancient amphora','relic','scenery',2.0),('violet-crystals','Violet crystals','crystal','scenery',2.5),('spiral-fragment','Spiral stone fragment','relic','collectible',1.4)]
source=Image.open(root/'source-sheet.png').convert('RGBA'); assert source.size==(1536,1024)
cell=480; atlas=Image.new('RGBA',(3*cell,2*cell)); records=[]
(root/'assets').mkdir(exist_ok=True)
for i,(name,title,kind,role,width) in enumerate(items):
    x,y=(i%3)*512,(i//3)*512
    a=np.array(source.crop((x,y,x+512,y+512)))
    # Source has a low-opacity colored veil; remove it and remap object opacity.
    alpha=np.clip((a[:,:,3].astype(float)-80)/150,0,1)
    a[:,:,3]=np.rint(alpha*255).astype('uint8'); a[a[:,:,3]==0]=0
    assert not any(np.any(edge[:,3]) for edge in (a[0],a[-1],a[:,0],a[:,-1])),name
    im=Image.fromarray(a); box=im.getbbox(); assert box
    im=im.crop(box); w,h=im.size
    assert w<=cell-16 and h<=cell-16,(name,w,h)
    path=root/'assets'/f'{name}.png'; im.save(path)
    ax=(i%3)*cell+(cell-w)//2; ay=(i//3)*cell+(cell-h)//2; atlas.paste(im,(ax,ay))
    records.append(dict(id=name,title=title,kind=kind,role=role,file=f'assets/{name}.png',rect=[ax,ay,w,h],size=[w,h],anchor=[.5,.5 if role=='collectible' else 1.],suggestedWorldWidth=width,collision='undefined',sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
atlas.save(root/'atlas.png')
manifest=dict(version='0.6.4',atlas='atlas.png',atlasSize=list(atlas.size),cellSize=cell,alpha='straight',mipmaps=False,textureFilter='linear',assets=records)
(root/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
