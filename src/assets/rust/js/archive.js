/* Rustfolio — Interactive 150-Command Rust Encyclopedia, C++ Comparison Toggle, .rs Blueprints & Offline Pack Exporter */
(function () {
  "use strict";

  var DOC = document;
  var LEVEL_LABELS = {
    core: "Cơ bản",
    mid: "Trung cấp",
    adv: "Nâng cao"
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtText(s) {
    return esc(s).replace(/`([^`]+)`|\*\*([^*]+)\*\*/g, function (_, code, bold) {
      if (code != null) return '<code class="inline-code">' + code + "</code>";
      return "<strong>" + bold + "</strong>";
    });
  }

  function normVN(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d");
  }

  /* Lightweight, safe single-pass Rust & Shell syntax highlighter */
  function highlightRust(code) {
    var lines = String(code || "").split("\n");
    return lines.map(function (line) {
      var trimmed = line.trim();
      if (/^\/\//.test(trimmed) || /^#(?![!\[])/.test(trimmed)) {
        return '<span class="hl-comment">' + esc(line) + "</span>";
      }
      if (/^#!?\[/.test(trimmed)) {
        return '<span class="hl-attr">' + esc(line) + "</span>";
      }

      /* Split trailing // comment outside string & char literals */
      var cmtIdx = -1, inD = false;
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (inD) {
          if (ch === "\\") { i++; continue; }
          if (ch === '"') inD = false;
        } else {
          if (ch === '"') { inD = true; }
          else if (ch === "'") {
            if (line[i + 1] === "\\" && line[i + 3] === "'") { i += 3; }
            else if (line[i + 1] && line[i + 1] !== "\\" && line[i + 2] === "'") { i += 2; }
          } else if (ch === "/" && line[i + 1] === "/") {
            cmtIdx = i;
            break;
          }
        }
      }
      var body = cmtIdx >= 0 ? line.slice(0, cmtIdx) : line;
      var cmt = cmtIdx >= 0 ? '<span class="hl-comment">' + esc(line.slice(cmtIdx)) + "</span>" : "";

      /* Tokenize strings first so keywords inside strings are never re-highlighted */
      var out = "", pos = 0;
      var strRe = /"(?:\\.|[^"\\])*"/g;
      var m;
      var colorCode = function (chunk) {
        return esc(chunk)
          .replace(/\b(fn|let|mut|const|static|struct|enum|impl|trait|type|where|if|else|match|loop|while|for|in|break|continue|return|move|ref|pub|mod|use|crate|super|self|Self|as|async|await|unsafe|extern|dyn|true|false)\b/g, '<span class="hl-kw">$1</span>')
          .replace(/\b([a-z_][a-z0-9_]*!)/g, '<span class="hl-macro">$1</span>')
          .replace(/('[a-z_][a-z0-9_]*)\b(?!')/g, '<span class="hl-life">$1</span>')
          .replace(/\b(i8|i16|i32|i64|i128|isize|u8|u16|u32|u64|u128|usize|f32|f64|bool|char|str|String|Vec|VecDeque|HashMap|BTreeMap|HashSet|BTreeSet|BinaryHeap|Option|Some|None|Result|Ok|Err|Box|Rc|Arc|Weak|Cell|RefCell|Cow|Mutex|RwLock|AtomicBool|AtomicUsize|AtomicU32|Ordering|OnceLock|LazyLock|Path|PathBuf|BufReader|File|ExitCode|Error|Display|Debug|Clone|Copy|Default|Send|Sync|Iterator|Future)\b/g, '<span class="hl-type">$1</span>');
      };

      while ((m = strRe.exec(body)) !== null) {
        if (m.index > pos) out += colorCode(body.slice(pos, m.index));
        out += '<span class="hl-str">' + esc(m[0]) + "</span>";
        pos = m.index + m[0].length;
      }
      if (pos < body.length) out += colorCode(body.slice(pos));
      return out + cmt;
    }).join("\n");
  }

  var toastEl = null, toastTimer = 0;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = DOC.createElement("div");
      toastEl.className = "rf-toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      DOC.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("is-show"); }, 2200);
  }

  function copyText(text, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Đã sao chép " + (label || "lệnh") + "!");
      }, function () { fallbackCopy(text, label); });
    } else {
      fallbackCopy(text, label);
    }
  }
  function fallbackCopy(text, label) {
    var ta = DOC.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    DOC.body.appendChild(ta);
    ta.select();
    try { DOC.execCommand("copy"); showToast("Đã sao chép " + (label || "lệnh") + "!"); } catch (e) {}
    ta.remove();
  }

  function bootArchive() {
    var root = DOC.querySelector("[data-archive]");
    if (!root) return;

    var CATS = window.RUST_CATEGORIES || [];
    var COMMANDS = (window.RUST_COMMANDS_PART1 || [])
      .concat(window.RUST_COMMANDS_PART2 || [])
      .concat(window.RUST_COMMANDS_PART3 || []);
    var TEMPLATES = window.RUST_TEMPLATES || [];

    var catMap = {};
    CATS.forEach(function (c) { catMap[c.id] = c; });
    var cmdMap = {};
    COMMANDS.forEach(function (item) {
      cmdMap[item.id] = item;
      item._search = normVN(
        item.cmd + " " + item.short + " " + item.explain + " " + item.syntax + " " +
        (item.cpp || "") + " " + (item.edition || "") + " " +
        ((catMap[item.cat] && catMap[item.cat].name) || "") + " " +
        (item.flags || []).map(function (f) { return f[0] + " " + f[1]; }).join(" ")
      );
    });

    Array.prototype.forEach.call(DOC.querySelectorAll("[data-total-cmds]"), function (el) {
      el.textContent = String(COMMANDS.length);
      if (el.hasAttribute("data-count")) el.setAttribute("data-count", String(COMMANDS.length));
    });

    var searchInput = root.querySelector("[data-archive-search]");
    var clearBtn = root.querySelector("[data-archive-clear]");
    var catRail = root.querySelector("[data-archive-cats]");
    var lvlBtns = Array.prototype.slice.call(root.querySelectorAll("[data-lvl]"));
    var cppToggle = root.querySelector("[data-cpp-toggle]");
    var modeBtns = Array.prototype.slice.call(root.querySelectorAll("[data-archive-mode]"));
    var statLine = root.querySelector("[data-archive-stat]");
    var cmdGrid = root.querySelector("[data-cmd-grid]");
    var moreWrap = root.querySelector("[data-archive-more-wrap]");
    var moreBtn = root.querySelector("[data-archive-more]");
    var tplGrid = root.querySelector("[data-tpl-grid]");
    var cmdControls = root.querySelector("[data-cmd-controls]");
    var modal = DOC.querySelector("#cmd-modal");
    var modalBody = modal && modal.querySelector("[data-cmd-modal-body]");
    var modalNav = modal && modal.querySelector("[data-cmd-modal-nav]");
    if (modal && !modalNav) {
      modalNav = DOC.createElement("div");
      modalNav.className = "cmd-modal-nav";
      modalNav.setAttribute("data-cmd-modal-nav", "");
      modal.appendChild(modalNav);
    }

    var state = {
      mode: "commands",
      cat: "all",
      lvl: "all",
      query: "",
      showCpp: true,
      expanded: false
    };
    var INITIAL_LIMIT = 18;

    function renderCatRail() {
      var counts = {};
      COMMANDS.forEach(function (c) { counts[c.cat] = (counts[c.cat] || 0) + 1; });
      var html = '<button type="button" class="cat-pill" data-cat="all" aria-pressed="' + (state.cat === "all") + '"><span class="cat-dot" style="--cat-col:#c9a961"></span>Tất cả <span class="cat-count">' + COMMANDS.length + "</span></button>";
      CATS.forEach(function (cat) {
        var cnt = counts[cat.id] || 0;
        if (!cnt) return;
        html += '<button type="button" class="cat-pill" data-cat="' + esc(cat.id) + '" aria-pressed="' + (state.cat === cat.id) + '"><span class="cat-dot" style="--cat-col:' + esc(cat.color) + '"></span>' + esc(cat.name) + ' <span class="cat-count">' + cnt + "</span></button>";
      });
      catRail.innerHTML = html;
    }

    function filterCommands() {
      var q = normVN(state.query.trim());
      var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
      return COMMANDS.filter(function (item) {
        if (state.cat !== "all" && item.cat !== state.cat) return false;
        if (state.lvl === "danger" && !item.danger) return false;
        if (state.lvl !== "all" && state.lvl !== "danger" && item.level !== state.lvl) return false;
        if (tokens.length) {
          for (var i = 0; i < tokens.length; i++) {
            if (item._search.indexOf(tokens[i]) === -1) return false;
          }
        }
        return true;
      });
    }

    function renderCard(item) {
      var cat = catMap[item.cat] || { name: item.cat, color: "#c9a961" };
      var badgeCls = item.level === "core" ? "cmd-badge cmd-badge--core" : "cmd-badge";
      var warnBadge = item.danger ? '<span class="cmd-badge cmd-badge--warn">Cẩn trọng</span>' : "";
      var flagChips = (item.flags || []).slice(0, 2).map(function (f) {
        return '<span class="cmd-flag-chip">' + esc(f[0].length > 20 ? f[0].slice(0, 18) + "…" : f[0]) + "</span>";
      }).join("");
      var cppRow = item.cpp
        ? '<div class="cmd-cpp-row"><strong>C++</strong><span>' + esc(item.cpp) + "</span></div>"
        : "";
      return (
        '<article class="cmd-card" style="--cat-col:' + esc(cat.color) + '" data-cmd-id="' + esc(item.id) + '" tabindex="0" role="button" aria-label="Xem chi tiết ' + esc(item.cmd) + '">' +
          '<div class="cmd-card-top">' +
            '<span class="cmd-cat-tag"><span class="cat-dot" style="--cat-col:' + esc(cat.color) + '"></span>' + esc(cat.name) + "</span>" +
            '<span class="cmd-badges">' + warnBadge + '<span class="' + badgeCls + '">' + esc(LEVEL_LABELS[item.level] || item.level) + "</span></span>" +
          "</div>" +
          '<div class="cmd-name-row">' +
            '<h3 class="cmd-name">' + esc(item.cmd) + "</h3>" +
            '<span class="cmd-shell-tag">' + esc(item.edition || "Rust") + "</span>" +
          "</div>" +
          '<p class="cmd-desc">' + fmtText(item.short) + "</p>" +
          cppRow +
          '<div class="cmd-syntax-box">' +
            '<code class="cmd-syntax-code">' + esc(item.syntax) + "</code>" +
            '<button type="button" class="cmd-copy-mini" data-copy-syntax="' + esc(item.id) + '" aria-label="Sao chép cú pháp">Copy</button>' +
          "</div>" +
          '<div class="cmd-card-foot">' +
            '<div class="cmd-flags-preview">' + flagChips + "</div>" +
            '<span class="cmd-open-hint">Chi tiết →</span>' +
          "</div>" +
        "</article>"
      );
    }

    function renderCommands() {
      var list = filterCommands();
      var isFiltered = state.cat !== "all" || state.lvl !== "all" || state.query.trim() !== "";
      var limit = (state.expanded || isFiltered) ? list.length : Math.min(INITIAL_LIMIT, list.length);
      var visible = list.slice(0, limit);

      cmdGrid.classList.toggle("archive-hide-cpp", !state.showCpp);

      if (statLine) {
        statLine.innerHTML = "Hiển thị <strong>" + visible.length + "</strong> / <strong>" + list.length + "</strong> lệnh Rust" + (list.length < COMMANDS.length ? " (tổng " + COMMANDS.length + ")" : "");
      }

      if (!list.length) {
        cmdGrid.innerHTML =
          '<div class="archive-empty">' +
            "<h3>Không tìm thấy lệnh Rust khớp từ khóa.</h3>" +
            "<p>Thử tìm theo cú pháp Rust, tiếng Việt không dấu hoặc tên C++ tương đương (vd: <code>match</code>, <code>borrow</code>, <code>std::vector</code>, <code>cargo clippy</code>, <code>async</code>).</p>" +
            '<button type="button" class="button button-gold" data-reset-filters>Hiển thị toàn bộ ' + COMMANDS.length + " lệnh</button>" +
          "</div>";
        moreWrap.hidden = true;
        return;
      }

      cmdGrid.innerHTML = visible.map(renderCard).join("");
      if (!isFiltered && !state.expanded && list.length > INITIAL_LIMIT) {
        moreWrap.hidden = false;
        moreBtn.textContent = "Xem toàn bộ " + list.length + " lệnh Rust ↓";
      } else {
        moreWrap.hidden = true;
      }
    }

    function renderTemplates() {
      tplGrid.innerHTML = TEMPLATES.map(function (tpl) {
        var tags = tpl.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
        return (
          '<article class="tpl-card">' +
            '<div class="tpl-head">' +
              "<div>" +
                '<p class="tpl-kicker">' + esc(tpl.kicker) + "</p>" +
                '<h3 class="tpl-title">' + esc(tpl.title) + "</h3>" +
              "</div>" +
            "</div>" +
            '<p class="tpl-desc">' + fmtText(tpl.desc) + "</p>" +
            '<div class="tpl-code-wrap">' +
              '<div class="tpl-code-bar">' +
                "<span>" + esc(tpl.filename) + "</span>" +
                '<div class="tpl-code-actions">' +
                  '<button type="button" class="cmd-copy-mini" data-copy-tpl="' + esc(tpl.id) + '">Copy .rs</button>' +
                  '<button type="button" class="cmd-copy-mini" data-dl-tpl="' + esc(tpl.id) + '">Tải file</button>' +
                "</div>" +
              "</div>" +
              '<pre class="tpl-pre"><code>' + highlightRust(tpl.code) + "</code></pre>" +
            "</div>" +
            '<ul class="tpl-notes">' + tags + "</ul>" +
          "</article>"
        );
      }).join("");
    }

    function getNavContext(id) {
      var list = filterCommands();
      var idx = -1;
      for (var i = 0; i < list.length; i++) {
        if (list[i].id === id) { idx = i; break; }
      }
      if (idx === -1) {
        list = COMMANDS;
        for (var j = 0; j < list.length; j++) {
          if (list[j].id === id) { idx = j; break; }
        }
      }
      return {
        list: list,
        index: idx,
        prev: idx > 0 ? list[idx - 1] : null,
        next: idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null
      };
    }

    function renderModalNav(id) {
      if (!modalNav) return;
      var nav = getNavContext(id);
      var prevCmd = nav.prev ? esc(nav.prev.cmd) : "Đầu danh sách";
      var nextCmd = nav.next ? esc(nav.next.cmd) : "Cuối danh sách";
      var posText = nav.index >= 0 ? "<strong>" + (nav.index + 1) + "</strong> / " + nav.list.length : "";

      modalNav.innerHTML =
        '<button type="button" class="cmd-nav-btn cmd-nav-btn--prev" data-modal-nav="prev"' + (nav.prev ? "" : " disabled") + ' aria-label="Lệnh trước">' +
          '<span class="cmd-nav-arrow" aria-hidden="true">←</span>' +
          '<span class="cmd-nav-meta">' +
            '<span class="cmd-nav-dir">Prev</span>' +
            '<span class="cmd-nav-cmd">' + prevCmd + "</span>" +
          "</span>" +
        "</button>" +
        '<div class="cmd-modal-pos">' +
          '<span class="cmd-nav-count">' + posText + "</span>" +
          '<span class="cmd-nav-kbd" aria-hidden="true">← →</span>' +
        "</div>" +
        '<button type="button" class="cmd-nav-btn cmd-nav-btn--next" data-modal-nav="next"' + (nav.next ? "" : " disabled") + ' aria-label="Lệnh tiếp theo">' +
          '<span class="cmd-nav-meta">' +
            '<span class="cmd-nav-dir">Next</span>' +
            '<span class="cmd-nav-cmd">' + nextCmd + "</span>" +
          "</span>" +
          '<span class="cmd-nav-arrow" aria-hidden="true">→</span>' +
        "</button>";
    }

    function stepModal(delta) {
      if (!modal || !modal.open) return;
      var nav = getNavContext(modal.dataset.currentId);
      var target = delta < 0 ? nav.prev : nav.next;
      if (target) openCommandModal(target.id);
    }

    function openCommandModal(id) {
      var item = cmdMap[id];
      if (!item || !modal || !modalBody) return;
      var cat = catMap[item.cat] || { name: item.cat, color: "#c9a961" };

      var cppHtml = item.cpp
        ? '<div class="cmd-modal-cpp"><strong>Tương đương trên C++:</strong><code>' + esc(item.cpp) + "</code></div>"
        : "";

      var warnHtml = item.danger && item.warn
        ? '<div class="cmd-modal-warn"><strong>⚠ Lưu ý an toàn: </strong>' + fmtText(item.warn) + "</div>"
        : "";

      var flagsHtml = (item.flags || []).map(function (f) {
        return "<tr><td>" + esc(f[0]) + "</td><td>" + fmtText(f[1]) + "</td></tr>";
      }).join("");

      var relHtml = (item.related || []).filter(function (rid) { return !!cmdMap[rid]; }).map(function (rid) {
        return '<button type="button" class="cmd-rel-btn" data-open-rel="' + esc(rid) + '">' + esc(cmdMap[rid].cmd) + "</button>";
      }).join("");

      var exampleFile = item.cat === "cargo" ? "terminal.sh" : "main.rs";

      modalBody.innerHTML =
        '<p class="cmd-modal-eyebrow"><span class="cat-dot" style="--cat-col:' + esc(cat.color) + '"></span>' + esc(cat.name) + " · " + esc(item.edition || "Rust") + " · " + esc(LEVEL_LABELS[item.level] || item.level) + "</p>" +
        '<h2 id="cmd-modal-title" class="cmd-modal-title">' + esc(item.cmd) + "</h2>" +
        '<p class="cmd-modal-sub">' + fmtText(item.short) + "</p>" +
        '<p class="cmd-modal-explain">' + fmtText(item.explain) + "</p>" +
        cppHtml +
        warnHtml +
        '<div class="cmd-modal-sec">' +
          '<p class="cmd-modal-sec-title">Cú pháp chuẩn</p>' +
          '<div class="cmd-modal-syntax"><code>' + esc(item.syntax) + '</code><button type="button" class="cmd-copy-mini" data-modal-copy="syntax">Copy</button></div>' +
        "</div>" +
        (flagsHtml ? (
          '<div class="cmd-modal-sec">' +
            '<p class="cmd-modal-sec-title">Điểm cốt lõi, phương thức &amp; cờ hay dùng</p>' +
            '<table class="cmd-flags-table"><tbody>' + flagsHtml + "</tbody></table>" +
          "</div>"
        ) : "") +
        '<div class="cmd-modal-sec">' +
          '<p class="cmd-modal-sec-title">Ví dụ thực tế</p>' +
          '<div class="tpl-code-wrap">' +
            '<div class="tpl-code-bar"><span>' + exampleFile + '</span><button type="button" class="cmd-copy-mini" data-modal-copy="example">Copy ví dụ</button></div>' +
            '<pre class="tpl-pre"><code>' + highlightRust(item.example) + "</code></pre>" +
          "</div>" +
        "</div>" +
        '<div class="cmd-modal-sec">' +
          '<div class="cmd-modal-tip"><strong>Mẹo thực chiến Rust: </strong>' + fmtText(item.tip) + "</div>" +
        "</div>" +
        (relHtml ? (
          '<div class="cmd-modal-sec">' +
            '<p class="cmd-modal-sec-title">Khái niệm &amp; lệnh liên quan</p>' +
            '<div class="cmd-related">' + relHtml + "</div>" +
          "</div>"
        ) : "");

      modal.dataset.currentId = item.id;
      renderModalNav(item.id);
      modal.querySelector(".cmd-modal-scroll").scrollTop = 0;
      if (!modal.open) modal.showModal();
    }

    function closeModal(dlg) {
      if (!dlg || !dlg.open || dlg.classList.contains("is-closing")) return;
      dlg.classList.add("is-closing");
      var done = function () { dlg.removeEventListener("animationend", onEnd); dlg.classList.remove("is-closing"); if (dlg.open) dlg.close(); };
      var onEnd = function (e) { if (e.target === dlg) done(); };
      dlg.addEventListener("animationend", onEnd);
      setTimeout(done, 320);
    }

    function setMode(mode) {
      state.mode = mode;
      modeBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-archive-mode") === mode)); });
      var isCmd = mode === "commands";
      if (cmdControls) cmdControls.hidden = !isCmd;
      cmdGrid.hidden = !isCmd;
      if (moreWrap) moreWrap.hidden = !isCmd || state.expanded;
      tplGrid.hidden = isCmd;
      if (isCmd) renderCommands();
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        if (clearBtn) clearBtn.classList.toggle("is-visible", state.query.length > 0);
        if (state.mode !== "commands") setMode("commands");
        renderCommands();
      });
    }
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        searchInput.value = "";
        state.query = "";
        clearBtn.classList.remove("is-visible");
        renderCommands();
        searchInput.focus();
      });
    }
    DOC.addEventListener("keydown", function (e) {
      if (modal && modal.open && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var activeTag = (DOC.activeElement && DOC.activeElement.tagName) || "";
        if (activeTag !== "INPUT" && activeTag !== "TEXTAREA") {
          if (e.key === "ArrowLeft") { e.preventDefault(); stepModal(-1); return; }
          if (e.key === "ArrowRight") { e.preventDefault(); stepModal(1); return; }
        }
      }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var tag = (DOC.activeElement && DOC.activeElement.tagName) || "";
        if (tag !== "INPUT" && tag !== "TEXTAREA" && !(modal && modal.open)) {
          e.preventDefault();
          if (searchInput) {
            searchInput.scrollIntoView({ behavior: "smooth", block: "center" });
            searchInput.focus();
          }
        }
      }
    });

    catRail.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn) return;
      state.cat = btn.getAttribute("data-cat");
      renderCatRail();
      renderCommands();
    });

    lvlBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.lvl = btn.getAttribute("data-lvl");
        lvlBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
        renderCommands();
      });
    });

    if (cppToggle) {
      cppToggle.addEventListener("click", function () {
        state.showCpp = !state.showCpp;
        cppToggle.setAttribute("aria-pressed", String(state.showCpp));
        cmdGrid.classList.toggle("archive-hide-cpp", !state.showCpp);
      });
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener("click", function () { setMode(btn.getAttribute("data-archive-mode")); });
    });

    if (moreBtn) {
      moreBtn.addEventListener("click", function () {
        state.expanded = true;
        renderCommands();
      });
    }

    cmdGrid.addEventListener("click", function (e) {
      var resetBtn = e.target.closest("[data-reset-filters]");
      if (resetBtn) {
        state.cat = "all"; state.lvl = "all"; state.query = "";
        if (searchInput) searchInput.value = "";
        if (clearBtn) clearBtn.classList.remove("is-visible");
        lvlBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lvl") === "all")); });
        renderCatRail();
        renderCommands();
        return;
      }
      var copyBtn = e.target.closest("[data-copy-syntax]");
      if (copyBtn) {
        e.stopPropagation();
        var item = cmdMap[copyBtn.getAttribute("data-copy-syntax")];
        if (item) {
          copyText(item.syntax, item.cmd);
          copyBtn.classList.add("is-copied");
          copyBtn.textContent = "✓";
          setTimeout(function () { copyBtn.classList.remove("is-copied"); copyBtn.textContent = "Copy"; }, 1400);
        }
        return;
      }
      var card = e.target.closest("[data-cmd-id]");
      if (card) openCommandModal(card.getAttribute("data-cmd-id"));
    });

    cmdGrid.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        var card = e.target.closest("[data-cmd-id]");
        if (card && !e.target.closest("button")) {
          e.preventDefault();
          openCommandModal(card.getAttribute("data-cmd-id"));
        }
      }
    });

    tplGrid.addEventListener("click", function (e) {
      var cp = e.target.closest("[data-copy-tpl]");
      if (cp) {
        var t = TEMPLATES.filter(function (x) { return x.id === cp.getAttribute("data-copy-tpl"); })[0];
        if (t) copyText(t.code, t.filename);
        return;
      }
      var dl = e.target.closest("[data-dl-tpl]");
      if (dl) {
        var t2 = TEMPLATES.filter(function (x) { return x.id === dl.getAttribute("data-dl-tpl"); })[0];
        if (t2) downloadBlob(t2.code + "\n", t2.filename, "text/plain;charset=utf-8");
      }
    });

    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target.closest("[data-close]") || e.target === modal) { closeModal(modal); return; }
        var navBtn = e.target.closest("[data-modal-nav]");
        if (navBtn && !navBtn.disabled) {
          stepModal(navBtn.getAttribute("data-modal-nav") === "prev" ? -1 : 1);
          return;
        }
        var rel = e.target.closest("[data-open-rel]");
        if (rel) { openCommandModal(rel.getAttribute("data-open-rel")); return; }
        var mc = e.target.closest("[data-modal-copy]");
        if (mc) {
          var item = cmdMap[modal.dataset.currentId];
          if (item) {
            var kind = mc.getAttribute("data-modal-copy");
            copyText(kind === "example" ? item.example : item.syntax, kind === "example" ? "ví dụ Rust" : item.cmd);
          }
        }
      });
      modal.addEventListener("cancel", function (e) { e.preventDefault(); closeModal(modal); });
    }

    function downloadBlob(content, filename, mime) {
      var blob = new Blob([content], { type: mime || "text/markdown;charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = DOC.createElement("a");
      a.href = url; a.download = filename;
      DOC.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      showToast("Đã tải xuống " + filename + "!");
    }

    function buildOfflineCheatSheet() {
      var out = [
        "# RUSTFOLIO — TỔNG HỢP TOÀN BỘ " + COMMANDS.length + " LỆNH & CÚ PHÁP RUST (KÈM ĐỐI CHIẾU C++)",
        "",
        "Biên dịch 1 tệp nhanh: `rustc main.rs && ./main`",
        "Khởi tạo dự án chuẩn:  `cargo new my_app && cd my_app && cargo run`",
        ""
      ];
      CATS.forEach(function (cat) {
        var group = COMMANDS.filter(function (c) { return c.cat === cat.id; });
        if (!group.length) return;
        out.push("---");
        out.push("");
        out.push("## " + cat.name + " (" + group.length + " mục)");
        out.push("");
        out.push("| Rust | Cú pháp nhanh | Tương đương C++ | Tác dụng |");
        out.push("| :--- | :--- | :--- | :--- |");
        group.forEach(function (c) {
          var clean = function (v) { return String(v || "").replace(/\|/g, "\\|").replace(/\n/g, " "); };
          out.push("| **" + clean(c.cmd) + "** | `" + clean(c.syntax) + "` | " + clean(c.cpp) + " | " + clean(c.short) + " |");
        });
        out.push("");
      });
      return out.join("\n") + "\n";
    }

    Array.prototype.forEach.call(DOC.querySelectorAll("[data-download-pack]"), function (el) {
      el.addEventListener("click", function (e) {
        e.preventDefault();
        downloadBlob(buildOfflineCheatSheet(), "rustfolio-cheatsheet.md", "text/markdown;charset=utf-8");
      });
    });

    renderCatRail();
    renderCommands();
    renderTemplates();
  }

  DOC.readyState === "loading"
    ? DOC.addEventListener("DOMContentLoaded", bootArchive)
    : bootArchive();
})();
