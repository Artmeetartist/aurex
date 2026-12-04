"""Recolour the Freight pictures per theme (original, teal, navy; cobalt keeps the
untouched originals).

Profiles:
  livery (default)  Studio stills and cut-outs: the blue containers take the
                    theme's livery hue, the orange machines/containers take the
                    theme's accent hue. Soft HSV hue masks keep edges, shading and
                    the white logos intact.
  plane             The freighter from above: only its blue tail fin (and the
                    faint blue of its glass) takes the theme's livery; the white
                    fuselage and its shading stay as they are. Alpha is kept.
  film              The Motion hero film and its posters (cobalt yard): the blue
                    world (sky, ground, haze) stays exactly as rendered in every
                    theme (a real sky); only the navy containers take the
                    theme's deep livery and the orange machines and salmon
                    containers its accent. The world and the navy containers
                    share a hue, so they are told apart by brightness: the world
                    is bright (max channel >= 0.85), the containers dark (< 0.72). Works on a picture (.jpg/.png/
                    .webp) or on the film itself (.mp4, needs a local ffmpeg).

Usage:
  python3 scripts/recolor-livery.py <file> "<out>-{t}.<ext>"                 # livery
  python3 scripts/recolor-livery.py --profile plane <file> "<out>-{t}.webp"
  python3 scripts/recolor-livery.py --profile film <file.mp4|.jpg> "<out>-{t}.<ext>"
Options: --themes original,teal,navy (default all three), --crf N (film video).
The ffmpeg binary comes from $FFMPEG, the PATH, Homebrew, or the copies already
on this machine (nothing is downloaded).

Why the plane and film profiles work in chroma space rather than HSV: a pixel is
split into its grey floor (min channel) and its chroma (max - min) along a hue.
The hue is rotated and the chroma scaled, so a pixel that is a blend of two
colours of the same hue (a white container's antialiased edge against the blue
sky) maps to the same blend of their recoloured versions: no dark halos. Blends
of the two bands (orange against blue) are rebuilt from the film's own materials
(two-material unmixing inside a 3D LUT), so a lime machine on a teal sky has a
lime-to-teal edge, not a mauve one. Every frame goes through the same LUT, so the
film is temporally stable.
"""
import argparse, os, shutil, subprocess, sys
import numpy as np
from PIL import Image


# ── livery profile (the stills; unchanged) ─────────────────────────────────────

def rgb2hsv(a):
    r,g,b=a[...,0],a[...,1],a[...,2]
    mx=a.max(-1); mn=a.min(-1); d=mx-mn
    h=np.zeros_like(mx)
    m=d>1e-6
    rc=np.where(m,(mx-r)/np.where(m,d,1),0); gc=np.where(m,(mx-g)/np.where(m,d,1),0); bc=np.where(m,(mx-b)/np.where(m,d,1),0)
    h=np.where(r==mx,bc-gc,np.where(g==mx,2+rc-bc,4+gc-rc))
    h=np.where(m,(h/6)%1,0)
    s=np.where(mx>1e-6,d/np.where(mx>1e-6,mx,1),0)
    return h,s,mx

def hsv2rgb(h,s,v):
    i=np.floor(h*6).astype(int)%6; f=h*6-np.floor(h*6)
    p=v*(1-s); q=v*(1-s*f); t=v*(1-s*(1-f))
    out=np.zeros(h.shape+(3,))
    for k,(R,G,B) in enumerate([(v,t,p),(q,v,p),(p,v,t),(p,q,v),(t,p,v),(v,p,q)]):
        sel=i==k
        out[...,0]=np.where(sel,R,out[...,0]); out[...,1]=np.where(sel,G,out[...,1]); out[...,2]=np.where(sel,B,out[...,2])
    return out

def smooth(x,e0,e1):
    t=np.clip((x-e0)/(e1-e0),0,1); return t*t*(3-2*t)

def hue_weight(h,s,center,width,soft=0.04,smin=0.18):
    d=np.abs(((h-center+0.5)%1)-0.5)
    return (1-smooth(d,width,width+soft))*smooth(s,smin,smin+0.15)

def save(o,dst):
    if dst.endswith(".jpg"): o.save(dst,quality=88,optimize=True,progressive=True)
    else: o.save(dst,quality=86,method=6)

