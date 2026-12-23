import data from "../data/recipes.js";
const queries = {
  banana: "banana bread",
  muffins: "banana chocolate muffins",
  shepherd: "shepherd pie",
  sausages: "bacon wrapped sausages",
  seabass: "fish rice dish",
  casserole: "chicken casserole",
  stew: "beef stew",
  dumplings: "suet dumplings",
  crumble: "blackberry crumble",
  banoffee: "banoffee pie",
  jelly: "gummy candy jelly",
  toast: "honey toast",
  cordial: "blackberry drink",
  torrijas: "torrijas",
  tresleches: "tres leches cake",
  lentils: "tomato lentil soup",
  salmon: "roasted salmon vegetables",
  chickpeas: "chickpea spinach curry",
  curry: "chicken curry",
};
const photoCache = new Map();
export async function loadPhoto(id, signal) {
  try {
    if (!photoCache.has(id)) {
      const params = new URLSearchParams({
        action: "query",
        generator: "search",
        gsrsearch: (queries[id] || data[id].title) + " filetype:bitmap",
        gsrnamespace: "6",
        gsrlimit: "5",
        prop: "imageinfo",
        iiprop: "url|extmetadata",
        iiurlwidth: "1200",
        format: "json",
        origin: "*",
      });
      photoCache.set(
        id,
        fetch("https://commons.wikimedia.org/w/api.php?" + params)
          .then((r) => {
            if (!r.ok) throw Error();
            return r.json();
          })
          .then((j) =>
            Object.values(j.query?.pages || {})
              .sort((a, b) => a.index - b.index)
              .map((p) => p.imageinfo?.[0])
              .filter((i) => i?.thumburl && i.descriptionurl),
          ),
      );
    }
    const candidates = await photoCache.get(id);
    if (signal.aborted) return;
    for (const p of candidates) {
      const img = new Image();
      img.alt = "Illustrative food photograph";
      img.decoding = "async";
      const ok = await new Promise((resolve) => {
        img.onload = () => resolve(true);
        img.onerror = () => resolve(false);
        img.src = p.thumburl;
        setTimeout(() => resolve(false), 8000);
      });
      if (signal.aborted) return;
      if (ok) {
        const plain = (value) => {
          const doc = new DOMParser().parseFromString(value || "", "text/html");
          return doc.body.textContent.trim();
        };
        const artist = plain(p.extmetadata?.Artist?.value);
        const licence = plain(p.extmetadata?.LicenseShortName?.value);
        return {
          src: img.src,
          href: p.descriptionurl,
          credit: ["Image credit", artist, licence].filter(Boolean).join(" · "),
        };
      }
    }
  } catch {
    photoCache.delete(id);
  }
}
