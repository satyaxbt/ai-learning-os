"""Tampilkan bukti perubahan gerak di atas grafik hasil ukur."""
import subprocess, sys
from PIL import Image, ImageDraw, ImageFont
from bedah import tulis
def video(path):
    return subprocess.Popen(["ffmpeg","-v","error","-i",path,"-frames:v","144","-vf","fps=24,scale=640:360","-an","-pix_fmt","rgb24","-f","rawvideo","pipe:1"],stdout=subprocess.PIPE)
kiri=video(sys.argv[1] if len(sys.argv)>1 else "acuan.mp4")
kanan=video("arah-baru.mp4")
grafik=Image.open("kurva.png").resize((1280,360))
font=ImageFont.load_default(size=24)
def compose(f):
    output=Image.new("RGB",(1280,720))
    for i,p in enumerate([kiri,kanan]):
        frame=p.stdout.read(640*360*3)
        if len(frame)!=640*360*3:raise ValueError("Klip kurang dari enam detik")
        output.paste(Image.frombytes("RGB",(640,360),frame),(640*i,0))
    output.paste(grafik,(0,360))
    d=ImageDraw.Draw(output)
    d.text((33,22),"Acuan",fill="#21203D",font=font)
    d.text((674,22),"Desain baru",fill="#FFF0C5",font=font)
    x=f*8+65
    d.line((x,397,x,678),width=4,fill="#FC867B")
    return output
try:tulis("perbandingan.mp4",compose)
finally:
    for p in [kiri,kanan]:
        p.stdout.close()
        if p.poll() is None:p.terminate()
        p.wait()
