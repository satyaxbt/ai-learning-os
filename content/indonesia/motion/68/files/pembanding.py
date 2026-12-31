"""Bandingkan onset dan waktu akhir yang sama. Ubah profil gerak saja."""
import csv
from bedah import tulis, baru, N
with open("kurva.csv",encoding="utf-8") as file:
    rows=list(csv.DictReader(file))
if len(rows)!=N:raise ValueError("Perlu 144 nilai progres.")
# Batas gerak utama acuan latihan dari f20 sampai f62.
# Ubah dua angka ini sesuai klipmu, bila memakai video lain.
start=20
stop=62
lin=[max(0,min(1,(f-start)/(stop-start))) for f in range(N)]
tulis("linear.mp4",lambda f:baru(f,lin))
