from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
items=[('white-pearl','White pearl','common','collectible',.65),('gold-pearl','Golden pearl','rare','collectible',.72),('black-pearl','Black pearl','exceptional','collectible',.75),('gold-coin','Ancient gold coin','common','collectible',.65),('cyan-gem','Cyan gemstone','rare','collectible',.85),('treasure-chest','Open treasure chest','exceptional','discovery',2.7)]
source=Image.open(root/'source-sheet.png').convert('RGBA'); assert source.size==(1536,1024)
cell=448; atlas=Image.new('RGBA',(3*cell,2*cell)); records=[]
(root/'assets').mkdir(exist_ok=True)
for i,(name,title,rarity,role,width) in enumerate(items):
    x,y=(i%3)*512,(i//3)*512
    a=np.array(source.crop((x,y,x+512,y+512))); a[a[:,:,3]<=8]=0
    assert not any(np.any(edge[:,3]) for edge in (a[0],a[-1],a[:,0],a[:,-1])),name
    im=Image.fromarray(a); box=im.getbbox(); assert box
    im=im.crop(box); w,h=im.size
    assert w<=cell-16 and h<=cell-16,(name,w,h)
    path=root/'assets'/f'{name}.png'; im.save(path)
    ax=(i%3)*cell+(cell-w)//2; ay=(i//3)*cell+(cell-h)//2; atlas.paste(im,(ax,ay))
    records.append(dict(id=name,title=title,kind='treasure',rarity=rarity,role=role,file=f'assets/{name}.png',rect=[ax,ay,w,h],size=[w,h],anchor=[.5,1.0 if role=='discovery' else .5],suggestedWorldWidth=width,collision='undefined',sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
atlas.save(root/'atlas.png')
manifest=dict(version='0.6.3',atlas='atlas.png',atlasSize=list(atlas.size),cellSize=cell,alpha='straight',mipmaps=False,textureFilter='linear',assets=records)
(root/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
