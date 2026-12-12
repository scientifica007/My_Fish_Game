from pathlib import Path
from PIL import Image
import numpy as np, json, hashlib
root=Path(__file__).resolve().parent
items=[('rock-stack','Rock formation','rock',5.5),('rock-arch','Stone arch','rock',7.5),('branch-coral','Branching coral','coral',3.2),('brain-coral','Brain coral','coral',3.0),('sea-grass','Sea grass','plant',2.7),('anemone','Sea anemone','plant',2.8)]
source=Image.open(root/'source-sheet.png').convert('RGBA'); assert source.size==(1536,1024)
atlas=Image.new('RGBA',(1536,1024)); records=[]
for i,(name,title,kind,width) in enumerate(items):
    x,y=(i%3)*512,(i//3)*512
    a=np.array(source.crop((x,y,x+512,y+512))); a[a[:,:,3]<=8]=0
    im=Image.fromarray(a); box=im.getbbox(); assert box
    im=im.crop(box); w,h=im.size
    assert w<=496 and h<=496,(name,w,h)
    path=root/'assets'/f'{name}.png'; im.save(path)
    ax=x+(512-w)//2; ay=y+(512-h)//2; atlas.paste(im,(ax,ay))
    records.append(dict(id=name,title=title,kind=kind,file=f'assets/{name}.png',rect=[ax,ay,w,h],size=[w,h],anchor=[.5,1.0],suggestedWorldWidth=width,collision='undefined',sha256=hashlib.sha256(path.read_bytes()).hexdigest()))
atlas.save(root/'atlas.png')
manifest=dict(version='0.6.1',atlas='atlas.png',atlasSize=list(atlas.size),alpha='straight',mipmaps=False,textureFilter='linear',assets=records)
(root/'manifest.json').write_text(json.dumps(manifest,indent=2)+'\n')
