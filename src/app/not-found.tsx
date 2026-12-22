import Link from "next/link";
export default function Missing() {
  return (
    <section className="wrap section">
      <h1>Halaman belum ditemukan</h1>
      <Link className="primary" href="/jelajah">
        Kembali ke Jelajah
      </Link>
    </section>
  );
}
