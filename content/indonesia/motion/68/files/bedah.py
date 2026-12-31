"""Membaca gerak pada satu shot 6 detik, lalu memakai kurvanya pada ident baru."""
import csv, math, sys, subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw

W,H,FPS,N=1280,720,24,144
TARGET=(26,85,227)  # Warna inti satu objek. Hindari warna yang muncul di dua tempat.
TOLERANSI=48
def masuk(a,b,t):
    x=np.clip((t-a)/(b-a),0,1)
    return x*x*(3-2*x)
def tulis(path,fn):
    if Path(path).exists(): raise SystemExit("Pindahkan file lama dulu: "+path)
    cmd=["ffmpeg","-v","error","-n","-f","rawvideo","-pixel_format","rgb24","-video_size","1280x720","-framerate","24","-i","pipe:0","-an","-c:v","libx264","-crf","17","-pix_fmt","yuv420p","-threads","2",path]
    p=subprocess.Popen(cmd,stdin=subprocess.PIPE)
    for f in range(N): p.stdin.write(fn(f).tobytes())
    p.stdin.close()
    if p.wait(): raise RuntimeError("Gagal menulis MP4")
def acuan(f):
    im=Image.new("RGB",(W,H),"#FFF4D8");d=ImageDraw.Draw(im)
    for j in range(23):d.line((42+j*54,80,42+j*54,640),fill="#EDDFBF",width=1)
    for r in [70,105,140,175]:
        d.ellipse((1010-r,360-r,1010+r,360+r),outline="#FB904B",width=6)
    d.line((115,360,1020,360),fill="#301728",width=4)
    x=180-56*masuk(6,20,f)+886*masuk(20,62,f)
    if f>62:x+=89*math.exp(-(f-62)*.072)*math.sin((f-62)*.25)
    y=360-147*math.sin(math.pi*masuk(20,62,f))
    d.rounded_rectangle((x-78,y-78,x+78,y+78),radius=46,fill=TARGET)
    d.ellipse((x-11,y-11,x+11,y+11),fill="#fff4d8")
    return im

def ukur(path):
    # Baca 144 frame lewat pipa. Gunakan satu warna dominan yang terisolasi.
    p=subprocess.Popen(["ffmpeg","-v","error","-i",path,"-vf","fps=24,scale=1280:720","-frames:v","144","-an","-f","rawvideo","-pix_fmt","rgb24","pipe:1"],stdout=subprocess.PIPE)
    hasil=[]
    try:
        for f in range(N):
            data=p.stdout.read(W*H*3)
            if len(data)!=W*H*3:raise SystemExit("Butuh setidaknya enam detik utuh.")
            frame=np.frombuffer(data,np.uint8).reshape(H,W,3)[::3,::3,:].astype(np.int16)
            mask=np.all(np.abs(frame-np.array(TARGET,dtype=np.int16))<TOLERANSI,axis=2)
            y,x=np.nonzero(mask)
            if len(x)<36 or len(x)>mask.size*.23:raise SystemExit("Cek warna dan ukuran subjek pada f"+str(f))
            hasil.append((x.mean()*3,y.mean()*3,len(x)))
    finally:
        p.stdout.close()
        if p.poll() is None:p.terminate()
        p.wait()
    x,y,count=np.array(hasil).T
    if abs(x[-1]-x[0])<180:raise SystemExit("Pilih perpindahan horizontal setidaknya 180 px.")
    q=(x-x[0])/(x[-1]-x[0])
    with open("kurva.csv","w",newline="",encoding="utf8") as out:
        w=csv.writer(out);w.writerow(["frame","x","y","sampel","progres","dx_px_per_frame"])
        for f in range(N):w.writerow([f,round(x[f],2),round(y[f],2),int(count[f]),round(q[f],5),round(x[f]-x[max(0,f-1)],2)])
    print("Antisipasi",int(np.argmin(q)),"melewati 50%",int(np.argmax(q>=.5)),"puncak",int(np.argmax(q)),"overshoot",round(100*(max(q)-1),2),"%")
    return q

def grafik(q):
    im=Image.new("RGB",(W,H),"#182731");d=ImageDraw.Draw(im)
    for i in range(0,N,12):
        x=65+8*i;d.line((x,62,x,640),fill="#30464B",width=1)
    for y in [140,530]:d.line((65,y,1210,y),fill="#DD976E",width=3)
    d.line([(65+i*8,530-390*v) for i,v in enumerate(q)],fill="#C4FFD1",width=6)
    for i in [int(np.argmin(q)),int(np.argmax(q>=.5)),int(np.argmax(q))]:
        x=65+i*8;y=530-390*q[i]
        d.ellipse((x-11,y-11,x+11,y+11),fill="#FFC769")
    from PIL import ImageFont
    font=ImageFont.load_default(size=28)
    d.text((64,23),"Progres horizontal    /    garis 0 dan 1",fill="white",font=font)
    for i in range(0,N,24):d.text((65+8*i,657),str(i)+"f",fill="white",font=font)
    im.save("kurva.png")
def baru(f,q):
    # Siluet, palet, arah sumbu dan susunan baru. Hanya progres x yang diambil.
    im=Image.new("RGB",(W,H),"#1C1433");d=ImageDraw.Draw(im)
    for i in range(9):
        r=188+i*45;d.ellipse((640-r,360-r,640+r,360+r),outline="#3D3052",width=2)
    for k in range(24):
        v=q[max(0,f-k//2)]
        a=(k/24)*2*math.pi+v*math.pi*.82
        r=68+v*164+32*math.sin(4*a+v*4)
        x=640+r*math.cos(a);y=360+r*math.sin(a)
        b=a+.95*v
        def pt(dx,dy):return x+dx*math.cos(b)-dy*math.sin(b),y+dx*math.sin(b)+dy*math.cos(b)
        tinta=["#FF7960","#FFD972","#BBC9FF"][k//8]
        d.polygon([pt(67,0),pt(-28,39),pt(-7,0),pt(-28,-39)],fill=tinta)
    z=22+q[f]*38
    d.ellipse((640-z,360-z,640+z,360+z),fill="#FFF5D7")
    return im
if __name__=="__main__":
    file=sys.argv[1] if len(sys.argv)>1 else "acuan.mp4"
    if file=="acuan.mp4" and not Path(file).exists():tulis(file,acuan)
    q=ukur(file)
    grafik(q)
    tulis("arah-baru.mp4",lambda f:baru(f,q))