def recolor(src,dst,blue=None,orange=None):
    im=Image.open(src); alpha=None
    if im.mode in("RGBA","LA"): alpha=im.getchannel("A")
    a=np.asarray(im.convert("RGB")).astype(np.float64)/255
    h,s,v=rgb2hsv(a)
    H,S,V=h.copy(),s.copy(),v.copy()
    for spec,center,width in((blue,0.61,0.07),(orange,0.075,0.05)):
        if not spec: continue
        th,ss,vs=spec
        w=hue_weight(h,s,center,width)
        dh=((th-h+0.5)%1)-0.5
        H=np.where(w>0,(h+w*dh)%1,H)
        S=np.clip(S*(1+w*(ss-1)),0,1)
        V=np.clip(V*(1+w*(vs-1)),0,1)
    out=(hsv2rgb(H,S,V)*255+0.5).clip(0,255).astype(np.uint8)
    o=Image.fromarray(out,"RGB")
    if alpha is not None: o.putalpha(alpha)
    save(o,dst)

# Hues: teal 180deg=0.5, lime #8dc63f ~85deg, bright lime #a3d45a ~84deg, amber #f5b323 ~41deg.
THEMES={
  # Original: deep teal-black livery, lime machines.
  "original":dict(blue=(0.50,0.72,0.62),orange=(0.236,0.62,0.80)),
  # Teal: brand teal livery, bright lime machines.
  "teal":dict(blue=(0.50,1.0,1.22),orange=(0.233,0.56,0.96)),
  # Navy: navy livery (as drawn), amber machines.
  "navy":dict(blue=(0.605,0.9,0.95),orange=(0.114,1.0,1.0)),
}


# ── chroma-space transform (plane, film) ───────────────────────────────────────

def wrap(x): return ((x+0.5)%1)-0.5

def decompose(p):
    """p (...,3) in [0,1] -> hue, chroma (max-min), floor (min), value (max)."""
    mx=p.max(-1); mn=p.min(-1); c=mx-mn
    r,g,b=p[...,0],p[...,1],p[...,2]
    safe=np.where(c>1e-9,c,1)
    h=np.where(r==mx,(g-b)/safe,np.where(g==mx,2+(b-r)/safe,4+(r-g)/safe))
    h=np.where(c>1e-9,(h/6)%1,0)
    return h,c,mn,mx

def unit(h):
    """The fully saturated colour of hue h (max channel 1, min channel 0)."""
    h6=(h%1)*6
    return np.stack([np.clip(np.abs(h6-3)-1,0,1),np.clip(2-np.abs(h6-2),0,1),np.clip(2-np.abs(h6-4),0,1)],-1)

def band_w(h,center,width,soft):
    return 1-smooth(np.abs(wrap(h-center)),width,width+soft)

def ramp(lo,v0=0.62,v1=0.86):
    """Floor scale by value: `lo` for dark objects, 1 for bright ones (whites, sky)."""
    return lambda V: lo+(1-lo)*smooth(V,v0,v1)

def chroma_transform(p,bands):
    """Recolour p (...,3, 0..1). Each band: hue `center`±`width` (+`soft` falloff) moves
    to hue `target` (offsets inside the band kept x`spread`), chroma x`kc`, floor minus
    `kf`*chroma, then x`floor` (a number or a function of value). Optional `above`/`below`
    (v0, v1) gate a band by value (max channel), so two bands can share a hue. Returns (out, confidence):
    confidence is 1 inside a band or for near-greys, lower for hues between the bands."""
    h,c,m,V=decompose(p)
    gate=smooth(c,0.006,0.04)  # pure greys keep their floor
    dh=np.zeros_like(h); kc=np.ones_like(h); kf=np.zeros_like(h); fm=np.ones_like(h); conf=np.zeros_like(h)
    for b in bands:
        w=band_w(h,b["center"],b["width"],b["soft"])
        if "above" in b: w=w*smooth(V,*b["above"])
        if "below" in b: w=w*(1-smooth(V,*b["below"]))
        conf=np.maximum(conf,w)
        dh+=w*(wrap(b["target"]-b["center"])+(b.get("spread",1)-1)*wrap(h-b["center"]))
        kc*=1+w*(b["kc"]-1)
        kf+=w*b.get("kf",0)
        f=b.get("floor",1.0); f=f(V) if callable(f) else f
        fm*=1+w*gate*(f-1)
    out=(np.maximum(m-kf*c,0)*fm)[...,None]+(c*kc)[...,None]*unit((h+dh)%1)
    conf=np.maximum(conf,1-smooth(c,0.03,0.08))
    return np.clip(out,0,1),conf

