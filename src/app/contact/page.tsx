"use client";

import { useState } from "react";
import { CheckCircle2, Clock, ExternalLink, MapPin, MessageCircle, Send } from "lucide-react";
import { STORE_INFO } from "@/data/store";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    setSent(true);
  };

  return (
    <div className="py-8 sm:py-14">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 space-y-8">
        <div className="border-b-[1.5px] border-[var(--ink)] pb-4">
          <h1 className="text-3xl sm:text-5xl font-black">تواصل معنا وفروعنا</h1>
          <p className="text-xs sm:text-sm text-[var(--muted)] font-semibold mt-1">
            متاحين يومياً للرد على استفسارات المقاسات والأوردرات على واتساب أو
            داخل فروع سمنود.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            {STORE_INFO.branches.map((branch) => (
              <div
                key={branch.id}
                className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 space-y-2.5 shadow-[4px_4px_0px_var(--ink)]"
              >
                <div className="flex items-center justify-between">
                  <span
                    dir="ltr"
                    className="font-num px-2.5 py-0.5 bg-[var(--accent)] text-[var(--paper)] text-xs font-bold"
                  >
                    فرع {branch.code}
                  </span>
                  <span className="text-xs font-bold text-[var(--muted)]">
                    {branch.cityAr}
                  </span>
                </div>
                <h2 className="text-xl font-black">{branch.nameAr}</h2>
                <p className="flex items-start gap-2 text-sm font-bold">
                  <MapPin className="w-4 h-4 text-[var(--accent)] shrink-0 mt-1" />
                  <span>{branch.addressAr}</span>
                </p>
                <p className="flex items-center gap-2 text-xs text-[var(--muted)] font-semibold">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>{branch.hoursAr}</span>
                </p>
                <div className="pt-2 flex gap-2">
                  <a
                    href={`https://wa.me/${STORE_INFO.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[42px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors text-xs font-bold flex items-center justify-center gap-1.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span dir="ltr" className="font-num">
                      {STORE_INFO.whatsappDisplay}
                    </span>
                  </a>
                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] px-4 border border-[var(--ink)] bg-[var(--paper)] text-xs font-bold flex items-center gap-1"
                  >
                    <span>اللوكيشن</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-6">
            <div className="border-2 border-[var(--ink)] bg-[var(--paper-alt)] p-5 sm:p-7 shadow-[4px_4px_0px_var(--accent)]">
              {sent ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[var(--accent)] mx-auto" />
                  <h2 className="text-xl font-black">رسالتك وصلتنا بنجاح!</h2>
                  <p className="text-xs sm:text-sm text-[var(--muted)]">
                    هيتواصل معاك فريق BOX &amp; HM في أقرب وقت على رقم{" "}
                    <span dir="ltr" className="font-num font-bold">
                      {phone}
                    </span>
                    .
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setName("");
                      setPhone("");
                      setMessage("");
                    }}
                    className="px-5 py-2.5 bg-[var(--ink)] text-[var(--paper)] text-xs font-bold cursor-pointer"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h2 className="text-xl font-black">ابعتلنا استفسارك</h2>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      الاسم *
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="اسمك"
                      className="w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      رقم الموبايل / واتساب *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="010xxxxxxxx"
                      dir="ltr"
                      className="font-num w-full h-11 px-3 bg-[var(--paper)] border border-[var(--ink)] text-sm"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1">
                      رسالتك أو الموديل اللي بتسأل عنه *
                    </label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      rows={4}
                      placeholder="اسأل عن مقاس معين أو متابعة أوردر..."
                      className="w-full p-3 bg-[var(--paper)] border border-[var(--ink)] text-sm font-semibold"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full min-h-[48px] bg-[var(--ink)] text-[var(--paper)] hover:bg-[var(--accent)] transition-colors font-extrabold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>إرسال الرسالة</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
