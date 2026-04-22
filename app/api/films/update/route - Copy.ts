import fs from "fs";
import path from "path";

export async function POST(req: Request) {
  const formData = await req.formData();

  const filePath = path.join(process.cwd(), "app", "data", "films.json");

  const films = JSON.parse(fs.readFileSync(filePath, "utf-8"));

  const updated = films.map((film: any) =>
    film.id === formData.get("id")
      ? {
          ...film,
          title: formData.get("title"),
          slug: formData.get("slug"),
          year: formData.get("year"),
          duration: formData.get("duration"),
          genre: formData.get("genre"),
          poster: formData.get("poster"),
          videoUrl: formData.get("videoUrl"),
          description: formData.get("description"),
        }
      : film
  );

  fs.writeFileSync(filePath, JSON.stringify(updated, null, 2));

  return Response.redirect("http://localhost:3000/admin/films");
}