# Plane: the tail fin (#03366f, hue ~0.59) to the theme's livery. Fuselage greys are untouched.
FIN=dict(center=0.59,width=0.07,soft=0.05)
PLANE={
  # Original: deep teal-black fin (the band #0f2a2a, a touch more teal).
  "original":[dict(FIN,target=0.50,kc=0.36,kf=-0.06,floor=ramp(0.6,0.5,0.8))],
  # Teal: the brand teal (#006666).
  "teal":[dict(FIN,target=0.50,kc=0.86,kf=-0.03,floor=ramp(0.8,0.5,0.8))],
  # Navy: the navy band (#172744).
  "navy":[dict(FIN,target=0.607,kc=0.50,kf=-0.12,floor=ramp(0.7,0.5,0.8))],
}

# Film: the yard's blue world and its navy containers (both hue ~0.62, told apart by value)
# and its orange machines/containers (hue ~0.06).
BLUE=dict(center=0.62,width=0.07,soft=0.05)
SPLIT=(0.72,0.84)  # value: below = navy and grey-blue containers, cab glass; above = sky, ground, haze
WORLD=dict(BLUE,target=BLUE["center"],kc=1.0,above=SPLIT)  # identity: the real blue sky in every theme
NAVY=dict(BLUE,below=SPLIT)
ORANGE=dict(center=0.06,width=0.06,soft=0.04)
FILM={
  # Original: teal-black containers, lime machines (#8dc63f).
  "original":[WORLD,dict(NAVY,target=0.50,kc=0.33,kf=0.23,floor=ramp(0.5)),dict(ORANGE,target=0.237,spread=0.6,kc=0.72,floor=1.0)],
  # Teal: deep teal containers, bright lime (#a3d45a).
  "teal":[WORLD,dict(NAVY,target=0.50,kc=0.50,kf=0.26,floor=ramp(0.55)),dict(ORANGE,target=0.234,spread=0.6,kc=0.62,floor=1.3)],
  # Navy: deep navy containers, amber machines (#f5b323).
  "navy":[WORLD,dict(NAVY,target=0.607,kc=0.38,kf=0.18,floor=ramp(0.5)),dict(ORANGE,target=0.114,spread=0.6,kc=1.08,floor=0.55)],
}
# The film's own materials (k-means centres of its frames), for rebuilding orange/blue edges.
FILM_MATERIALS={
  "blue":["#316cf4","#1d316d","#dde5f9","#3e5798","#5c6f97","#0d172c","#2567f4","#959fb8","#afc0e7","#3f69fb","#4b71f9","#1a60f3",
          "#1058f4","#041f5a","#294290","#7a9df3","#4267e1","#4a7ef4","#3d4c6d","#244fd6","#212c45","#cddaf6","#5886f5","#3b75f4"],
  "orange":["#fd9355","#b45411","#fd8f73","#b66d48","#3b1c0f","#7a482d","#fd8846","#f1d0c1","#fb7e33","#f1b181","#f57717","#d28273",
            "#dc681b","#fb8c6a"],
}

def hexes(xs): return np.array([[int(x[i:i+2],16) for i in (1,3,5)] for x in xs],float)/255

def recolor_plane(src,dst,bands):
    im=Image.open(src).convert("RGBA")
    a=np.asarray(im).astype(np.float64)/255
    out,_=chroma_transform(a[...,:3],bands)
    o=Image.fromarray((out*255+0.5).clip(0,255).astype(np.uint8),"RGB")
    o.putalpha(im.getchannel("A"))
    save(o,dst)


# ── film: a 3D LUT per theme ───────────────────────────────────────────────────

