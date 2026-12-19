import { SERVICES } from "@/data/services";
import { uploadMedia } from "@/lib/media";
import { useEffect, useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabaseClient";

const collections = {
  services: [
    "name",
    "short_name",
    "description",
    "long_description",
    "features",
    "benefits",
    "deliverables",
    "tools",
    "use_cases",
  ],
  site_settings: ["headline", "intro", "seo_title", "seo_description"],
  media_assets: ["title", "url"],
  blog_posts: [
    "title",
    "slug",
    "category",
    "excerpt",
    "meta_description",
    "cover_image",
    "author",
    "reading_time",
    "content",
    "published",
  ],
  portfolio_projects: [
    "name",
    "slug",
    "category",
    "industry",
    "description",
    "url",
    "image",
    "features",
    "display_order",
  ],
  packages: ["name", "slug", "ideal", "features", "display_order", "featured"],
  testimonials: ["name", "role", "company", "quote", "rating", "approved"],
};
type Table = keyof typeof collections;
type Row = Record<string, unknown> & { id?: string };
const box =
  "block w-full rounded-xl border border-white/20 bg-[#101522] p-3 text-white";
const label = (s: string) => s.split("_").join(" ");
export function ContentEditor({ table }: { table: Table }) {
  const [dirty, mark] = useState(false);
  const [search, find] = useState("");
  const [uploading, upload] = useState(false);
  const fixed = ["site_settings", "services"].includes(table);
  const lists = ["features", "benefits", "deliverables", "tools", "use_cases"];
  useEffect(() => {
    function warn(e: BeforeUnloadEvent) {
      if (dirty) {
        e.preventDefault();
        e.returnValue = "";
      }
    }
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);
  const [rows, setRows] = useState<Row[]>([]);
  const [row, setRow] = useState<Row | null>(null);
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(true);
  const [revision, refresh] = useState(0);
  useEffect(() => {
    let active = true;
    const request = supabase!
      .from(table)
      .select(
        table === "site_settings"
          ? "id,seo_title,seo_description,social_links"
          : "*",
      );
    (table === "site_settings"
      ? request
      : request.order("created_at", { ascending: false })
    ).then(({ data, error }) => {
      if (!active) return;
      if (error) setNotice("Unable to load content. Check your owner access.");
      else {
        const items = (data ?? []) as unknown as Row[];
        if (table === "services")
          setRows(
            SERVICES.map((s, i) => ({
              ...s,
              short_name: s.shortName,
              long_description: s.longDescription,
              use_cases: s.useCases,
              display_order: i,
              ...items.find((x) => x.slug === s.slug),
            })),
          );
        else if (table === "site_settings")
          setRows(
            items.map((x) => ({
              ...x,
              name: "Homepage copy & search preview",
              ...((x.social_links as { homepage?: object })?.homepage ?? {}),
            })),
          );
        else setRows(items);
      }
      setBusy(false);
    });
    return () => {
      active = false;
    };
  }, [table, revision]);
  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!row || busy) return;
    if (uploading) return;
    const form = new FormData(e.currentTarget);
    const values: Row = {};
    for (const key of collections[table]) {
      const raw = String(form.get(key) ?? "").trim();
      if (["approved", "published", "featured"].includes(key))
        values[key] = form.has(key);
      else if (lists.includes(key))
        values[key] = raw
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      else if (key === "content") {
        const headings = form.getAll("section-title");
        const bodies = form.getAll("section-body");
        values.content = headings.map((heading, i) => ({
          id: "section-" + (i + 1),
          heading: String(heading).trim(),
          body: String(bodies[i])
            .split("\n")
            .map((x) => x.trim())
            .filter(Boolean),
        }));
        if (
          !headings.length ||
          headings.some(
            (h, i) => !String(h).trim() || !String(bodies[i]).trim(),
          )
        )
          return setNotice(
            "Please add a heading and paragraph to every section.",
          );
      } else if (["rating", "display_order"].includes(key))
        values[key] = Number(raw);
      else if (
        ["url", "image", "cover_image"].includes(key) &&
        raw &&
        !raw.startsWith("https://")
      )
        return setNotice("Use a secure https:// link.");
      else values[key] = raw;
    }
    if (table === "services")
      Object.assign(values, {
        slug: row.slug,
        number: row.number,
        display_order: row.display_order,
      });
    if (table === "site_settings") {
      values.social_links = {
        ...(row.social_links as object),
        homepage: { headline: values.headline, intro: values.intro },
      };
      delete values.headline;
      delete values.intro;
    }
    if (table === "media_assets")
      Object.assign(values, {
        kind: "video",
        storage_path: row.storage_path || String(values.url),
      });
    if (table === "blog_posts") {
      if (
        !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(String(values.slug)) ||
        values.slug === "hyderabad-restaurant-local-seo-whatsapp-bookings"
      )
        return setNotice(
          "Choose a unique lowercase slug with words separated by hyphens.",
        );
      if (form.has("seo_title")) {
        values.seo_title = String(form.get("seo_title") || "").trim() || null;
        const when = String(form.get("publish_time") || "");
        values.published_at = when
          ? new Date(when).toISOString()
          : values.published
            ? new Date().toISOString()
            : null;
      }
    }
    if (values.published && !values.published_at && !row.published_at)
      values.published_at = new Date().toISOString();
    setBusy(true);
    const query = supabase!.from(table);
    const { error } = await (
      row.id ? query.update(values).eq("id", row.id) : query.insert(values)
    )
      .select("id")
      .single();
    if (error) {
      setBusy(false);
      setNotice(
        error.code === "23505"
          ? "This slug already exists. Choose another."
          : "Save failed. Check the fields and owner permissions.",
      );
      return;
    }
    setNotice("Saved. Refresh the public page to see published changes.");
    mark(false);
    setRow(null);
    refresh((n) => n + 1);
  }
  async function remove() {
    if (
      !row?.id ||
      fixed ||
      !window.confirm(
        "Permanently delete " +
          String(row.name || row.title) +
          " from the site? Uploaded files will remain in storage.",
      )
    )
      return;
    setBusy(true);
    const { error } = await supabase!
      .from(table)
      .delete()
      .eq("id", row.id)
      .select("id")
      .single();
    if (error) {
      setBusy(false);
      setNotice("Delete failed. Check your permissions.");
      return;
    }
    mark(false);
    setNotice("Deleted.");
    setRow(null);
    refresh((n) => n + 1);
  }
  return (
    <div
      data-edited={dirty || uploading}
      className="rounded-2xl border border-white/15 p-5"
    >
      <p role="status" className="mb-4 text-brand-200">
        {busy ? "Working…" : notice}
      </p>
      {!row ? (
        <>
          <div className="flex flex-wrap gap-3">
            <input
              aria-label="Search content"
              placeholder="Search content"
              value={search}
              onChange={(e) => find(e.target.value)}
            />
            {!fixed && (
              <button
                disabled={busy}
                className="btn-primary"
                onClick={() => {
                  setNotice("");
                  setRow({
                    rating: 5,
                    display_order: 0,
                    author: "Syed Abdul Rahman",
                    reading_time: "5 min read",
                    category: table === "portfolio_projects" ? "Websites" : "",
                  });
                }}
              >
                Add new
              </button>
            )}
          </div>
          {table === "portfolio_projects" && (
            <p className="mt-4 text-sm text-slate-400">
              Changes update the portfolio on Arhan Digital. Open a project to
              visit its separate website.
            </p>
          )}
          {rows
            .filter((r) =>
              String(r.title || r.name)
                .toLowerCase()
                .includes(search.toLowerCase()),
            )
            .map((r) => (
              <div
                key={String(r.id || r.slug)}
                className="flex items-center justify-between gap-3 border-b border-white/10 py-4"
              >
                <span>
                  {String(r.title || r.name)}{" "}
                  {r.published &&
                  Date.parse(String(r.published_at)) > Date.now()
                    ? " · Scheduled"
                    : r.published === false
                      ? " · Draft"
                      : r.approved === false
                        ? " · Hidden"
                        : ""}
                </span>
                {(table === "portfolio_projects" || table === "media_assets") &&
                  String(r.url).startsWith("https://") && (
                    <a
                      className="ml-auto text-sm text-indigo-300"
                      target="_blank"
                      rel="noreferrer"
                      href={String(r.url)}
                    >
                      Open ↗
                    </a>
                  )}
                <button
                  className="btn-secondary"
                  disabled={busy}
                  onClick={() => {
                    setNotice("");
                    setRow(r);
                  }}
                >
                  Edit
                </button>
              </div>
            ))}
        </>
      ) : (
        <form onChange={() => mark(true)} onSubmit={save} className="space-y-4">
          <h2>{String(row.title || row.name || "New entry")}</h2>
          {table === "site_settings" && (
            <p>
              Leave the headline or intro empty to use the original homepage
              copy.
            </p>
          )}
          {table === "media_assets" && (
            <p>
              Saving a video publishes it on the AI video page. Use a direct MP4
              or WebM link or upload a file.
            </p>
          )}
          {collections[table].map((k) => {
            if (k === "published" && rows.some((r) => "seo_title" in r)) {
              const d = row.published_at
                ? new Date(String(row.published_at))
                : null;
              return (
                <div key={k} className="grid gap-3">
                  <label>
                    SEO title (optional)
                    <input
                      name="seo_title"
                      defaultValue={String(row.seo_title || "")}
                    />
                  </label>
                  <label>
                    Publish time (local, blank for now)
                    <input
                      type="datetime-local"
                      name="publish_time"
                      defaultValue={
                        d
                          ? new Date(
                              d.getTime() - d.getTimezoneOffset() * 60000,
                            )
                              .toISOString()
                              .slice(0, 16)
                          : ""
                      }
                    />
                  </label>
                  <label>
                    <input
                      type="checkbox"
                      name="published"
                      defaultChecked={!!row.published}
                    />{" "}
                    Publish at the selected time. Leave unchecked for a draft.
                  </label>
                </div>
              );
            }
            const value = row[k];
            if (k === "content")
              return (
                <ArticleSections
                  key={k}
                  original={Array.isArray(value) ? value : []}
                  mark={() => mark(true)}
                />
              );
            const initial =
              k === "content" && Array.isArray(value)
                ? value
                    .map((s) => "## " + s.heading + "\n" + s.body.join("\n"))
                    .join("\n\n")
                : Array.isArray(value)
                  ? value.join("\n")
                  : String(value ?? "");
            return (
              <label className="block" key={k}>
                <span className="mb-1 block capitalize">{label(k)}</span>
                {["approved", "published", "featured"].includes(k) ? (
                  <input
                    className="h-5 w-5"
                    type="checkbox"
                    name={k}
                    defaultChecked={!!value}
                  />
                ) : lists.includes(k) ||
                  [
                    "content",
                    "intro",
                    "quote",
                    "excerpt",
                    "description",
                    "long_description",
                    "meta_description",
                    "seo_description",
                  ].includes(k) ? (
                  <>
                    {k === "content" && (
                      <small>
                        Start each section with ## Heading on its own line.
                        Write one paragraph per line below it.
                      </small>
                    )}
                    {lists.includes(k) && <small>One item per line</small>}
                    <textarea
                      name={k}
                      className={box}
                      placeholder={
                        k === "content"
                          ? "## First heading\nWrite your paragraph here.\n\n## Next heading\nContinue your article."
                          : ""
                      }
                      rows={k === "content" ? 16 : 3}
                      required={["quote", "content"].includes(k)}
                      defaultValue={initial}
                    />
                  </>
                ) : (
                  <>
                    <input
                      name={k}
                      className={box}
                      defaultValue={initial}
                      required={["title", "name", "slug", "url"].includes(k)}
                      pattern={
                        k === "slug" ? "[a-z0-9]+(-[a-z0-9]+)*" : undefined
                      }
                      placeholder={k === "slug" ? "example-page-name" : ""}
                      type={
                        ["url", "image", "cover_image"].includes(k)
                          ? "url"
                          : ["rating", "display_order"].includes(k)
                            ? "number"
                            : "text"
                      }
                      min={k === "rating" ? 1 : undefined}
                      max={k === "rating" ? 5 : undefined}
                    />
                    {(["image", "cover_image"].includes(k) ||
                      (table === "media_assets" && k === "url")) && (
                      <input
                        aria-label="Upload public file"
                        type="file"
                        disabled={uploading}
                        accept={
                          k === "url"
                            ? "video/mp4,video/webm"
                            : "image/jpeg,image/png,image/webp"
                        }
                        onChange={async (e) => {
                          const file = e.target.files?.[0],
                            field = e.target.form?.elements.namedItem(
                              k,
                            ) as HTMLInputElement;
                          if (!file || !field) return;
                          upload(true);
                          setNotice("Uploading…");
                          try {
                            const result = await uploadMedia(
                              file,
                              k === "url" ? "video" : "image",
                            );
                            field.value = result.url;
                            mark(true);
                            setNotice("Uploaded. Save changes to publish.");
                            if (k === "url")
                              setRow((prev) => ({
                                ...prev,
                                storage_path: result.path,
                              }));
                          } catch {
                            setNotice(
                              "Upload failed. Check file type, size and storage permissions.",
                            );
                          } finally {
                            upload(false);
                          }
                        }}
                      />
                    )}
                  </>
                )}
              </label>
            );
          })}
          <div className="flex flex-wrap gap-3">
            <p role="status" className="w-full text-amber-200">
              {notice}
            </p>
            <button className="btn-primary" disabled={busy || uploading}>
              Save changes
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={busy || uploading}
              onClick={() => {
                if (!dirty || confirm("Discard changes?")) {
                  mark(false);
                  setRow(null);
                  setNotice("");
                }
              }}
            >
              Cancel
            </button>
            {row.id && !fixed && (
              <button
                type="button"
                className="ml-auto text-red-300"
                disabled={busy || uploading}
                onClick={remove}
              >
                Delete
              </button>
            )}
          </div>
        </form>
      )}
    </div>
  );
}

