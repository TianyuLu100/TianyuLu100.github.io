/* Detail page: reads ?id=<slug> and renders that entry from data.js. */

(function () {
  const root = document.getElementById("entryRoot");
  const id = new URLSearchParams(window.location.search).get("id");
  const entry = ENTRIES.find((e) => e.id === id);

  document.title = SITE.name;
  document.querySelector(".brand").textContent = SITE.name;
  document.getElementById("navResume").href = SITE.resume;
  document.getElementById("year").textContent = new Date().getFullYear();
  const footerName = document.getElementById("footerName");
  if (footerName) footerName.textContent = SITE.name;

  const footerLinks = document.getElementById("footerLinks");
  const footerItems = [];
  if (SITE.email) {
    footerItems.push({ text: "Email", href: "mailto:" + SITE.email });
  }
  if (SITE.github) footerItems.push({ text: "GitHub", href: SITE.github });
  if (SITE.resume) footerItems.push({ text: "Resume", href: SITE.resume });
  footerItems.forEach((l) => {
    const a = el("a", null, l.text);
    a.href = l.href;
    if (!l.href.startsWith("mailto:")) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    footerLinks.appendChild(a);
  });

  if (!entry) {
    const head = el("section", "entry-head");
    head.appendChild(el("h1", null, "Not found"));
    head.appendChild(el("p", null, "That entry doesn’t exist (yet)."));
    const back = el("a", "back", "Back to all work");
    back.href = "index.html";
    head.appendChild(back);
    root.appendChild(head);
    return;
  }

  document.title = entry.title + " — " + SITE.name;

  /* The wind-turbine entry is a visual case study rather than the standard
     prose-and-sidebar layout. It keeps this page URL and the portfolio
     header/footer, while its renderer owns the content in between. */
  if (
    entry.layout === "stem-rich" &&
    typeof renderStemBridgePage === "function"
  ) {
    document.body.classList.add("stem-rich-page");
    renderStemBridgePage(root, entry);

    const header = document.getElementById("siteHeader");
    const onScroll = () =>
      header.classList.toggle("is-stuck", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return;
  }

  /* ------------------------------- head ------------------------------ */

  const head = el("section", "entry-head");

  const back = el("a", "back", "All work");
  back.href = "index.html#" + (entry.kind === "project" ? "projects" : "experience");
  head.appendChild(back);

  head.appendChild(
    el("p", "eyebrow", entry.kind === "project" ? "Project" : "Experience")
  );
  head.appendChild(el("h1", null, entry.title));

  const meta = el("div", "entry-meta");
  if (entry.role) {
    meta.appendChild(el("span", null, entry.role));
    meta.appendChild(el("span", "sep", "/"));
  }
  if (entry.org) {
    meta.appendChild(el("span", null, entry.org));
    meta.appendChild(el("span", "sep", "/"));
  }
  meta.appendChild(el("span", "when", entry.date));
  head.appendChild(meta);

  root.appendChild(head);

  /* ------------------------------- hero ------------------------------ */

  /* No placeholder here: if the image is missing the banner is simply
     dropped rather than leaving an empty frame. */
  const isBuild = entry.layout === "build";
  if (entry.image && !isBuild && !entry.orderStudy) {
    const hero = el(
      "figure",
      entry.imageFit === "contain" ? "entry-hero is-contain" : "entry-hero"
    );
    const img = el("img");
    img.src = entry.image;
    img.alt = entry.title;
    img.addEventListener("error", () => hero.remove());
    hero.appendChild(img);
    root.appendChild(hero);
  }

  /* ------------------------------- body ------------------------------ */

  const body = el("div", "entry-body");
  const main = el("div", "entry-main");

  const lede = el("div", "entry-lede");
  (entry.overview || []).forEach((p) => lede.appendChild(el("p", null, p)));
  // Keep portrait photos uncropped and let readers open the full image.
  function buildPhoto(photo, primary = false) {
    const figure = el("figure", "build-photo");
    const link = el("a", photo.fit === "contain" ? "fit" : null);
    link.href = photo.src;
    link.target = "_blank";
    link.rel = "noopener";
    link.title = "Open full-size image";
    const image = el("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = primary ? "eager" : "lazy";
    link.appendChild(image);
    figure.appendChild(link);
    figure.appendChild(el("figcaption", null, photo.caption));
    return figure;
  }

  if (isBuild) {
    body.classList.add("build-story");
    const intro = el("div", "build-intro");
    intro.appendChild(buildPhoto({
      src: entry.image, alt: entry.imageAlt, caption: entry.imageCaption
    }, true));
    lede.appendChild(tagList(entry.tags));
    intro.appendChild(lede);
    main.appendChild(intro);
  } else {
    main.appendChild(lede);
  }

  // Compare the same field within each model. Each model had its own training window.
  if (entry.orderStudy) {
    body.classList.add("perception-body");
    const study = el("section", "order-study");
    study.appendChild(el("h2", null, "Two orders, one prediction"));
    study.appendChild(el("p", "order-key", "The image and object class stay fixed. The model receives two labels, then predicts horizontal position (x)."));
    const orders = el("div", "field-orders");
    for (const [label, a, b] of [["B", "height", "vertical position"], ["C", "vertical position", "height"]]) {
      const line = el("div", "field-sequence");
      line.appendChild(el("strong", null, label));
      for (const field of [a, b, "x"]) {
        if (field !== a) line.appendChild(el("span", "field-arrow", "→"));
        const cls = field === "height" ? "field-h" : field === "x" ? "field-x" : "field-y";
        line.appendChild(el("span", cls, field));
      }
      orders.appendChild(line);
    }
    study.appendChild(orders);
    study.appendChild(el("h3", null, "Reduction in late-training loss from B to C"));
    study.appendChild(el("p", "order-hint", "Select a model to see both loss values and the training window."));
    entry.orderStudy.models.forEach((model) => {
      const change = 100 * (model.heightFirst - model.verticalFirst) / model.heightFirst;
      const item = el("details", "order-result");
      const summary = el("summary");
      summary.appendChild(el("span", "order-model", model.name));
      const track = el("span", "order-track");
      track.setAttribute("aria-hidden", "true");
      const bar = el("span", "order-bar");
      bar.style.width = (change / 25 * 100) + "%";
      track.appendChild(bar);
      summary.appendChild(track);
      summary.appendChild(el("strong", null, change.toFixed(model.digits) + "%"));
      item.appendChild(summary);
      const data = el("div", "order-values");
      data.appendChild(el("span", null, "B · Height first  " + model.heightFirst));
      data.appendChild(el("span", null, "C · Vertical position first  " + model.verticalFirst));
      data.appendChild(el("span", null, "Optimizer updates " + model.window));
      item.appendChild(data);
      study.appendChild(item);
    });
    study.appendChild(el("p", "order-note", "Each bar uses a 0–25% scale. Loss is the negative log-likelihood of the correct horizontal coordinate, in nats per foreground query. A lower loss means the model assigned more probability to the correct value. Each percentage uses that model’s height-first loss as its baseline."));
    const source = el("p", "order-source", "Based on Figure 2 and Table 1 of ");
    source.appendChild(el("cite", null, entry.orderStudy.source));
    source.appendChild(document.createTextNode(" (internal research draft, p. 3)."));
    study.appendChild(source);
    main.appendChild(study);
  }

  /* The paper follows the opening paragraphs and comes before the detail
     sections: read the summary, then the document itself, then the
     breakdown. `documentCard` is hoisted, so it can be called from here. */
  if (entry.documents && entry.documents.length) {
    const s = el("section", "entry-section entry-docs");
    /* Every label here follows the document's own `kicker`, so calling it a
       report rather than a paper is a one-word change in data.js. */
    s.appendChild(
      el(
        "h3",
        null,
        entry.documents.length > 1
          ? "Writing"
          : "The " + (entry.documents[0].kicker || "paper").toLowerCase()
      )
    );
    entry.documents.forEach((doc) => s.appendChild(documentCard(doc)));
    main.appendChild(s);
  }

  (entry.details || []).forEach((section) => {
    const s = el("section", "entry-section");
    if (section.photos) {
      s.classList.add("build-section");
      const text = el("div", "build-copy");
      text.appendChild(el("h2", null, section.heading));
      section.points.forEach((point) => text.appendChild(el("p", null, point)));
      const photos = el("div", "build-pair");
      section.photos.forEach((photo) => photos.appendChild(buildPhoto(photo)));
      s.appendChild(text);
      s.appendChild(photos);
      main.appendChild(s);
      return;
    }
    s.appendChild(el(isBuild ? "h2" : "h3", null, section.heading));
    const ul = el("ul");
    (section.points || []).forEach((pt) => ul.appendChild(el("li", null, pt)));
    s.appendChild(ul);
    main.appendChild(s);
  });

  /* Optional evidence tables follow the explanatory sections. The first
     column is treated as the row label; wide tables scroll inside their
     wrapper instead of widening the page. */
  (entry.tables || []).forEach((tableData) => {
    const s = el("section", "entry-section entry-data-table");
    if (tableData.heading) s.appendChild(el("h3", null, tableData.heading));

    const wrap = el("div", "data-table-wrap");
    wrap.tabIndex = 0;
    wrap.setAttribute("role", "region");
    wrap.setAttribute(
      "aria-label",
      (tableData.heading || "Data table") + "; scroll horizontally for all columns"
    );
    const table = el("table", "data-table");

    if (tableData.caption) {
      table.appendChild(el("caption", null, tableData.caption));
    }

    const columns = tableData.columns || [];
    if (columns.length) {
      const thead = el("thead");
      const tr = el("tr");
      columns.forEach((column) => {
        const th = el("th", null, column);
        th.scope = "col";
        tr.appendChild(th);
      });
      thead.appendChild(tr);
      table.appendChild(thead);
    }

    const rows = tableData.rows || [];
    if (rows.length) {
      const tbody = el("tbody");
      rows.forEach((row) => {
        const tr = el("tr");
        row.forEach((value, cellIndex) => {
          const cell = el(cellIndex === 0 ? "th" : "td", null, value);
          if (cellIndex === 0) cell.scope = "row";
          tr.appendChild(cell);
        });
        tbody.appendChild(tr);
      });
      table.appendChild(tbody);
    }

    wrap.appendChild(table);
    s.appendChild(wrap);
    if (tableData.note) {
      s.appendChild(el("p", "data-table-note", tableData.note));
    }
    main.appendChild(s);
  });
  
  /* ------------------------- papers / reports ------------------------ */

  function documentCard(doc) {
    const card = el("article", "doc-card");

    if (doc.cover) {
      const coverLink = el("a", "doc-cover");
      coverLink.href = doc.href;
      coverLink.target = "_blank";
      coverLink.rel = "noopener";
      const img = el("img");
      img.src = doc.cover;
      img.alt = "First page of " + doc.title;
      img.loading = "lazy";
      img.addEventListener("error", () => coverLink.remove());
      coverLink.appendChild(img);
      card.appendChild(coverLink);
    }

    const info = el("div", "doc-info");

    const meta = el("div", "doc-meta");
    meta.appendChild(el("span", null, doc.kicker || "Paper"));
    meta.appendChild(el("span", "sep", "·"));
    meta.appendChild(el("span", null, "PDF"));
    if (doc.pages) {
      meta.appendChild(el("span", "sep", "·"));
      meta.appendChild(el("span", null, doc.pages + " pages"));
    }
    info.appendChild(meta);

    const h = el("h4", "doc-title");
    const titleLink = el("a", null, doc.title);
    titleLink.href = doc.href;
    titleLink.target = "_blank";
    titleLink.rel = "noopener";
    h.appendChild(titleLink);
    info.appendChild(h);

    if (doc.authors) info.appendChild(el("p", "doc-authors", doc.authors));
    if (doc.venue) info.appendChild(el("p", "doc-venue", doc.venue));
    if (doc.summary) info.appendChild(el("p", "doc-summary", doc.summary));

    const actions = el("div", "doc-actions");

    const open = el("a", "btn");
    open.href = doc.href;
    open.target = "_blank";
    open.rel = "noopener";
    open.appendChild(el("span", null, "Open the PDF"));
    open.appendChild(el("span", "arrow", "↗"));
    actions.appendChild(open);

    const download = el("a", "btn btn-ghost doc-download", "Download");
    download.href = doc.href;
    download.setAttribute("download", "");
    actions.appendChild(download);

    if (doc.acceptance) {
      const listing = el("a", "btn btn-ghost", doc.acceptance.label);
      listing.href = doc.acceptance.href;
      listing.target = "_blank";
      listing.rel = "noopener";
      actions.appendChild(listing);
    }

    info.appendChild(actions);
    card.appendChild(info);

    /* Inline viewer, always on. It is lazily loaded, and CSS hides it on
       small screens, where browsers embed PDFs poorly — phones fall back
       to the cover image plus the open/download buttons. */
    const preview = el("div", "doc-preview");
    const frame = el("iframe");
    frame.src = doc.href + "#view=FitH";
    frame.title = doc.title;
    frame.loading = "lazy";
    preview.appendChild(frame);

    const wrap = el("div", "doc-wrap");
    wrap.appendChild(card);
    wrap.appendChild(preview);
    return wrap;
  }

  /* --------------------------- figure stack -------------------------- */

  /* One image per row, full column width, with its own block of prose
     underneath — for entries that want to walk through something in order
     rather than show a grid of thumbnails. */
  if (entry.figures && entry.figures.length) {
    const s = el("section", "entry-section entry-figures");
    /* Omit `figuresHeading` and the figures simply follow the text with no
       label above them. */
    if (entry.figuresHeading) s.appendChild(el("h3", null, entry.figuresHeading));
    entry.figures.forEach((item) => {
      const block = el("div", "fig-block");

      const cls = ["fig"];
      if (item.wide) cls.push("is-wide");
      if (item.tall) cls.push("is-tall");
      const fig = el("figure", cls.join(" "));

      if (item.video) {
        /* Muted + loop + playsinline so it behaves like a GIF, but with
           controls so a long clip can be paused or scrubbed. */
        const video = el("video");
        video.src = item.video;
        video.poster = item.poster || "";
        video.autoplay = true;
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.controls = true;
        video.preload = "metadata";
        video.setAttribute("aria-label", item.alt || item.caption || entry.title);
        video.addEventListener("error", () => fig.remove());
        fig.appendChild(video);
      } else {
        const img = el("img");
        img.src = item.src;
        img.alt = item.alt || item.caption || entry.title;
        img.loading = "lazy";
        img.addEventListener("error", () => fig.remove());
        fig.appendChild(img);
      }

      if (item.caption) fig.appendChild(el("figcaption", null, item.caption));
      block.appendChild(fig);

      if (item.text && item.text.length) {
        const copy = el("div", "fig-text");
        item.text.forEach((p) => copy.appendChild(el("p", null, p)));
        block.appendChild(copy);
      }

      s.appendChild(block);
    });
    main.appendChild(s);
  }

  if (entry.gallery && entry.gallery.length) {
    const s = el("section", "entry-section");
    s.appendChild(el("h3", null, "Gallery"));
    const grid = el("div", "gallery");
    entry.gallery.forEach((item) => {
      const fig = el("figure");
      const img = el("img");
      img.src = item.src;
      img.alt = item.caption || entry.title;
      img.loading = "lazy";
      img.addEventListener("error", () => fig.remove());
      fig.appendChild(img);
      if (item.caption) fig.appendChild(el("figcaption", null, item.caption));
      grid.appendChild(fig);
    });
    s.appendChild(grid);
    main.appendChild(s);
  }

  body.appendChild(main);

  /* ------------------------------- side ------------------------------ */

  const side = el("aside", "entry-side");

  if (!isBuild && entry.tags && entry.tags.length) {
    const block = el("div", "side-block");
    block.appendChild(el("h4", null, "Tools & topics"));
    block.appendChild(tagList(entry.tags));
    side.appendChild(block);
  }

  if (entry.links && entry.links.length) {
    const block = el("div", "side-block");
    block.appendChild(el("h4", null, "Links"));
    entry.links.forEach((l) => {
      const a = el("a", "side-link", l.label);
      a.href = l.href;
      a.target = "_blank";
      a.rel = "noopener";
      block.appendChild(a);
    });
    side.appendChild(block);
  }

  if (side.childNodes.length) body.appendChild(side);
  root.appendChild(body);

  /* ---------------------------- prev / next -------------------------- */

  const idx = ENTRIES.indexOf(entry);
  const prev = ENTRIES[idx - 1];
  const next = ENTRIES[idx + 1];

  const nav = el("nav", "entry-nav");

  function navLink(target, label) {
    const a = el("a", "np");
    a.href = entryUrl(target);
    a.appendChild(el("span", null, label));
    a.appendChild(document.createTextNode(target.title));
    return a;
  }

  nav.appendChild(prev ? navLink(prev, "Previous") : el("span"));
  nav.appendChild(next ? navLink(next, "Next") : el("span"));
  root.appendChild(nav);

  /* ------------------------------ header ----------------------------- */

  const header = document.getElementById("siteHeader");
  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
})();