def harmonic_fill(D,known,n):
    """Fill the displacement D (n^3,3) where `known` is False with the smooth (Laplace) interpolation of the rest."""
    import scipy.sparse as sp, scipy.sparse.linalg as spla
    idx=np.arange(n**3).reshape(n,n,n)
    U=np.flatnonzero(~known); pos=-np.ones(n**3,int); pos[U]=np.arange(len(U))
    rows=[];cols=[];rhs=np.zeros((len(U),3)); diag=np.zeros(len(U))
    for ax in range(3):
        for s in (-1,1):
            nb=np.roll(idx,-s,axis=ax); valid=np.ones_like(idx,bool)
            sl=[slice(None)]*3; sl[ax]=slice(-1,None) if s==1 else slice(0,1); valid[tuple(sl)]=False
            b=nb.ravel()[U]; v=valid.ravel()[U]
            diag+=v
            kb=v&known[b]; ub=v&~known[b]
            rhs[kb]+=D[b[kb]]
            rows.append(np.flatnonzero(ub)); cols.append(pos[b[ub]])
    r=np.concatenate(rows+[np.arange(len(U))]); c=np.concatenate(cols+[np.arange(len(U))])
    v=np.concatenate([-np.ones(len(r)-len(U)),diag])
    A=sp.csr_matrix((v,(r,c)),shape=(len(U),len(U)))
    out=D.copy()
    for ch in range(3):
        out[U,ch]=spla.cg(A,rhs[:,ch],rtol=1e-6,maxiter=4000)[0]
    return out

def unmix_fill(P,pal_a,pal_b,bands,chunk=20000):
    """Each colour in P as the best blend t*A+(1-t)*B of one material from each palette;
    returns the same blend of the recoloured materials (plus the residual) and the residual size."""
    Ta,_=chroma_transform(pal_a,bands); Tb,_=chroma_transform(pal_b,bands)
    out=np.empty_like(P); err=np.empty(len(P))
    A=pal_a[:,None,:]; B=pal_b[None,:,:]; d=A-B; dd=(d*d).sum(-1)+1e-9
    for s in range(0,len(P),chunk):
        p=P[s:s+chunk][:,None,None,:]
        t=np.clip(((p-B)*d).sum(-1)/dd,0,1)
        r=((p-(t[...,None]*A+(1-t[...,None])*B))**2).sum(-1).reshape(len(p),-1)
        j=r.argmin(1); ia,ib=np.unravel_index(j,(len(pal_a),len(pal_b)))
        tt=t.reshape(len(p),-1)[np.arange(len(p)),j][:,None]
        res=P[s:s+chunk]-(tt*pal_a[ia]+(1-tt)*pal_b[ib])
        out[s:s+chunk]=tt*Ta[ia]+(1-tt)*Tb[ib]+res
        err[s:s+chunk]=np.sqrt(r[np.arange(len(p)),j])
    return out,err

def build_lut(bands,n=65,nc=33):
    """A 256^3 lookup (uint8 rgb, index r<<16|g<<8|b): the chroma transform where a colour
    sits in a band; between the bands, the blend of the film's materials it is made of
    (falling back to a smooth harmonic fill where no blend explains it)."""
    from scipy.ndimage import map_coordinates
    g=np.linspace(0,1,n); G=np.stack(np.meshgrid(g,g,g,indexing="ij"),-1).reshape(-1,3)
    A,conf=chroma_transform(G,bands)
    gc=np.linspace(0,1,nc); Gc=np.stack(np.meshgrid(gc,gc,gc,indexing="ij"),-1).reshape(-1,3)
    Ac,cc=chroma_transform(Gc,bands)
    Hc=harmonic_fill(Ac-Gc,cc>0.995,nc).reshape(nc,nc,nc,3)
    Fill=np.stack([map_coordinates(Hc[...,ch],(G*(nc-1)).T,order=1,mode="nearest") for ch in range(3)],-1)
    gap=conf<0.995
    U,err=unmix_fill(G[gap],hexes(FILM_MATERIALS["orange"]),hexes(FILM_MATERIALS["blue"]),bands)
    t=smooth(err,0.04,0.12)[:,None]
    Fill[gap]=(1-t)*(U-G[gap])+t*Fill[gap]
    L=np.clip(G+conf[:,None]*(A-G)+(1-conf[:,None])*Fill,0,1).reshape(n,n,n,3)
    out=np.empty((256,256,256,3),np.uint8)
    gb=np.stack(np.meshgrid(np.arange(256),np.arange(256),indexing="ij"),0).reshape(2,-1)*(n-1)/255
    for r in range(256):
        co=np.vstack([np.full(gb.shape[1],r*(n-1)/255),gb])
        for ch in range(3):
            out[r,:,:,ch]=(map_coordinates(L[...,ch],co,order=1,mode="nearest").reshape(256,256)*255+0.5).clip(0,255).astype(np.uint8)
    return out.reshape(-1,3)

def apply_lut(lut,a):
    a=a.astype(np.uint32)
    return lut[(a[...,0]<<16)|(a[...,1]<<8)|a[...,2]]

