import { classes } from "@/shared/styles/classes";
import { Eyebrow } from "@/shared/ui/Eyebrow";
import {
  ArrowUpRight,
  Check,
  FileText,
  HeartHandshake,
  History,
  LockKeyhole,
  Sparkles,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export function Home({ start }: { start: (t: string) => void }) {
  const [text, setText] = useState("");
  const nav = useNavigate();
  return (
    <div className={classes("home")}>
      <div className={classes("home-top")}>
        <span>
          <span className={classes("tiny-symbol")}>✳</span>Portal pelapor perempuan &
          anak
        </span>
        <span>Anda yang menentukan langkah berikutnya.</span>
      </div>
      <div className={classes("hero-grid")}>
        <section
          className={classes("hero-art")}
          aria-label="Ilustrasi abstrak ruang cerita"
        >
          <div className={classes("art-orbit orbit-one")} />
          <div className={classes("art-orbit orbit-two")} />
          <div className={classes("art-pin")}>
            <HeartHandshake size={24} />
          </div>
          <div className={classes("paper paper-back")} />
          <div className={classes("paper paper-mid")} />
          <div className={classes("paper paper-front")}>
            <span className={classes("paper-emblem")}>
              <i />
              <i />
              <i />
            </span>
            <div className={classes("paper-lines")}>
              <i />
              <i />
              <i />
            </div>
            <div className={classes("paper-stamp")}>
              <Check size={22} />
            </div>
          </div>
          <div className={classes("art-spark spark-one")}>✳</div>
          <div className={classes("art-spark spark-two")}>✦</div>
          <div className={classes("art-caption")}>
            <span className={classes("caption-line")} />
            <p>
              Setiap cerita layak
              <br />
              mendapat ruang.
            </p>
          </div>
          <div className={classes("art-tag")}>
            <LockKeyhole size={14} />
            Kendali tetap di tangan Anda
          </div>
        </section>
        <section className={classes("hero-content")}>
          <Eyebrow>Mulai dengan cerita Anda</Eyebrow>
          <h1>
            Ada ruang
            <br />
            untuk <em className={classes("hero-em")}>ceritamu.</em>
          </h1>
          <p className={classes("hero-description")}>
            Tidak perlu tahu harus mulai dari mana. POLA membantu Anda menyampaikan
            kekerasan, perundungan, atau pelecehan, dengan kendali atas cerita dan
            pengirimannya.
          </p>
          <form
            className={classes("landing-composer")}
            onSubmit={(e) => {
              e.preventDefault();
              start(text.trim());
            }}
          >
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
            <div className={classes("composer-bottom")}>
              <span>
                <Sparkles size={15} />
                Asisten AI · Simulasi demo
              </span>
              <button className={classes("primary")} type="submit">
                Mulai bercerita <ArrowUpRight size={17} />
              </button>
            </div>
          </form>
          <p className={classes("session-note")}>
            <LockKeyhole size={13} />
            Percakapan sementara. Belum menjadi aduan terdaftar.
          </p>
          <div className={classes("alternate")}>
            <span>Atau, pilih cara lain</span>
            <button
              className={classes("demo-story")}
              onClick={() =>
                start(
                  "Contoh fiktif SYN-001. Mantan suami saya datang ke rumah, saya belum ingat waktunya. Ada pesan ancaman dan saya ingin menyampaikan aduan.",
                )
              }
            >
              <Sparkles size={17} /> Coba cerita demo
            </button>
            <button onClick={() => nav("/user/lapor/formulir")}>
              <FileText size={17} />
              Isi formulir aduan
              <ArrowUpRight size={15} />
            </button>
            <button onClick={() => nav("/user/riwayat")}>
              <History size={17} />
              Buka aduan sebelumnya
              <ArrowUpRight size={15} />
            </button>
          </div>
        </section>
      </div>
      <div className={classes("home-bottom")}>
        <div className={classes("process-intro")}>
          <small>Pelan-pelan, satu langkah dulu.</small>
          <h2>
            Anda tidak harus
            <br />
            menyusunnya sendiri.
          </h2>
        </div>
        <div className={classes("process-step")}>
          <span>01</span>
          <div>
            <h3>Ceritakan</h3>
            <p>
              Sampaikan hal yang nyaman
              <br />
              untuk Anda ceritakan.
            </p>
          </div>
        </div>
        <div className={classes("process-step")}>
          <span>02</span>
          <div>
            <h3>Periksa</h3>
            <p>
              Tinjau dan perbaiki ringkasan
              <br />
              sesuai cerita Anda.
            </p>
          </div>
        </div>
        <div className={classes("process-step")}>
          <span>03</span>
          <div>
            <h3>Ikuti perkembangannya</h3>
            <p>
              Setelah ditinjau dan dikirim,
              <br />
              buka status dengan kode akses.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
