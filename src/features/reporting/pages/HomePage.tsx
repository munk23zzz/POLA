import { classes } from "@/shared/styles/classes";
import logoMark from "@/assets/logo-mark.png";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import { ArrowUpRight, FileText, History, LockKeyhole, Sparkles } from "lucide-react";
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

export function Home({ start }: { start: (t: string) => void }) {
  const [text, setText] = useState("");
  const nav = useNavigate();
  return (
    <div className={classes("home home-v3")}>
      <section className={classes("landing-hero")} aria-labelledby="hero-title">
        <div className={classes("shell hero-split")}>
          <div className={classes("hero-copy")}>
            <Eyebrow>Mulai dengan cerita Anda</Eyebrow>
            <h1 id="hero-title">
              Ada ruang
              <br />
              untuk <em className={classes("hero-em")}>ceritamu.</em>
            </h1>
            <p className={classes("hero-sub")}>
              Tidak perlu tahu harus mulai dari mana. POLA membantu Anda menyampaikan
              kekerasan, perundungan, atau pelecehan, dengan kendali atas cerita dan
              pengirimannya.
            </p>
            <NavLink className={classes("hero-quiet")} to="/user/cara-melapor">
              Baca cara melapor
              <ArrowUpRight size={14} />
            </NavLink>
          </div>

          <div className={classes("hero-stage")}>
            <form
              className={classes("story-composer")}
              onSubmit={(e) => {
                e.preventDefault();
                start(text.trim());
              }}
            >
              <p>Percakapan ini belum menjadi aduan. Anda dapat meninjau sebelum mengirim.</p>
              <label htmlFor="initial-story" className={classes("sr-only")}>
                Cerita awal Anda
              </label>
              <textarea
                id="initial-story"
                maxLength={4000}
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Mulai ceritakan dengan kata-kata Anda…"
              />
              <div className={classes("composer-foot")}>
                <span>
                  <Sparkles size={15} />
                  Asisten AI POLA
                </span>
                <button className={classes("primary")} type="submit">
                  Mulai bercerita <ArrowUpRight size={17} />
                </button>
              </div>
            </form>
            <p className={classes("session-note")}>
              <LockKeyhole size={13} />
              Percakapan belum menjadi aduan terdaftar.
            </p>
            <div className={classes("alternate")}>
              <span className={classes("alternate-label")}>Atau, pilih cara lain</span>
              <div className={classes("alternate-links")}>
                <button
                  className={classes("demo-story")}
                  onClick={() =>
                    start(
                      "Contoh cerita SYN-001. Mantan suami saya datang ke rumah, saya belum ingat waktunya. Ada pesan ancaman dan saya ingin menyampaikan aduan.",
                    )
                  }
                >
                  <Sparkles size={16} /> Coba cerita contoh
                </button>
                <button onClick={() => nav("/user/lapor/formulir")}>
                  <FileText size={16} />
                  Isi formulir aduan
                  <ArrowUpRight size={14} />
                </button>
                <button onClick={() => nav("/user/riwayat")}>
                  <History size={16} />
                  Buka aduan sebelumnya
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className={classes("shell hero-foot")}>
          <p className={classes("hero-caption")}>
            <img className={classes("caption-bars")} src={logoMark} alt="" width={16} height={16} />
            Setiap cerita layak mendapat ruang.
          </p>
          <p className={classes("hero-tag")}>
            <LockKeyhole size={14} />
            Kendali tetap di tangan Anda
          </p>
        </div>
      </section>

      <section className={classes("process-band")} aria-labelledby="process-title">
        <div className={classes("shell section-head")}>
          <div className={classes("section-intro")}>
            <span className={classes("section-kicker")}>
              Pelan-pelan, satu langkah dulu.
            </span>
            <h2 id="process-title">
              Anda tidak harus
              <br />
              menyusunnya sendiri.
            </h2>
          </div>
          <p className={classes("section-aside")}>
            Setiap langkah bisa Anda ulangi atau hentikan. Tidak ada yang dikirim tanpa
            persetujuan Anda.
          </p>
        </div>
        <div className={classes("shell")}>
          <ol className={classes("process-rail")}>
            <li>
              <span className={classes("process-no")} aria-hidden="true">
                01
              </span>
              <h3>Ceritakan</h3>
              <p>Sampaikan hal yang nyaman untuk Anda ceritakan.</p>
            </li>
            <li>
              <span className={classes("process-no")} aria-hidden="true">
                02
              </span>
              <h3>Periksa</h3>
              <p>Tinjau dan perbaiki ringkasan sesuai cerita Anda.</p>
            </li>
            <li>
              <span className={classes("process-no")} aria-hidden="true">
                03
              </span>
              <h3>Ikuti perkembangannya</h3>
              <p>
                Setelah ditinjau dan dikirim, buka status dengan kode akses.
              </p>
            </li>
          </ol>
        </div>
      </section>
    </div>
  );
}
