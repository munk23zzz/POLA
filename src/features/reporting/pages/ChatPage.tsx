import { useSessionState } from "@/app/providers/SessionProvider";
import logoMark from "@/assets/logo-mark.png";
import { Bot, Cat, Flower2, HeartHandshake } from "lucide-react";
import { questions } from "@/demo/conversation-script";
import { type Draft } from "@/entities/complaint/model/types";
import { Upload } from "@/features/reporting/components/EvidenceUpload";
import { classes } from "@/shared/styles/classes";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ImagePlus,
  LogOut,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
export function Chat({
  draft,
  setDraft,
  end,
}: {
  draft: Draft;
  setDraft: (d: Draft) => void;
  end: () => void;
}) {
  const nav = useNavigate();
  const { persona } = useSessionState();
  const PersonaIcon =
    persona === "Robot"
      ? Bot
      : persona === "Hewan"
        ? Cat
        : persona === "Ilustrasi"
          ? Flower2
          : HeartHandshake;
  const [started, setStarted] = useState(draft.messages.length > 0);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [fail, setFail] = useState(false);
  const [simulate, setSimulate] = useState(false);
  const [tone, setTone] = useState("netral");
  /* Waktu kirim disimpan per indeks pesan; hanya pesan sesi ini yang punya
     cap waktu, pesan yang diwarisi dari beranda tidak dikarang. */
  const [times, setTimes] = useState<Record<number, string>>({});
  const clock = () =>
    new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const endRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const follow = useRef(true);
  const [showLatest, setShowLatest] = useState(false);
  /* Di ponsel, keyboard virtual memangkas tinggi layar. Saat itu terjadi,
     saran cepat dan aksi sekunder dilipat agar pesan terakhir, lampiran,
     dan tombol Kirim pesan tetap satu layar. */
  const [compact, setCompact] = useState(false);
  const [keyboard, setKeyboard] = useState(false);
  const [viewportHeight, setViewportHeight] = useState<number | null>(null);
  useEffect(() => {
    const vv = window.visualViewport;
    const measure = () => {
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const h = vv?.height ?? window.innerHeight;
      const short = mobile && (h < 760 || h < window.innerHeight * 0.72);
      setCompact(short);
      setKeyboard(mobile && (h < 620 || h < window.innerHeight * 0.6));
      setViewportHeight(Math.round(h));
    };
    measure();
    vv?.addEventListener("resize", measure);
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      vv?.removeEventListener("resize", measure);
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, []);
  useEffect(() => {
    if (compact && scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [compact]);
  useEffect(() => {
    if (follow.current && scrollRef.current)
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [draft.messages, busy]);
  const [step, setStep] = useState(
    draft.messages.filter((m) => m.role === "user").length - 1,
  );
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function send(value = text) {
    if (!value.trim() || busy) return;
    follow.current = true;
    const v = value.trim();
    setText("");
    setFail(false);
    const next = {
      ...draft,
      source: "chat" as const,
      messages: [...draft.messages, { role: "user" as const, text: v }],
    };
    if (!draft.story) next.story = v;
    else if (step >= 4) next.story = draft.story + "\n\n" + v;
    else if (step === 1) {
      if (["Korban", "Pendamping", "Keluarga", "Saksi"].includes(v)) next.role = v;
      else if (v !== "Lewati pertanyaan") next.story = draft.story + "\n\n" + v;
    } else if (step === 2) next.time = v;
    else if (step === 3) next.location = v;
    if (
      draft.story &&
      step === 0 &&
      !["Ya, aman", "Tidak yakin", "Lewati pertanyaan"].includes(v)
    )
      next.story = draft.story + "\n\n" + v;
    if (v === "Lewati pertanyaan") {
      if (step === 2) next.time = "Belum diketahui";
      if (step === 3) next.location = "Belum diketahui";
    }
    const sentAt = clock();
    setTimes((t) => ({ ...t, [next.messages.length - 1]: sentAt }));
    setDraft(next);
    setBusy(true);
    timer.current = setTimeout(() => {
      setBusy(false);
      if (simulate) {
        setFail(true);
        setSimulate(false);
        return;
      }
      const nextStep = step + 1;
      let reply =
        questions[nextStep] ||
        "Terima kasih. Anda dapat memeriksa cerita pada tinjauan. Identitas bersifat opsional. Ringkasan ini dapat Anda perbaiki sebelum mengirim.";
      if (step === 0 && v === "Tidak yakin")
        reply =
          "Anda boleh berhenti kapan saja atau menggunakan Keluar Cepat. POLA bukan layanan darurat. " +
          (questions[nextStep] || "Anda dapat meninjau cerita jika ingin melanjutkan.");
      const tones: Record<string, string> = {
        takut: "Saya ikut menenangkan. Tidak perlu buru-buru; Anda bisa berhenti kapan saja. ",
        cemas: "Kita ambil satu langkah kecil: cukup bagian yang paling Anda ingat. ",
        marah: "Terima kasih sudah menyampaikan. Saya tidak akan menyalahkan Anda; mari catat apa yang terjadi. ",
        sedih: "Saya turut prihatin. Saya tidak akan menjanjikan hasil, tetapi cerita Anda dapat dicatat dengan hati-hati. ",
        tertekan:
          "Jika Anda membutuhkan bantuan segera, hubungi layanan darurat setempat atau orang tepercaya. Percakapan ini tidak menghubungi petugas secara otomatis. ",
        bingung: "Kita uraikan perlahan. Mulai dari satu hal yang paling jelas; sisanya boleh belum diketahui. ",
      };
      if (tones[tone]) reply = tones[tone] + reply;
      setTimes((t) => ({ ...t, [next.messages.length]: clock() }));
      setDraft({
        ...next,
        messages: [...next.messages, { role: "assistant", text: reply }],
      });
      setStep(nextStep);
    }, 450);
  }
  const rail = (
    <aside className={classes("chat-rail")}>
      <NavLink className={classes("chat-brand")} to="/user" aria-label="POLA — beranda">
        <img src={logoMark} alt="" width={30} height={30} />
        <span>POLA</span>
      </NavLink>
      <nav className={classes("chat-nav")} aria-label="Navigasi utama">
        <NavLink to="/user/cara-melapor">Cara melapor</NavLink>
        <NavLink to="/user/bantuan">Bantuan</NavLink>
        <button onClick={() => nav("/user/riwayat")}>Riwayat</button>
      </nav>
      <div className={classes("chat-rail-divider")} />
      <div className={classes("chat-sidebar-title")}>Percakapan</div>
      <div className={classes("current-chat")}>
        <MessageCircle size={17} />
        Cerita Anda
        <span />
      </div>
      <p className={classes("chat-sidebar-note")}>
        Percakapan ini belum menjadi aduan terdaftar.
      </p>
      <div className={classes("chat-sidebar-spacer")} />
      <button className={classes("text-button")} onClick={() => nav("/user/bantuan")}>
        Tentang percakapan ini <ArrowUpRight size={15} />
      </button>
      <button className={classes("text-button end-session")} onClick={end}>
        Akhiri sesi
      </button>
      <button className={classes("chat-exit")} onClick={end}>
        <LogOut size={15} />
        Keluar Cepat
      </button>
      {import.meta.env.DEV && (
        <details className={classes("demo-controls")}>
          <summary>Alat uji</summary>
          <label>
            <input
              type="checkbox"
              checked={simulate}
              onChange={(e) => setSimulate(e.target.checked)}
            />
            Uji respons gagal
          </label>
          <label>
            Contoh nada respons (bukan deteksi)
            <select
              aria-label="Contoh nada respons"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              <option value="netral">Netral</option>
              <option value="takut">Takut</option>
              <option value="cemas">Cemas</option>
              <option value="marah">Marah</option>
              <option value="sedih">Sedih</option>
              <option value="tertekan">Tertekan</option>
              <option value="bingung">Bingung</option>
            </select>
          </label>
        </details>
      )}
    </aside>
  );
  if (!started)
    return (
      <div className={classes("chat-gate-page")}>
      <div className={classes("chat-gate-top")}>
        <NavLink className={classes("chat-brand")} to="/user" aria-label="POLA — beranda">
          <img src={logoMark} alt="" width={28} height={28} />
          <span>POLA</span>
        </NavLink>
        <div className={classes("chat-gate-top-actions")}>
          <button className={classes("chat-gate-top-link")} onClick={() => nav("/user/bantuan")}>
            Bantuan
          </button>
          <button className={classes("chat-gate-exit")} onClick={end}>
            <LogOut size={15} />
            Keluar Cepat
          </button>
        </div>
      </div>
      <section className={classes("chat-gate")} aria-labelledby="chat-gate-title">
        <div className={classes("chat-gate-grid")}>
          <div className={classes("chat-gate-copy")}>
            <p className={classes("chat-gate-eyebrow")}>Percakapan dengan asisten</p>
            <h1 id="chat-gate-title">Sebelum bercerita</h1>
            <p className={classes("chat-gate-lede")}>
              Anda bisa mulai dari bagian yang paling mudah. Cerita boleh belum lengkap,
              dan setiap pertanyaan dapat dilewati.
            </p>
            <p className={classes("chat-gate-demo")}>
              <span aria-hidden="true" />
              Percakapan ini belum menjadi aduan. Hindari menulis data pribadi yang tidak
              diperlukan.
            </p>
            <div className={classes("chat-gate-actions")}>
              <button className={classes("primary")} onClick={() => setStarted(true)}>
                Mulai bercerita
              </button>
              <button onClick={() => nav("/user/lapor/formulir")}>
                Gunakan formulir tanpa asisten
              </button>
            </div>
            <p className={classes("chat-gate-help")}>
              Jika perangkat ini tidak aman, berhenti atau buka halaman netral lewat Keluar
              Cepat. Anda juga dapat menulis lewat formulir tanpa asisten.
            </p>
          </div>
          <aside className={classes("chat-gate-aside")} aria-label="Apa yang akan terjadi">
            <h2>Yang akan terjadi</h2>
            <ol className={classes("gate-steps")}>
              <li>
                <span>1</span>
                <div>
                  <strong>Cerita dengan tempo Anda</strong>
                  <p>Tulis atau pilih jawaban yang paling mendekati.</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Tinjau sebelum mengirim</strong>
                  <p>Perbaiki ringkasan; transkrip tidak wajib disertakan.</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Simpan nomor dan kode</strong>
                  <p>Keduanya membuka status aduan.</p>
                </div>
              </li>
            </ol>
            <div className={classes("gate-privacy")}>
              <ShieldCheck size={18} aria-hidden="true" />
              <div>
                <strong>Tidak ada aduan sampai Anda mengirim</strong>
                <p>
                  Percakapan boleh dihentikan kapan saja. Keluar Cepat selalu tersedia di
                  kepala halaman.
                </p>
              </div>
            </div>
            <p className={classes("gate-emergency")}>
              POLA bukan layanan darurat. Jika Anda dalam bahaya, hubungi layanan darurat
              setempat.
            </p>
          </aside>
        </div>
      </section>
      </div>
    );
  const chips =
    step <= 0
      ? ["Ya, aman", "Tidak yakin"]
      : step === 1
        ? ["Korban", "Pendamping", "Keluarga", "Saksi"]
        : step === 2
          ? ["Belum ingat", "Sekitar minggu lalu"]
          : step === 3
            ? ["Belum ingin menjelaskan"]
            : [];
  return (
    <div
      className={classes(
        "content-shell chat-layout chat-shell" +
          (compact ? " is-compact" : "") +
          (keyboard ? " is-keyboard" : ""),
      )}
      style={
        keyboard && viewportHeight
          ? { height: `${viewportHeight}px`, minHeight: 0 }
          : undefined
      }
    >
      {rail}
      <main className={classes("chat-main")}>
      <section className={classes("chat-panel")}>
        <h1 className={classes("sr-only")}>Percakapan dengan asisten POLA</h1>
        <div className={classes("chat-heading")}>
          <span className={classes("ai-avatar")}>
            <PersonaIcon size={21} />
          </span>
          <div>
            <strong>Asisten AI POLA · {persona}</strong>
            <small>Asisten virtual · Bukan petugas manusia</small>
          </div>
          <div className={classes("chat-header-controls")}>
            <span className={classes("pill")}>Belum terkirim</span>
            <button
              disabled={!draft.story.trim() || busy}
              onClick={() => nav("/user/lapor/tinjau")}
              title={!draft.story.trim() ? "Ceritakan dulu sebelum meninjau" : undefined}
            >
              Tinjau aduan <ArrowRight size={16} />
            </button>
          </div>
        </div>
        <div className={classes("chat-notice")}>
          Kirim pesan belum mendaftarkan aduan. Anda dapat meninjau sebelum mengirim.
        </div>
        <div
          ref={scrollRef}
          onScroll={() => {
            const el = scrollRef.current;
            if (el) {
              follow.current = el.scrollHeight - el.scrollTop - el.clientHeight < 90;
              setShowLatest(!follow.current);
            }
          }}
          className={classes("messages")}
          role="log"
          aria-label="Percakapan"
          aria-live="polite"
          aria-relevant="additions"
        >
          {draft.messages.length === 0 && (
            <div className={classes("message-row")}>
              <span className={classes("message-avatar")} aria-hidden="true">
                <PersonaIcon size={16} />
              </span>
              <div className={classes("message assistant")}>
                <div className={classes("message-meta")}>
                  <small>Asisten AI POLA</small>
                </div>
                <p>
                  Anda dapat mulai dengan hal yang ingin Anda sampaikan. Saya membantu
                  merapikan informasi, dan Anda menentukan langkah berikutnya.
                </p>
              </div>
            </div>
          )}
          {draft.messages.map((m, i) => (
            <div key={i} className={classes("message-row " + m.role)}>
              {m.role === "assistant" && (
                <span className={classes("message-avatar")} aria-hidden="true">
                  <PersonaIcon size={16} />
                </span>
              )}
              <div className={classes("message " + m.role)}>
                <div className={classes("message-meta")}>
                  <small>{m.role === "user" ? "Anda" : "Asisten AI POLA"}</small>
                  {times[i] && (
                    <time className={classes("message-time")}>{times[i]}</time>
                  )}
                </div>
                <p>{m.text}</p>
              </div>
            </div>
          ))}
          {busy && (
            <div className={classes("processing")} role="status">
              Menyiapkan respons…
            </div>
          )}
          {fail && (
            <div className={classes("notice error")} role="alert">
              Respons belum tersedia. Cerita Anda tetap tersimpan di sini.
              <button
                onClick={() => {
                  setFail(false);
                  const nextStep = step + 1;
                  setStep(nextStep);
                  setTimes((t) => ({ ...t, [draft.messages.length]: clock() }));
                  setDraft({
                    ...draft,
                    messages: [
                      ...draft.messages,
                      {
                        role: "assistant",
                        text:
                          questions[nextStep] ||
                          "Anda dapat melanjutkan ke tinjauan dan memperbaiki ringkasan.",
                      },
                    ],
                  });
                }}
              >
                Coba lagi
              </button>
            </div>
          )}
          <div ref={endRef} />
        </div>
        <div className={classes("chat-input-area")}>
          {showLatest && (
            <button
              className={classes("quiet")}
              onClick={() => {
                if (scrollRef.current)
                  scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
                follow.current = true;
                setShowLatest(false);
              }}
            >
              Pesan terbaru ↓
            </button>
          )}
          <div className={classes("suggestions")}>
            {!busy &&
              [...chips, ...(step >= 0 && step < 4 ? ["Lewati pertanyaan"] : [])].map(
                (c) => (
                  <button key={c} onClick={() => send(c)}>
                    {c}
                  </button>
                ),
              )}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send();
            }}
          >
            <label className={classes("sr-only")} htmlFor="chat-message">
              Pesan Anda
            </label>
            <textarea
              id="chat-message"
              maxLength={4000}
              placeholder="Tulis pesan Anda…"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <div className={classes("composer-bar")}>
              <details className={classes("chat-attachments")}>
                <summary>
                  <ImagePlus size={15} />
                  Lampiran foto {draft.photos.length > 0 && `(${draft.photos.length})`}
                </summary>
                <Upload draft={draft} setDraft={setDraft} />
              </details>
              <div className={classes("composer-submit")}>
                <span className={classes("composer-hint")}>
                  {busy
                    ? "Tunggu balasan sebelum mengirim lagi."
                    : text.trim()
                      ? "Enter kirim · Shift + Enter baris baru"
                      : "Tulis pesan dulu untuk mengirim."}
                </span>
                <button className={classes("primary")} disabled={!text.trim() || busy}>
                  Kirim pesan <ArrowUp size={17} />
                </button>
              </div>
            </div>
          </form>
          <p className={classes("composer-note")}>
            Periksa isi sebelum mengirim.
          </p>
          <div className={classes("mobile-chat-actions")}>
            <button onClick={() => nav("/user/lapor/formulir")}>
              Lanjut lewat formulir
            </button>
            <button onClick={end}>Akhiri sesi</button>
          </div>
        </div>
      </section>
      </main>
    </div>
  );
}
