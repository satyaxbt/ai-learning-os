"""Asisten klip lokal. Python 3.11+, FFmpeg dengan libass. ASR opsional memakai faster-whisper."""
import argparse
import json
import subprocess
from pathlib import Path

def baca(nama):
    return json.loads(Path(nama).read_text(encoding='utf-8-sig'))

def tulis(nama, s):
    with Path(nama).open('x', encoding='utf-8') as f:
        f.write(s)

def jam(ms):
    t, ms = divmod(ms, 1000)
    t, detik = divmod(t, 60)
    jam, menit = divmod(t, 60)
    return f'{jam:02}:{menit:02}:{detik:02},{ms:03}'

def transkrip(args):
    from faster_whisper import WhisperModel
    model = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=3,
                         local_files_only=args.offline)
    hasil, info = model.transcribe('sumber.mp4', language=args.bahasa,
                                    beam_size=5, word_timestamps=True)
    data = []
    grup = []
    def tambah():
        if not grup:
            return
        data.append(dict(id=len(data)+1, awal=round(grup[0].start, 3),
                         akhir=round(grup[-1].end, 3),
                         teks=''.join(w.word for w in grup).strip()))
        grup.clear()
    for seg in hasil:
        for kata in seg.words or []:
            if grup and (kata.end-grup[0].start > 3.2 or
                         len(''.join(w.word for w in grup)+kata.word) > 38):
                tambah()
            grup.append(kata)
            if kata.word.rstrip().endswith(('.', '?', '!')):
                tambah()
        tambah()
    if not data:
        raise ValueError('Tidak ada ucapan. Gunakan video bersuara atau transkrip manual.')
    tulis('ucapan.json', json.dumps(data, indent=2, ensure_ascii=False))
    print(info.language, len(data), 'potongan. Cocokkan kata dan waktu terhadap video asli.')

def potong(args):
    data = baca('ucapan.json')
    pilih = baca('pilihan.json')
    nomor = [r['id'] for r in data]
    if nomor != list(range(1, len(data)+1)):
        raise ValueError('Gunakan id berurutan mulai dari 1.')
    i, j = pilih['dari_id'], pilih['sampai_id']
    if type(i) is not int or type(j) is not int or not 1 <= i <= j <= len(data):
        raise ValueError('Batas id tidak sah.')
    durasi = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration',
                                             '-of','csv=p=0','sumber.mp4'], text=True).strip())
    awal = round(data[i-1]['awal'] * 1000)
    akhir = round(data[j-1]['akhir'] * 1000)
    if awal < 0 or akhir-1000*durasi > 2 or not 1000 <= akhir-awal <= 90000:
        raise ValueError('Batas waktu harus berada dalam sumber dan panjang klip 1 hingga 90 detik.')
    lalu=0
    cue=[]
    for n,row in enumerate(data[i-1:j],1):
        a,b = round(row['awal']*1000)-awal, round(row['akhir']*1000)-awal
        teks = row['teks'].strip()
        if not teks or any(k in teks for k in ('\n','{','}','<','>','\\')) or a<lalu or b<=a:
            raise ValueError('Periksa teks, durasi nol atau tumpang tindih di id '+str(row['id']))
        if len(teks)>42 or len(teks)*1000/(b-a)>20:
            print('Periksa keterbacaan id',row['id'])
        cue.append(f'{n}\n{jam(a)} --> {jam(b)}\n{teks}\n')
        lalu=b
    vf={'tengah':'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920',
        'utuh':'scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=0x17212c'}[pilih['bingkai']]
    vf+=",setsar=1,subtitles=klip.srt:force_style='FontName=Arial,FontSize=13,Outline=1,MarginV=46,Alignment=2'"
    if Path('klip.mp4').exists():
        raise FileExistsError('Gunakan folder baru untuk revisi.')
    tulis('klip.srt','\n'.join(cue))
    subprocess.run(['ffmpeg','-hide_banner','-v','error','-n','-ss',str(awal/1000),'-i','sumber.mp4',
                    '-t',str((akhir-awal)/1000),'-vf',vf,'-r','30','-c:v','libx264','-threads','3','-crf','18',
                    '-pix_fmt','yuv420p','-c:a','aac','-movflags','+faststart','klip.mp4'],check=True)
    print('klip.mp4', (akhir-awal)/1000,'detik',len(cue),'cue')

if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('aksi',choices=['transkrip','potong'])
    p.add_argument('--bahasa',default='id')
    p.add_argument('--offline',action='store_true')
    a=p.parse_args()
    (transkrip if a.aksi=='transkrip' else potong)(a)
