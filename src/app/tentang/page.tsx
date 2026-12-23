import Link from "next/link";
import { meta } from "@/studio/catalog";
export const metadata = meta("Tentang", "/tentang");
export default function Page() {
  return (
    <article className="wrap section prose">
      <h1>Tentang NuraiLabs</h1>
      <p>
        NuraiLabs adalah tempat belajar AI dalam bahasa Indonesia. Kamu bisa
        mulai dari nol, mencari satu ide, atau langsung membaca contoh.
      </p>
      <p>
        Kamu tidak perlu akun. Progres dan simpanan ada di browser ini. Kalau
        kamu menghapus data situs, keduanya ikut terhapus.
      </p>
      <Link href="/belajar" className="primary">
        Pilih jalur belajar →
      </Link>
      <Link href="/skill-check">Cek kebiasaan belajar AI</Link>
    </article>
  );
}
