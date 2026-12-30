"""Regenera mesh.js y fonts.css. Solo hace falta si cambia la malla o la tipografía.

Requiere: pip install nibabel numpy fonttools brotli
Uso: python3 src/prep.py CARPETA, donde CARPETA contiene:
  nl/x/   wheel de nilearn 0.14.1 descomprimido (trae la malla fsaverage5)
  fonts/  paquetes npm @fontsource-variable/newsreader 6.0.3 y hanken-grotesk 6.0.2 descomprimidos
"""
import nibabel as nib, numpy as np, base64, os, sys, tempfile
OUT=os.path.dirname(os.path.abspath(__file__)); TMP=tempfile.mkdtemp(); os.chdir(sys.argv[1])
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset
B='nl/x/nilearn/datasets/data/fsaverage5/'
P=[];S=[];F=[]
for h in ('left','right'):
    g=nib.load(B+f'pial_{h}.gii.gz'); v,f=[d.data for d in g.darrays]
    s=nib.load(B+f'sulc_{h}.gii.gz').darrays[0].data
    P.append(v);S.append(s);F.append(f)
print('same faces',(F[0]==F[1]).all(), 'sulc',np.percentile(S[0],[1,50,99]))
p=np.round(np.vstack(P)*300).astype('<i2'); s=np.concatenate(S)
lo,hi=np.percentile(s,[3,97]); s=np.clip((s-lo)/(hi-lo),0,1); s=(s*255).astype('u1')
b=lambda a:base64.b64encode(a.tobytes()).decode()
open(OUT+'/mesh.js','w').write('const CORTEX={p:"%s",s:"%s",f:"%s"};'%(b(p),b(s),b(F[0].astype('<u2'))))
chars=''.join(map(chr,range(32,127)))+'\u00a0áéíóúüñÁÉÍÓÚÜÑ¿¡°·–—−‘’“”…≤≥×±→←↑↓•ª º²'
def font(src,out,lim):
    f=TTFont(src); print([(a.axisTag,a.minValue,a.maxValue) for a in f['fvar'].axes])
    f=instancer.instantiateVariableFont(f,lim)
    f.save(out+'.ttf'); f=TTFont(out+'.ttf')
    o=subset.Options(); o.flavor='woff2'; o.layout_features=['kern','liga','mark','ccmp','tnum','lnum','locl']
    x=subset.Subsetter(o); x.populate(text=chars); x.subset(f); f.flavor='woff2'; f.save(out)
    return base64.b64encode(open(out,'rb').read()).decode()
n=font('fonts/fontsource-variable-newsreader-6.0.3/package/files/newsreader-latin-opsz-normal.woff2',TMP+'/n.woff2',{'opsz':60,'wght':(300,500)})
hk=font('fonts/fontsource-variable-hanken-grotesk-6.0.2/package/files/hanken-grotesk-latin-wght-normal.woff2',TMP+'/h.woff2',{'wght':(400,700)})
open(OUT+'/fonts.css','w').write(f'@font-face{{font-family:Newsreader;font-weight:300 500;font-display:swap;src:url(data:font/woff2;base64,{n}) format("woff2")}}\n@font-face{{font-family:"Hanken Grotesk";font-weight:400 700;font-display:swap;src:url(data:font/woff2;base64,{hk}) format("woff2")}}')
