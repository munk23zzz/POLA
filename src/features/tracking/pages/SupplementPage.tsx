import { answerRequest, complete } from "@/entities/complaint/model/transitions";
import { type Complaint } from "@/entities/complaint/model/types";
import { classes } from "@/shared/styles/classes";
import { Field } from "@/shared/ui/FormField";
import { PageTitle } from "@/shared/ui/PageTitle";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
export function Supplement({
  report,
  save,
}: {
  report: Complaint;
  save: (c: Complaint) => void;
}) {
  if (report.request) return <RequestedSupplement report={report} save={save} />;
  return <LegacySupplement report={report} save={save} />;
}
function LegacySupplement({
  report,
  save,
}: {
  report: Complaint;
  save: (c: Complaint) => void;
}) {
  const [time, setTime] = useState("");
  const [location, setLocation] = useState("");
  const [review, setReview] = useState(false);
  const [error, setError] = useState("");
  const nav = useNavigate();
  return (
    <div className={classes("content-shell narrow")}>
      <PageTitle
        label={report.reference}
        title="Lengkapi, tanpa mengulang cerita."
        description="Jawaban Anda ditambahkan pada aduan yang sama."
      />
      <section className={classes("form-card")}>
        <h2>{review ? "Tinjau informasi tambahan" : "Informasi yang diminta"}</h2>
        {review ? (
          <div className={classes("facts")}>
            <div>
              <small>Perkiraan waktu kejadian</small>
              <p>{time}</p>
            </div>
            <div>
              <small>Lokasi layanan</small>
              <p>{location}</p>
            </div>
          </div>
        ) : (
          <>
            <Field label="Perkiraan waktu kejadian" value={time} onChange={setTime} />
            <p className={classes("help-text")}>
              Diperlukan untuk memperjelas kronologi. Jika tidak ingat tanggal tepatnya,
              tuliskan perkiraan yang Anda ingat.
            </p>
            <Field label="Lokasi layanan" value={location} onChange={setLocation} />
            <p className={classes("help-text")}>
              Diperlukan untuk memahami lokasi yang dimaksud. Jika belum diketahui,
              jelaskan hal tersebut.
            </p>
          </>
        )}
        {error && (
          <p className={classes("error")} role="alert">
            {error}
          </p>
        )}
        <div className={classes("form-navigation")}>
          <button
            onClick={() =>
              review ? setReview(false) : nav("/user/aduan/" + report.reference)
            }
          >
            {review ? "Ubah jawaban" : "Kembali"}
          </button>
          <button
            className={classes("primary")}
            onClick={() => {
              try {
                const c = complete(report, time, location);
                setError("");
                if (review) save(c);
                else setReview(true);
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            {review ? "Kirim kelengkapan" : "Tinjau tambahan"}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
function RequestedSupplement({
  report,
  save,
}: {
  report: Complaint;
  save: (c: Complaint) => void;
}) {
  const nav = useNavigate();
  const qs = report.request!.questions;
  const [answers, setAnswers] = useState(qs.map(() => ""));
  const [review, setReview] = useState(false);
  const [error, setError] = useState("");
  return (
    <div className={classes("content-shell narrow")}>
      <PageTitle
        label={report.reference}
        title="Lengkapi, tanpa mengulang cerita."
        description="Jawab pertanyaan petugas sesuai yang Anda ketahui. Anda boleh menuliskan belum diketahui."
      />
      <section className={classes("form-card")}>
        <h2>{review ? "Tinjau informasi tambahan" : "Informasi yang diminta"}</h2>
        {qs.map((q, i) => (
          <div key={i}>
            {review ? (
              <div>
                <h3>{q}</h3>
                <p>{answers[i]}</p>
              </div>
            ) : (
              <Field
                label={q}
                area
                value={answers[i]}
                onChange={(v) => setAnswers(answers.map((a, j) => (i === j ? v : a)))}
              />
            )}
          </div>
        ))}
        {error && (
          <p className={classes("error")} role="alert">
            {error}
          </p>
        )}
        <div className={classes("form-navigation")}>
          <button
            onClick={() =>
              review ? setReview(false) : nav("/user/aduan/" + report.reference)
            }
          >
            {review ? "Ubah jawaban" : "Kembali"}
          </button>
          <button
            className={classes("primary")}
            onClick={() => {
              try {
                const next = answerRequest(report, answers);
                setError("");
                if (review) save(next);
                else setReview(true);
              } catch (e) {
                setError((e as Error).message);
              }
            }}
          >
            {review ? "Kirim kelengkapan" : "Tinjau tambahan"}
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
