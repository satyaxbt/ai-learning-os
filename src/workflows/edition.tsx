import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { NewYear } from "./new-year";
import s from "./workflows.module.css";

export function EditionLink({ count }: { count: number }) {
  return (
    <Link className={s.edition} lang="id" href="/pustaka/workflow/2027">
      <NewYear />
      <span>
        <small>EDISI TAHUN BARU &nbsp; / &nbsp; 2027</small>
        <strong>{count} workflow AI</strong>
        <span>
          Buka koleksi <ArrowRight size={18} />
        </span>
      </span>
    </Link>
  );
}
