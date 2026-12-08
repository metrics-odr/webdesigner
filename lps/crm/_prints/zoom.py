import sys
from PIL import Image
f,x,y,w,h,s=sys.argv[1],*map(int,sys.argv[2:6]),float(sys.argv[6]) if len(sys.argv)>6 else 2
im=Image.open('../assets/prints/'+f).convert('RGB').crop((x,y,x+w,y+h)); im=im.resize((int(w*s),int(h*s)),Image.LANCZOS); im.save('/tmp/claude-0/s/986364601349/scratchpad/z.png')
