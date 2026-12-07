/* ==================================================
   LÂM GIA PHÁT - LGP HOME PREVIEW
   THÀNH PHẦN DÙNG CHUNG CHO TẤT CẢ CÁC TRANG
   1. Thanh điều hướng dưới đáy (iPad / điện thoại)
   2. Nút Zalo nổi (máy tính)
   3. Nút lên đầu trang
================================================== */

(function () {
    "use strict";

    const PHONE = "0986681897";
    const ZALO = "https://zalo.me/" + PHONE;

    const ICONS = {
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M10 21v-6h4v6"/></svg>',
        grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
        calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M8.5 7h7"/><path d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01M8.5 19h.01M12 19h.01M15.5 19h.01"/></svg>',
        star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8 6.6 19.7l1.1-6.1L3.2 9.4l6.1-.8Z"/></svg>',
        chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12Z"/></svg>',
        up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>'
    };

    /* Các trang con thuộc nhóm "Hạng mục" */
    const CATEGORY_PAGES = [
        "preview.html", "foundation.html", "wall.html", "roof.html", "stairs.html",
        "moimot.html", "wckhuvucuot.html", "bancongsanthuong.html", "vitricoong.html",
        "chantuong.html", "lighting.html", "congtacocam.html", "hethongdien.html",
        "hethongcapthoatnuoc.html", "tiles.html", "grout.html", "paint.html", "door.html",
        "kitchen.html", "bathroom.html", "interior.html", "betuhoai.html",
        "baohanhkythuat.html", "kythuatdiennuoc.html", "nhatkythicong.html",
        "theodoigiamsat.html"
    ];

    function currentFile() {
        const file = decodeURIComponent(location.pathname.split("/").pop() || "").toLowerCase();
        return file || "index.html";
    }

    function readChoice(key, valid, fallback) {
        const fromUrl = new URLSearchParams(location.search).get(key);
        if (valid.includes(fromUrl)) return fromUrl;
        try {
            const saved = localStorage.getItem(key === "roof" ? "lgpRoof" : "lgpPackage");
            if (valid.includes(saved)) return saved;
        } catch (e) {}
        return fallback;
    }

    function choiceQuery() {
        const pkg = readChoice("package", ["standard", "plus", "premium"], "plus");
        const roof = readChoice("roof", ["flat", "thai"], "flat");
        return "package=" + pkg + "&roof=" + roof;
    }

    function el(html) {
        const t = document.createElement("template");
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }

    function buildTabbar() {
        if (document.querySelector(".lgp-tabbar")) return;
        const file = currentFile();
        const q = choiceQuery();

        const tabs = [
            { key: "home", label: "Trang chủ", href: "index.html", icon: ICONS.home,
              active: file === "index.html" },
            { key: "grid", label: "Hạng mục", href: "preview.html?" + q, icon: ICONS.grid,
              active: CATEGORY_PAGES.includes(file) },
            { key: "calc", label: "Khái toán", href: "khaitoan.html?" + q, icon: ICONS.calc,
              active: file === "khaitoan.html" },
            { key: "star", label: "Khách hàng", href: "ykienkhachhang.html", icon: ICONS.star,
              active: file === "ykienkhachhang.html" },
            { key: "chat", label: "Zalo", href: ZALO, icon: ICONS.chat, cta: true, external: true }
        ];

        const nav = el('<nav class="lgp-tabbar" aria-label="Điều hướng chính"><div class="lgp-tabbar-inner"></div></nav>');
        const inner = nav.firstElementChild;

        tabs.forEach(function (t) {
            const a = document.createElement("a");
            a.className = "lgp-tab" + (t.active ? " is-active" : "") + (t.cta ? " is-cta" : "");
            a.href = t.href;
            if (t.active) a.setAttribute("aria-current", "page");
            if (t.external) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
            a.innerHTML = t.icon + "<span>" + t.label + "</span>";
            inner.appendChild(a);
        });

        document.body.appendChild(nav);
    }

    function buildFab() {
        if (document.querySelector(".lgp-fab")) return;
        const a = el(
            '<a class="lgp-fab" target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo với Lâm Gia Phát">' +
            '<span class="lgp-fab-icon">' + ICONS.chat + '</span>' +
            '<span>Tư vấn Zalo</span></a>'
        );
        a.href = ZALO;
        document.body.appendChild(a);
    }

    function buildToTop() {
        if (document.querySelector(".lgp-totop")) return;
        const b = el('<button type="button" class="lgp-totop" aria-label="Lên đầu trang">' + ICONS.up + '</button>');
        b.addEventListener("click", function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
        document.body.appendChild(b);

        let ticking = false;
        window.addEventListener("scroll", function () {
            if (ticking) return;
            ticking = true;
            requestAnimationFrame(function () {
                b.classList.toggle("is-visible", window.scrollY > 600);
                ticking = false;
            });
        }, { passive: true });
    }

    /* ==============================================
       ĐƠN GIÁ THEO LOẠI MÁI (TRIỆU/M²)
       Trang con ghi sẵn giá NHÀ MÁI BẰNG.
       Nếu khách chọn NHÀ MÁI THÁI, tự đổi sang giá mái Thái.
       Khi đổi giá: sửa bảng này + trang chủ (index.html)
       + trang khái toán (khaitoan.html).
    ============================================== */

    const ROOF_PRICES = {
        flat: { standard: "8,5", plus: "10", premium: "12" },
        thai: { standard: "9,5", plus: "11", premium: "13" }
    };

    function applyRoofPrices() {
        const file = currentFile();
        /* Các trang này tự tính giá theo loại mái */
        if (["index.html", "khaitoan.html", "preview.html"].includes(file)) return;

        const roof = readChoice("roof", ["flat", "thai"], "flat");
        if (roof === "flat") return;

        /* Bảng chuyển: giá mái bằng -> giá mái đang chọn */
        const map = {};
        Object.keys(ROOF_PRICES.flat).forEach(function (pkg) {
            map[ROOF_PRICES.flat[pkg]] = ROOF_PRICES[roof][pkg];
        });

        const pattern = /(^|[^\d,])(8,5|10|12)(\s*TRIỆU\/M²)/gi;

        function fixNode(node) {
            const text = node.nodeValue;
            if (!text || text.indexOf("/M²") === -1 && text.indexOf("/m²") === -1) return;
            const next = text.replace(pattern, function (m, pre, value, unit) {
                return pre + map[value] + unit;
            });
            if (next !== text) node.nodeValue = next;
        }

        function walk(root) {
            if (root.nodeType === 3) { fixNode(root); return; }
            const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            let n;
            while ((n = w.nextNode())) fixNode(n);
        }

        walk(document.body);

        /* Trang con đổi giá bằng JavaScript khi khách bấm chuyển gói */
        new MutationObserver(function (mutations) {
            mutations.forEach(function (m) {
                if (m.type === "characterData") fixNode(m.target);
                m.addedNodes.forEach(walk);
            });
        }).observe(document.body, { childList: true, characterData: true, subtree: true });
    }

    function init() {
        applyRoofPrices();
        buildTabbar();
        buildFab();
        buildToTop();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
