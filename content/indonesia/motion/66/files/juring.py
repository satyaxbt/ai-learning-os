"""Dari lingkaran ke luas. Butuh manim Community 0.22.1, tanpa LaTeX."""
from manim import Scene, Text, VGroup, Dot, Arc, Sector, Line, Polygon, FadeIn, FadeOut, Create, Write, UpdateFromAlphaFunc, UP, RIGHT, PI, TAU, linear
import numpy as np

JUMLAH=20  # Harus genap. Coba 12 atau 40 di render kedua.
R=1.83
TINTA="#F9F5E8"
MERAH="#FA7256"
EMAS="#FADB67"
BIRU="#65CDC7"

def teks(s,ukuran,warna=TINTA):
    return Text(s,font="Arial",weight="BOLD",font_size=ukuran,color=warna)

def lengkung(u):
    t=min(1,max(0,u))
    return t*t*(3-2*t)

class Juring(Scene):
    def construct(self):
        self.camera.background_color="#122322"
        n=JUMLAH
        assert 8<=n<=64 and n%2==0
        a=TAU/n
        lebar=R*np.sin(a/2)
        tinggi=R*np.cos(a/2)
        pusat=np.array([-2.95,-.22,0.])
        title=teks("Kenapa luasnya πr²?",39).move_to([0,3.02,0])
        ring=Arc(radius=R,angle=TAU,color=EMAS,stroke_width=5,arc_center=pusat)
        line=Line(pusat,pusat+R*RIGHT,color=EMAS,stroke_width=5)
        radius=teks("r",29,EMAS).move_to(pusat+[R*.53,.34,0])
        self.play(Write(title),Create(ring),run_time=1.2)
        self.play(Create(line),FadeIn(radius),run_time=.8)
        label=teks(str(n)+" juring",34).move_to([2.47,.48,0])
        detail=teks("Luasnya tetap.",24,BIRU).move_to([2.47,-.4,0])
        benda=VGroup()
        data=[]
        for k in range(n):
            # Dua warna menempati separuh keliling masing-masing.
            theta=(k+.5)*a
            atas=k<n//2
            target=PI/2 if atas else 3*PI/2
            j=n//2-1-k if atas else k-n//2
            x=(2*j-(n//2-1)+(-.5 if atas else .5))*lebar
            y=(-1 if atas else 1)*tinggi/2
            warna=MERAH if atas else BIRU
            part=Sector(radius=R,angle=a,start_angle=theta-a/2,color=warna,
                stroke_width=1.75,stroke_color="#122322",fill_opacity=1).shift(pusat)
            benda.add(part)
            data.append((part.copy(),np.array([x,y,0.]),theta,target,j))
        self.play(FadeOut(line),FadeOut(radius),FadeIn(benda),FadeIn(label),run_time=1.1)
        self.play(FadeIn(detail),FadeOut(ring),run_time=.6)
        self.wait(.8)
        self.play(FadeOut(label),FadeOut(detail),FadeOut(title),run_time=.5)
        def pindah(grup,alpha):
            for m,(asli,tujuan,sudut,akhir,j) in enumerate(data):
                u=(alpha-.2*j/(n/2-1))/.8
                p=lengkung((u-.1)/.9)
                awal=np.array([np.cos(sudut),np.sin(sudut),0])
                lift=(awal*.55+np.array([0, .56 if m<n//2 else -.56,0]))*np.sin(np.pi*lengkung(u))
                offset=(tujuan-pusat)*p+lift
                grup[m].become(asli.copy().rotate((akhir-sudut)*p,about_point=pusat).shift(offset))
        self.play(UpdateFromAlphaFunc(benda,pindah),rate_func=linear,run_time=3.5)
        atas=VGroup(*[Arc(radius=R,angle=a,start_angle=PI/2-a/2,arc_center=d[1],color=EMAS,stroke_width=5) for d in data[:n//2]])
        keterangan=teks("Setengah keliling = πr",32,EMAS).move_to([0,2.42,0])
        self.play(Create(atas),FadeIn(keterangan),run_time=1.4)
        self.wait(.6)
        # Tinggi poligon berhingga adalah r cos(π/n). Panjang busur bukan lebar tali busur.
        tinggi_uji=Line([3.6,-tinggi/2,0],[3.6,tinggi/2,0],color=BIRU,stroke_width=4)
        t=teks("→ r",25,BIRU).move_to([4.32,0,0])
        l=teks("Makin tipis juringnya, makin mirip persegi panjang.",22).move_to([0,-1.98,0])
        self.play(Create(tinggi_uji),FadeIn(t),FadeIn(l),run_time=1)
        self.wait(.5)
        hasil=teks("Luas = πr × r = πr²",32).move_to([0,-2.97,0])
        self.play(Write(hasil),run_time=1.2)
        self.wait(1.8)