def find_ffmpeg():
    for c in [os.environ.get("FFMPEG"),shutil.which("ffmpeg"),"/opt/homebrew/bin/ffmpeg","/usr/local/bin/ffmpeg",
              "/Volumes/Dev/ownit-viral-studio/tools/ffmpeg","/Volumes/Dev/ownit-meta-ads/factory/bin/ffmpeg"]:
        if c and os.path.exists(c): return c
    try:
        import imageio_ffmpeg; return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception: pass
    sys.exit("No ffmpeg on this machine (set $FFMPEG); the film needs one, pictures do not.")

def probe(ff,src):
    """(width, height, fps) of a video, from ffmpeg's banner."""
    import re
    info=subprocess.run([ff,"-hide_banner","-i",src],capture_output=True,text=True).stderr
    m=re.search(r"Video:.*?(\d{2,5})x(\d{2,5}).*?([\d.]+) fps",info)
    if not m: sys.exit("could not read "+src)
    return int(m.group(1)),int(m.group(2)),m.group(3)

def recolor_film_video(src,dst,lut,crf):
    """Decode (bt709, full chroma), recolour every frame with the same LUT, re-encode H.264
    (yuv420p bt709, +faststart, no audio), as tools/hero-film/render.sh encodes the original."""
    ff=find_ffmpeg(); w,h,fps=probe(ff,src)
    dec=subprocess.Popen([ff,"-v","error","-i",src,"-an","-fps_mode","passthrough",
        "-vf","scale=in_color_matrix=bt709:in_range=tv:flags=bicubic+accurate_rnd+full_chroma_int+full_chroma_inp,format=rgb24",
        "-f","rawvideo","-pix_fmt","rgb24","-"],stdout=subprocess.PIPE)
    enc=subprocess.Popen([ff,"-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s",f"{w}x{h}","-r",fps,"-i","-",
        "-vf","scale=out_color_matrix=bt709:out_range=tv:flags=bicubic+accurate_rnd+full_chroma_int,format=yuv420p",
        "-c:v","libx264","-preset","slow","-crf",str(crf),"-profile:v","high",
        "-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-color_range","tv",
        "-movflags","+faststart","-an",dst],stdin=subprocess.PIPE)
    size=w*h*3; n=0
    while True:
        buf=dec.stdout.read(size)
        if len(buf)<size: break
        enc.stdin.write(apply_lut(lut,np.frombuffer(buf,np.uint8).reshape(h,w,3)).tobytes()); n+=1
    enc.stdin.close(); dec.wait(); enc.wait()
    if dec.returncode or enc.returncode: sys.exit(f"ffmpeg failed on {src}")
    return n

def recolor_film_image(src,dst,lut):
    im=Image.open(src); alpha=im.getchannel("A") if im.mode in("RGBA","LA") else None
    o=Image.fromarray(apply_lut(lut,np.asarray(im.convert("RGB"))),"RGB")
    if alpha is not None: o.putalpha(alpha)
    save(o,dst)


def main():
    ap=argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    ap.add_argument("src"); ap.add_argument("dst",help='output path with {t} for the theme, e.g. "plane-{t}.webp"')
    ap.add_argument("--profile",choices=["livery","plane","film"],default="livery")
    ap.add_argument("--themes",default="original,teal,navy")
    ap.add_argument("--crf",type=int,default=None,help="film video quality (default 25 landscape, 26 portrait, as render.sh)")
    a=ap.parse_args()
    if "{t}" not in a.dst: sys.exit('dst needs a {t} placeholder')
    for t in a.themes.split(","):
        out=a.dst.replace("{t}",t)
        if os.path.abspath(out)==os.path.abspath(a.src): sys.exit("refusing to overwrite the source")
        if a.profile=="livery": recolor(a.src,out,**THEMES[t])
        elif a.profile=="plane": recolor_plane(a.src,out,PLANE[t])
        else:
            lut=build_lut(FILM[t])
            if a.src.lower().endswith((".mp4",".mov",".webm")):
                if a.crf is None:
                    w,h,_=probe(find_ffmpeg(),a.src); a.crf=26 if h>w else 25
                print(f"  {recolor_film_video(a.src,out,lut,a.crf)} frames")
            else: recolor_film_image(a.src,out,lut)
        print("wrote",out)

if __name__=="__main__":
    main()
