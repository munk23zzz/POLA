import { classes } from "@/shared/styles/classes";
import { PageTitle } from "@/shared/ui/PageTitle";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
export function Guide() {
  const nav = useNavigate();
  return (
    <div className={classes("content-shell narrow")}>
      <PageTitle
        label="Cara melapor"
        title="Mulai dari cerita. Lanjut sesuai kesiapan."
        description="Anda dapat bercerita melalui AI atau mengisi formulir sendiri."
      />
      <div className={classes("guide-steps")}>
        {[
          [
            "Pilih cara bercerita",
            "Mulai dari composer di beranda atau pilih formulir. Tidak perlu menentukan istilah hukum.",
          ],
          [
            "Periksa dan perbaiki",
            "Baca ringkasan dan informasi yang akan disertakan. Ubah bagian yang belum tepat.",
          ],
          [
            "Pilih untuk mengirim",
            "Baca penjelasan penyimpanan dan berikan persetujuan sebelum Kirim aduan.",
          ],
          [
            "Simpan akses dan pantau",
            "Simpan nomor referensi dan kode secara terpisah dari orang lain. Gunakan Riwayat untuk melihat status.",
          ],
        ].map(([h, p], i) => (
          <div key={h}>
            <span>{i + 1}</span>
            <div>
              <h2>{h}</h2>
              <p>{p}</p>
            </div>
          </div>
        ))}
      </div>
      <div className={classes("actions")}>
        <button className={classes("primary")} onClick={() => nav("/user/chat")}>
          Mulai bercerita <ArrowRight size={16} />
        </button>
        <button onClick={() => nav("/user/lapor/formulir")}>Isi formulir aduan</button>
      </div>
    </div>
  );
}
