/*
File: app/admin/edit/[id]/page.tsx
Version: v1.0
Updated: 2026-04-23 [Europe/Istanbul]
Status: STEP 7 - EDIT CONTENT PAGE
*/

"use client";

import { useEffect, useMemo, useState } from "react";

type ContentType = "film" | "series" | "trailer";

type FormState = {
  id: string;
  title: string;
  slug: string;
  type: ContentType;
  description: string;
  poster: string;
  genre: string;
  year: string;
  duration: string;
  season: string;
  episode: string;
};

const initialForm: FormState = {
  id: "",
  title: "",
  slug: "",
  type: "film",
  description: "",
  poster: "",
  genre: "",
  year: "",
  duration: "",
  season: "",
  episode: "",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [contentId, setContentId] = useState("");

  const pageTitle = useMemo(() => {
    if (form.type === "film") return "Edit Film";
    if (form.type === "series") return "Edit Series";
    return "Edit Trailer";
  }, [form.type]);

  useEffect(() => {
    async function resolveParams() {
      const resolved = await params;
      setContentId(resolved.id);
    }

    resolveParams();
  }, [params]);

  useEffect(() => {
    if (!contentId) return;

    async function loadItem() {
      try {
        setLoading(true);

        const res = await fetch(`/api/content/get-one?id=${contentId}`, {
          cache: "no-store",
        });

        const data = await res.json();

        if (data.success && data.item) {
          setForm({
            id: data.item.id || "",
            title: data.item.title || "",
            slug: data.item.slug || "",
            type: data.item.type || "film",
            description: data.item.description || "",
            poster: data.item.poster || "",
            genre: data.item.genre || "",
            year: data.item.year || "",
            duration: data.item.duration || "",
            season: data.item.season ? String(data.item.season) : "",
            episode: data.item.episode ? String(data.item.episode) : "",
          });
        } else {
          alert(data.error || "Failed to load content");
        }
      } catch (error) {
        console.error(error);
        alert("خطا در دریافت اطلاعات محتوا");
      } finally {
        setLoading(false);
      }
    }

    loadItem();
  }, [contentId]);

  function updateField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((prev) => {
      const next = { ...prev, [key]: value };

      if (key === "title") {
        next.slug = slugify(String(value));
      }

      if (key === "type" && value !== "series") {
        next.season = "";
        next.episode = "";
      }

      return next;
    });
  }

  async function handleSave() {
    try {
      setSaving(true);

      const res = await fetch("/api/content/update", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (data.success) {
        alert("محتوا با موفقیت ویرایش شد ✅");
        window.location.href = "/admin/library";
      } else {
        alert(data.error || "خطا در ذخیره تغییرات");
      }
    } catch (error) {
      console.error(error);
      alert("خطا در ویرایش محتوا");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-black text-white px-6 md:px-10 py-8">
        <div className="max-w-5xl mx-auto text-zinc-400">Loading content...</div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 md:px-10 py-8">
      <div className="max-w-5xl mx-auto">
        {/* TOP */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.25em] text-yellow-500 mb-2">
              CINENTO ADMIN
            </p>
            <h1 className="text-3xl md:text-4xl font-bold">{pageTitle}</h1>
            <p className="text-zinc-400 mt-2">
              Update title, poster, slug, description, and metadata
            </p>
          </div>

          <div className="flex gap-3 flex-wrap">
            <a
              href="/admin/library"
              className="px-5 py-3 rounded-xl border border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-zinc-500 transition"
            >
              Back to Library
            </a>

            <button
              onClick={handleSave}
              disabled={saving}
              className="px-5 py-3 rounded-xl bg-yellow-500 text-black font-semibold hover:bg-yellow-400 transition disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        {/* FORM */}
        <div className="grid xl:grid-cols-[1.2fr_0.8fr] gap-8">
          <section className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-xl font-semibold mb-5">Content Details</h2>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-zinc-400 mb-2">Title</label>
                <input
                  value={form.title}
                  onChange={(e) => updateField("title", e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Slug</label>
                <input
                  value={form.slug}
                  onChange={(e) => updateField("slug", slugify(e.target.value))}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Type</label>
                <select
                  value={form.type}
                  onChange={(e) => updateField("type", e.target.value as ContentType)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                >
                  <option value="film">film</option>
                  <option value="series">series</option>
                  <option value="trailer">trailer</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Genre</label>
                <input
                  value={form.genre}
                  onChange={(e) => updateField("genre", e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Year</label>
                <input
                  value={form.year}
                  onChange={(e) => updateField("year", e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-sm text-zinc-400 mb-2">Duration</label>
                <input
                  value={form.duration}
                  onChange={(e) => updateField("duration", e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              {form.type === "series" && (
                <>
                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Season</label>
                    <input
                      value={form.season}
                      onChange={(e) => updateField("season", e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-zinc-400 mb-2">Episode</label>
                    <input
                      value={form.episode}
                      onChange={(e) => updateField("episode", e.target.value)}
                      className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                    />
                  </div>
                </>
              )}

              <div className="md:col-span-2">
                <label className="block text-sm text-zinc-400 mb-2">Poster URL</label>
                <input
                  value={form.poster}
                  onChange={(e) => updateField("poster", e.target.value)}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm text-zinc-400 mb-2">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  rows={6}
                  className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 outline-none focus:border-yellow-500 resize-none"
                />
              </div>
            </div>
          </section>

          {/* PREVIEW */}
          <aside className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6">
            <h2 className="text-xl font-semibold mb-5">Live Preview</h2>

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-black">
              <div className="aspect-[2/3] bg-zinc-900">
                {form.poster ? (
                  <img
                    src={form.poster}
                    alt={form.title || "Poster Preview"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-500">
                    Poster preview
                  </div>
                )}
              </div>

              <div className="p-5">
                <p className="text-xs uppercase tracking-[0.2em] text-yellow-500 mb-2">
                  {form.type}
                </p>

                <h3 className="text-2xl font-bold mb-3">
                  {form.title || "Untitled Content"}
                </h3>

                <div className="flex flex-wrap gap-2 text-xs text-zinc-400 mb-4">
                  {form.year && (
                    <span className="px-2 py-1 rounded-full border border-zinc-800">
                      {form.year}
                    </span>
                  )}
                  {form.duration && (
                    <span className="px-2 py-1 rounded-full border border-zinc-800">
                      {form.duration}
                    </span>
                  )}
                  {form.genre && (
                    <span className="px-2 py-1 rounded-full border border-zinc-800">
                      {form.genre}
                    </span>
                  )}
                  {form.type === "series" && form.season && (
                    <span className="px-2 py-1 rounded-full border border-zinc-800">
                      Season {form.season}
                    </span>
                  )}
                  {form.type === "series" && form.episode && (
                    <span className="px-2 py-1 rounded-full border border-zinc-800">
                      Episode {form.episode}
                    </span>
                  )}
                </div>

                <p className="text-sm text-zinc-400 leading-6 min-h-[72px]">
                  {form.description || "Content description preview..."}
                </p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}