/*
File: app/admin/films/new/page.tsx
Version: v2.0
Updated: 2026-04-21 [Europe/Istanbul]
Status: STAGE 3D READY
*/

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type FilmFormState = {
  title: string;
  slug: string;
  description: string;
  poster: string;
  videoUrl: string;
  year: string;
  duration: string;
  genre: string;
};

export default function AddFilmPage() {
  const router = useRouter();

  const [form, setForm] = useState<FilmFormState>({
    title: "",
    slug: "",
    description: "",
    poster: "",
    videoUrl: "",
    year: "",
    duration: "",
    genre: "",
  });

  const [loading, setLoading] = useState(false);

  function slugify(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-");
  }

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;

    setForm((prev) => {
      const updated = {
        ...prev,
        [name]: value,
      };

      if (name === "title" && !prev.slug.trim()) {
        updated.slug = slugify(value);
      }

      return updated;
    });
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    try {
      const payload = {
        ...form,
        slug: form.slug.trim() || slugify(form.title),
      };

      const response = await fetch("/api/films", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to save film.");
      }

      alert("Film saved successfully!");
      router.push("/admin/films");
      router.refresh();
    } catch (error) {
      console.error("SAVE FILM ERROR:", error);
      alert("Saving film failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-black text-white px-6 py-10 md:px-10">
      <div className="mx-auto max-w-4xl">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.25em] text-yellow-500">
              CINENTO ADMIN
            </p>
            <h1 className="text-3xl md:text-5xl font-bold">Add New Film</h1>
            <p className="mt-4 max-w-2xl text-zinc-400">
              Create a new film entry for CINENTO Watch and save it into the system.
            </p>
          </div>

          <Link
            href="/admin/films"
            className="rounded-xl border border-zinc-700 px-5 py-3 text-sm font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
          >
            Back to Dashboard
          </Link>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl border border-zinc-800 bg-zinc-950 p-6 md:p-8"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm text-zinc-300">Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Silent Borders"
                required
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Slug</label>
              <input
                name="slug"
                value={form.slug}
                onChange={handleChange}
                placeholder="silent-borders"
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Year</label>
              <input
                name="year"
                value={form.year}
                onChange={handleChange}
                placeholder="2026"
                required
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Duration</label>
              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="102 min"
                required
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Genre</label>
              <input
                name="genre"
                value={form.genre}
                onChange={handleChange}
                placeholder="Drama"
                required
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm text-zinc-300">Poster URL</label>
              <input
                name="poster"
                value={form.poster}
                onChange={handleChange}
                placeholder="https://..."
                required
                className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-zinc-300">
              Video URL
            </label>
            <input
              name="videoUrl"
              value={form.videoUrl}
              onChange={handleChange}
              placeholder="https://www.youtube.com/embed/..."
              required
              className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
            />
          </div>

          <div className="mt-5">
            <label className="mb-2 block text-sm text-zinc-300">
              Description
            </label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Write the film synopsis..."
              required
              rows={6}
              className="w-full rounded-xl border border-zinc-800 bg-black px-4 py-3 text-white outline-none transition focus:border-yellow-500"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-yellow-500 px-6 py-3 text-sm font-semibold text-black transition hover:bg-yellow-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Film"}
            </button>

            <Link
              href="/admin/films"
              className="rounded-xl border border-zinc-700 px-6 py-3 text-sm font-medium text-zinc-200 transition hover:border-yellow-500 hover:text-white"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}