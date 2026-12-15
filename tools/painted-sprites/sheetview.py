import sys
from PIL import Image
sids=sys.argv[2:]
W=Image.new('RGB',(8*300,len(sids)*2*200),(255,0,255)); k=0
for s in sids:
  for i in range(16):
    im=Image.open(f'frames/{s}/{i:02d}.png'); im.thumbnail((300,200)); W.paste(im,((k%8)*300,(k//8)*200),im); k+=1
W.save(sys.argv[1],quality=85)
