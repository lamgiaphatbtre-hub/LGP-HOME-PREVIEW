/* ==================================================
   LÂM GIA PHÁT - TĂNG TRẢI NGHIỆM TRANG HẠNG MỤC
   Dùng chung cho 24 trang hạng mục (body.lgp-cat)
   1. Đưa thanh chọn gói lên trên ảnh
   2. Đường dẫn quay lại nhóm hạng mục
   3. Vuốt / bấm mũi tên trên ảnh để đổi gói
   4. Phóng to ảnh toàn màn hình
   5. Hạng mục trước / sau + nút tính khái toán
   6. Ghi nhớ gói khách vừa chọn
   7. Câu tóm tắt dễ hiểu cho từng gói
================================================== */

(function () {
    "use strict";

    /* Danh sách nhóm & hạng mục - giống trang Khám phá (preview.html) */
    const GROUPS = {
        structure: { name: "Kết cấu", items: [
            ["foundation.html", "Móng – Cọc – Thép"], ["wall.html", "Tường xây"],
            ["roof.html", "Hệ mái"], ["stairs.html", "Cầu thang"], ["moimot.html", "Xịt chống mối"] ] },
        waterproof: { name: "Chống thấm", items: [
            ["wckhuvucuot.html", "WC – Khu vực ướt"], ["bancongsanthuong.html", "Ban công – Sân thượng"],
            ["vitricoong.html", "Cổ ống thoát nước"], ["chantuong.html", "Chân tường"] ] },
        electric: { name: "Điện – Nước", items: [
            ["lighting.html", "Đèn chiếu sáng"], ["congtacocam.html", "Công tắc – Ổ cắm"],
            ["hethongdien.html", "Hệ thống điện"], ["hethongcapthoatnuoc.html", "Hệ thống cấp thoát nước"] ] },
        finish: { name: "Hoàn thiện", items: [
            ["tiles.html", "Gạch ốp lát"], ["grout.html", "Ron gạch"], ["paint.html", "Sơn"], ["door.html", "Cửa"] ] },
        comfort: { name: "Tiện nghi", items: [
            ["kitchen.html", "Tủ bếp"], ["bathroom.html", "Thiết bị vệ sinh"],
            ["interior.html", "Nội thất"], ["betuhoai.html", "Bể tự hoại"] ] },
        warranty: { name: "Bảo hành", items: [
            ["baohanhkythuat.html", "Bảo hành kỹ thuật xây dựng"], ["kythuatdiennuoc.html", "Bảo hành điện – nước"],
            ["nhatkythicong.html", "Nhật ký thi công"], ["theodoigiamsat.html", "Theo dõi & giám sát"] ] }
    };

    const PACKAGES = ["standard", "plus", "premium"];

    const SVG = {
        back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
        next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>',
        zoom: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M9 21H3v-6"/><path d="M21 3l-7 7"/><path d="M3 21l7-7"/></svg>',
        calc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2.5" width="14" height="19" rx="3"/><path d="M8.5 7h7M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 16h.01M12 16h.01M15.5 16h.01"/></svg>',
        chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8.5 8.5 0 0 1-12.4 7.6L3 21l1.4-5.2A8.5 8.5 0 1 1 21 12Z"/></svg>'
    };

    function currentFile() {
        return decodeURIComponent(location.pathname.split("/").pop() || "").toLowerCase();
    }

    function findGroup() {
        const file = currentFile();
        for (const key in GROUPS) {
            const idx = GROUPS[key].items.findIndex(function (it) { return it[0] === file; });
            if (idx > -1) return { key: key, group: GROUPS[key], index: idx };
        }
        return null;
    }

    function activePackage() {
        const btn = document.querySelector(".package-button.active");
        if (btn && PACKAGES.includes(btn.dataset.package)) return btn.dataset.package;
        const p = new URLSearchParams(location.search).get("package");
        if (PACKAGES.includes(p)) return p;
        try {
            const s = localStorage.getItem("lgpPackage");
            if (PACKAGES.includes(s)) return s;
        } catch (e) {}
        return "plus";
    }

    function roof() {
        try {
            const r = localStorage.getItem("lgpRoof");
            return r === "thai" ? "thai" : "flat";
        } catch (e) { return "flat"; }
    }

    function el(html) {
        const t = document.createElement("template");
        t.innerHTML = html.trim();
        return t.content.firstElementChild;
    }

    /* ---------- 1. THANH CHỌN GÓI LÊN TRÊN ---------- */

    function moveSwitcher() {
        const sw = document.querySelector(".switch-area");
        const viewer = document.querySelector(".viewer");
        if (sw && viewer && viewer.parentNode) {
            viewer.parentNode.insertBefore(sw, viewer);
            sw.setAttribute("aria-label", "Chọn gói xây dựng để so sánh");
        }
    }

    /* ---------- 2. ĐƯỜNG DẪN QUAY LẠI NHÓM ---------- */

    function addCrumb(info) {
        const intro = document.querySelector(".intro");
        if (!intro || !info) return;
        const a = el('<a class="cat-crumb">' + SVG.back + '<span>Nhóm ' + info.group.name + '</span></a>');
        a.href = "preview.html?category=" + info.key + "&package=" + activePackage();
        a.addEventListener("click", function () {
            a.href = "preview.html?category=" + info.key + "&package=" + activePackage();
        });
        intro.insertBefore(a, intro.firstChild);
    }

    /* ---------- 3 & 4. ẢNH: VUỐT, MŨI TÊN, PHÓNG TO ---------- */

    function switchBy(step) {
        const buttons = Array.from(document.querySelectorAll(".package-button"));
        if (!buttons.length) return;
        const idx = buttons.findIndex(function (b) { return b.classList.contains("active"); });
        const next = buttons[Math.min(buttons.length - 1, Math.max(0, idx + step))];
        if (next && next !== buttons[idx]) next.click();
    }

    function updateArrows(prev, next) {
        const buttons = Array.from(document.querySelectorAll(".package-button"));
        const idx = buttons.findIndex(function (b) { return b.classList.contains("active"); });
        prev.disabled = idx <= 0;
        next.disabled = idx >= buttons.length - 1;
    }

    function enhanceImage() {
        const panel = document.querySelector(".image-panel");
        if (!panel) return;
        const img = panel.querySelector("img");
        if (!img) return;

        /* Bọc ảnh vào khung để đặt nút lên trên */
        const media = el('<div class="cat-media"></div>');
        img.parentNode.insertBefore(media, img);
        media.appendChild(img);
        const placeholder = panel.querySelector(".placeholder");
        if (placeholder) media.appendChild(placeholder);

        const arrows = el(
            '<div class="cat-arrows">' +
            '<button type="button" class="cat-arrow" aria-label="Gói thấp hơn">' + SVG.back + '</button>' +
            '<button type="button" class="cat-arrow" aria-label="Gói cao hơn">' + SVG.next + '</button>' +
            '</div>'
        );
        const prev = arrows.children[0];
        const next = arrows.children[1];
        prev.addEventListener("click", function () { switchBy(-1); });
        next.addEventListener("click", function () { switchBy(1); });
        media.appendChild(arrows);

        const hint = el('<span class="cat-swipe-hint">' + SVG.back + 'Vuốt để đổi gói' + SVG.next + '</span>');
        hint.querySelectorAll("svg").forEach(function (s) { s.style.width = "14px"; s.style.height = "14px"; });
        media.appendChild(hint);
        setTimeout(function () { hint.style.opacity = "0"; }, 3500);

        const zoom = el('<button type="button" class="cat-zoom" aria-label="Phóng to ảnh">' + SVG.zoom + '</button>');
        media.appendChild(zoom);

        const box = el('<div class="cat-lightbox" role="dialog" aria-modal="true" aria-label="Ảnh phóng to"><img alt=""><button type="button" aria-label="Đóng">×</button></div>');
        document.body.appendChild(box);
        function openBox() {
            box.querySelector("img").src = img.currentSrc || img.src;
            box.querySelector("img").alt = img.alt;
            box.classList.add("is-open");
            document.documentElement.style.overflow = "hidden";
        }
        function closeBox() {
            box.classList.remove("is-open");
            document.documentElement.style.overflow = "";
        }
        zoom.addEventListener("click", openBox);
        img.addEventListener("click", openBox);
        img.style.cursor = "zoom-in";
        box.addEventListener("click", closeBox);
        document.addEventListener("keydown", function (e) {
            if (e.key === "Escape") closeBox();
            if (box.classList.contains("is-open")) return;
            if (e.target.closest && e.target.closest("input, textarea, select")) return;
            if (e.key === "ArrowLeft") switchBy(-1);
            if (e.key === "ArrowRight") switchBy(1);
        });

        /* Vuốt trái / phải để đổi gói */
        let sx = null, sy = null;
        media.addEventListener("touchstart", function (e) {
            sx = e.touches[0].clientX; sy = e.touches[0].clientY;
        }, { passive: true });
        media.addEventListener("touchend", function (e) {
            if (sx === null) return;
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) switchBy(dx < 0 ? 1 : -1);
            sx = sy = null;
        }, { passive: true });

        /* Cập nhật mũi tên + ghi nhớ gói mỗi khi đổi */
        document.querySelectorAll(".package-button").forEach(function (b) {
            b.addEventListener("click", function () {
                setTimeout(function () {
                    updateArrows(prev, next);
                    try { localStorage.setItem("lgpPackage", activePackage()); } catch (e) {}
                    updateBottom();
                }, 0);
            });
        });
        updateArrows(prev, next);
    }

    /* ---------- 5. HẠNG MỤC TRƯỚC / SAU + KHÁI TOÁN ---------- */

    let bottom = null;
    let infoRef = null;

    function buildBottom(info) {
        infoRef = info;
        const anchor = document.querySelector(".navigation") || document.querySelector(".footer");
        if (!anchor || !info) return;

        bottom = el(
            '<section class="cat-bottom" aria-label="Xem tiếp">' +
            '<nav class="cat-next" aria-label="Hạng mục trước và sau"></nav>' +
            '<div class="cat-cta">' +
            '<p><strong>Muốn biết chi phí cho ngôi nhà của bạn?</strong>Tính nhanh theo diện tích và gói đang xem.</p>' +
            '<div class="cat-cta-actions">' +
            '<a class="cat-btn cat-btn-gold" data-calc>' + SVG.calc + 'Tính chi phí</a>' +
            '<a class="cat-btn cat-btn-ghost" href="https://zalo.me/0986681897" target="_blank" rel="noopener noreferrer">' + SVG.chat + 'Hỏi qua Zalo</a>' +
            '</div></div></section>'
        );
        anchor.parentNode.insertBefore(bottom, anchor);
        updateBottom();
    }

    function updateBottom() {
        if (!bottom || !infoRef) return;
        const pkg = activePackage();
        const items = infoRef.group.items;
        const prev = items[infoRef.index - 1];
        const next = items[infoRef.index + 1];
        const nav = bottom.querySelector(".cat-next");

        function card(item, label, cls) {
            if (!item) return '<span class="is-empty"></span>';
            return '<a class="' + cls + '" href="' + item[0] + '?package=' + pkg + '"><small>' + label + '</small><strong>' + item[1] + '</strong></a>';
        }

        nav.innerHTML =
            card(prev, "‹ HẠNG MỤC TRƯỚC", "is-prev") +
            (next ? card(next, "HẠNG MỤC TIẾP ›", "is-next")
                  : '<a class="is-next" href="preview.html?category=' + infoRef.key + '&package=' + pkg + '"><small>XONG NHÓM ' + infoRef.group.name.toUpperCase() + '</small><strong>Xem nhóm khác ›</strong></a>');

        bottom.querySelector("[data-calc]").href = "khaitoan.html?package=" + pkg + "&roof=" + roof();
    }

    /* ---------- BẤM LOGO: VỀ TRANG CHỦ ---------- */

    function linkBrand() {
        const brand = document.querySelector(".header .brand");
        if (!brand || brand.tagName === "A") return;
        const a = document.createElement("a");
        a.className = brand.className;
        a.href = "index.html";
        a.setAttribute("aria-label", "Về trang chủ Lâm Gia Phát");
        a.style.color = "inherit";
        a.style.textDecoration = "none";
        a.style.cursor = "pointer";
        while (brand.firstChild) a.appendChild(brand.firstChild);
        brand.replaceWith(a);
    }

    /* ---------- 7. CÂU TÓM TẮT DỄ HIỂU CHO TỪNG GÓI ---------- */
    /* Dữ liệu câu tóm tắt nằm ở lgp-plain.js (dùng chung với trang Vật tư) */

    function addPlain() {
        const list = (window.LGP_PLAIN || {})[currentFile()];
        const head = document.getElementById("packageName");
        if (!list || !head) return;
        const box = el('<div class="cat-plain" aria-live="polite"><b>Nói dễ hiểu</b><p></p></div>');
        head.parentNode.insertBefore(box, head);
        const text = box.querySelector("p");
        function update() { text.textContent = list[PACKAGES.indexOf(activePackage())] || list[1]; }
        update();
        new MutationObserver(update).observe(head, { childList: true, characterData: true, subtree: true });
    }


    /* ---------- KHỞI ĐỘNG ---------- */

    function init() {
        if (!document.body.classList.contains("lgp-cat")) return;
        linkBrand();
        const info = findGroup();
        moveSwitcher();
        addCrumb(info);
        enhanceImage();
        buildBottom(info);
        addPlain();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