function ArticleSections({
  original,
  mark,
}: {
  original: { heading: string; body: string[] }[];
  mark: () => void;
}) {
  const [parts, setParts] = useState(() =>
    original.length
      ? original.map((s, i) => ({
          key: String(i),
          heading: s.heading,
          body: s.body.join("\n\n"),
        }))
      : [{ key: "first", heading: "", body: "" }],
  );
  const [preview, show] = useState(false);
  function update(next: typeof parts) {
    mark();
    setParts(next);
  }
  return (
    <section className="space-y-4">
      <div className="flex flex-wrap justify-between gap-3">
        <h2>Article sections</h2>
        <button
          className="text-indigo-200"
          type="button"
          onClick={() => show(!preview)}
        >
          {preview ? "Back to editing" : "Preview article body"}
        </button>
      </div>
      {parts.map((part, i) => (
        <div className="panel space-y-3" key={part.key}>
          <div hidden={preview} className="space-y-3">
            <label className="block">
              Heading {i + 1}
              <input
                className={box}
                name="section-title"
                value={part.heading}
                required={!preview}
                onChange={(e) =>
                  update(
                    parts.map((p) =>
                      p === part ? { ...p, heading: e.target.value } : p,
                    ),
                  )
                }
              />
            </label>
            <label className="block">
              Paragraphs
              <textarea
                name="section-body"
                className={box}
                rows={7}
                value={part.body}
                required={!preview}
                placeholder="Start each paragraph on a new line."
                onChange={(e) =>
                  update(
                    parts.map((p) =>
                      p === part ? { ...p, body: e.target.value } : p,
                    ),
                  )
                }
              />
            </label>
            <div className="flex justify-between text-sm">
              <button
                type="button"
                disabled={!i}
                onClick={() => {
                  const copy = [...parts];
                  copy.splice(i, 1);
                  copy.splice(i - 1, 0, part);
                  update(copy);
                }}
              >
                ↑ Move up
              </button>
              {parts.length > 1 && (
                <button
                  type="button"
                  className="text-rose-300"
                  onClick={() => {
                    if (confirm("Remove this section from your draft?"))
                      update(parts.filter((p) => p !== part));
                  }}
                >
                  Remove section
                </button>
              )}
            </div>
          </div>
          {preview && (
            <>
              <h3 className="text-xl font-semibold">{part.heading}</h3>
              <p className="whitespace-pre-line leading-8 text-slate-300">
                {part.body}
              </p>
            </>
          )}
        </div>
      ))}
      {!preview && (
        <button
          type="button"
          className="btn-secondary"
          onClick={() =>
            update([
              ...parts,
              { key: crypto.randomUUID(), heading: "", body: "" },
            ])
          }
        >
          + Add section
        </button>
      )}
    </section>
  );
}
