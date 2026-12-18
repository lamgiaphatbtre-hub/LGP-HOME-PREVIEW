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
    /* Thứ tự mỗi dòng: Kinh tế, Trung cấp, Cao cấp */
    const PLAIN = {
        "foundation.html": [
            "Móng đóng cừ tràm, hợp nhà nhỏ đến vừa trên nền đất yếu.",
            "Móng chạy liền một dải dưới tường, thép to hơn, nhà ít bị lún nghiêng.",
            "Ép cọc bê tông sâu xuống lớp đất cứng. Vững nhất, hợp nhà nhiều tầng."],
        "wall.html": [
            "Tường mỏng 10 cm cho cả trong và ngoài nhà, tiết kiệm chi phí.",
            "Tường dày 20 cm: mát hơn, đỡ ồn, ít thấm. Chân tường xây gạch đặc chống ẩm.",
            "Tường dày 20 cm như gói Trung cấp. Vài vách trong nhà làm mỏng theo bản vẽ."],
        "roof.html": [
            "Khung mái bằng sắt hộp, lợp ngói Ý Mỹ.",
            "Khung mái thép nhẹ mạ chống gỉ (Lysat Eratek), lợp ngói Ý Mỹ.",
            "Khung mái thép nhẹ Eratek Úc chống gỉ, mái nhẹ hơn. Lợp ngói Ý Mỹ."],
        "stairs.html": [
            "Cầu thang bê tông, bậc ốp đá trắng – đen, tay vịn nhôm, lan can kính.",
            "Bậc ốp đá loại khá hơn, tay vịn gỗ gõ đỏ, lan can kính.",
            "Bậc đổ bê tông, ốp đá loại tốt nhất, tay vịn gỗ gõ đỏ, lan can kính."],
        "moimot.html": [
            "Chỉ dọn sạch mặt bằng. Gói này không phun thuốc chống mối.",
            "Dọn sạch gỗ mục, rễ cây và phun thuốc chống mối dưới nền trước khi đổ bê tông.",
            "Như gói Trung cấp, thêm khảo sát trước khi làm và theo dõi mối sau khi xong."],
        "wckhuvucuot.html": [
            "Chống thấm nhà vệ sinh ở mức cơ bản, tường xây gạch ống.",
            "Chống thấm kỹ: chân tường gạch đặc, sàn quét chống thấm có lưới, trám kín quanh ống nước.",
            "Chống thấm kỹ như gói Trung cấp, kiểm tra thêm phần thoát nước và hoàn thiện."],
        "bancongsanthuong.html": [
            "Sàn quét chống thấm 5 lớp có lưới, trám kín quanh ống thoát, chân lan can đổ liền sàn.",
            "Sàn quét chống thấm 5 lớp có lưới, trám kín quanh ống thoát, chân lan can đổ liền sàn.",
            "Sàn quét chống thấm 5 lớp có lưới, trám kín quanh ống thoát, chân lan can đổ liền sàn."],
        "vitricoong.html": [
            "Chỗ ống nước đi xuyên sàn được trám kín, dán lưới và quét chống thấm để nước không rỉ xuống dưới.",
            "Chỗ ống nước đi xuyên sàn được trám kín, dán lưới và quét chống thấm để nước không rỉ xuống dưới.",
            "Chỗ ống nước đi xuyên sàn được trám kín, dán lưới và quét chống thấm để nước không rỉ xuống dưới."],
        "chantuong.html": [
            "Chân tường xây 3 lớp gạch đặc, chống ẩm cơ bản.",
            "Chân tường xây 5 lớp gạch đặc và lăn chống thấm, đỡ ẩm, đỡ bong tróc.",
            "Chân tường xây 5 lớp gạch đặc và lăn chống thấm, đỡ ẩm, đỡ bong tróc."],
        "lighting.html": [
            "Dùng đèn Rạng Đông, đủ sáng cho sinh hoạt hằng ngày.",
            "Dùng đèn Nanoco, có thêm đèn trang trí.",
            "Dùng đèn Panasonic, nhiều lớp ánh sáng, đẹp nhất."],
        "congtacocam.html": [
            "Công tắc, ổ cắm hiệu Sino, mẫu đơn giản.",
            "Công tắc, ổ cắm hiệu Nanoco, mẫu đẹp hơn.",
            "Công tắc, ổ cắm hiệu Panasonic, mẫu sang nhất."],
        "hethongdien.html": [
            "Chỉ có 1 cầu dao (CB) tổng cho cả nhà. Khi sửa điện phải ngắt điện cả nhà.",
            "Có cầu dao riêng cho từng tầng, từng phòng ngủ, máy lạnh, bếp: hư chỗ nào ngắt chỗ đó. Dây điện chính Cadivi to hơn.",
            "Như gói Trung cấp, dây điện chính to hơn nữa (Cadivi 8.0 – 12.0), đủ sức cho cả nhà dùng."],
        "hethongcapthoatnuoc.html": [
            "Ống nước Bình Minh loại thường, ống thoát cỡ vừa (60 – 90).",
            "Ống thoát to (114), nối cong nên ít nghẹt, có chỗ thông tắc, có sẵn ống thoát nước máy lạnh.",
            "Như gói Trung cấp, thêm ống nước nóng và lạnh đều là ống PPR hàn nhiệt."],
        "tiles.html": [
            "Gạch men phổ thông, bền, tiết kiệm.",
            "Gạch loại khá, kiểu dáng hợp với nhà.",
            "Gạch cao cấp, mẫu mới theo xu hướng."],
        "grout.html": [
            "Chà ron bằng keo chà ron thường.",
            "Chà ron bằng keo chà ron thường, làm kỹ cho đường ron đẹp hơn.",
            "Ron nền dùng keo Epoxy: ít bám bẩn, dễ lau chùi."],
        "paint.html": [
            "Sơn ở mức cơ bản, tiết kiệm.",
            "Sơn loại tốt hơn, tường đẹp hơn.",
            "Sơn cao cấp, màu đồng bộ, đẹp nhất."],
        "door.html": [
            "Cửa nhôm Xingfa Việt Nam, phụ kiện Kinlong.",
            "Cửa nhôm Xingfa Việt Nam loại 1, phụ kiện Kinlong, Huy Hoàng chính hãng.",
            "Cửa nhôm Xingfa Quảng Đông tem đỏ chính hãng, phụ kiện Kinlong loại 1."],
        "kitchen.html": [
            "Không có tủ bếp: chỉ đổ bệ bê tông, lát gạch, chậu và vòi rửa loại thường.",
            "Có tủ bếp trên và dưới bằng gỗ chống ẩm Ba Thanh, chậu, vòi rửa và bếp gas.",
            "Tủ bếp gỗ An Cường, có bếp gas, máy hút mùi và kệ chén nâng hạ."],
        "bathroom.html": [
            "Thiết bị vệ sinh loại thường, bảo hành 1 năm. Có bồn nước 1000 lít, không có máy nước nóng năng lượng mặt trời.",
            "Thiết bị loại khá, bảo hành 2 năm. Có máy nước nóng năng lượng mặt trời 160 lít và bồn nước 1000 lít.",
            "Thiết bị Inax hoặc Toto, bảo hành từ 5 năm. Có máy nước nóng năng lượng mặt trời 180 lít và bồn nước 1000 lít."],
        "interior.html": [
            "Nội thất gọn, đơn giản, đủ dùng.",
            "Có vách trang trí giả gỗ, tủ kệ gỗ chống ẩm, đèn âm trần và đèn rọi.",
            "Vách ốp vân đá, tủ gỗ An Cường, đèn hắt trang trí, sofa nỉ nhập khẩu."],
        "betuhoai.html": [
            "Hầm cầu xây ngoài nhà để dễ hút sau này. Tường mỏng, không quét chống thấm.",
            "Hầm cầu xây ngoài nhà để dễ hút sau này. Tường dày gấp đôi và quét chống thấm, đỡ rò rỉ.",
            "Hầm cầu xây ngoài nhà để dễ hút sau này. Tường dày gấp đôi và quét chống thấm, đỡ rò rỉ."],
        "baohanhkythuat.html": [
            "Bảo hành phần xây dựng 1 năm.",
            "Bảo hành phần xây dựng 3 năm.",
            "Bảo hành phần xây dựng 5 năm."],
        "kythuatdiennuoc.html": [
            "Bảo hành điện nước 3 năm. Dây điện đi trong ống, tách riêng với ống nước.",
            "Bảo hành điện nước 5 năm. Dây điện đi trong ống, tách riêng với ống nước.",
            "Bảo hành điện nước 10 năm. Dây điện đi trong ống, tách riêng với ống nước."],
        "nhatkythicong.html": [
            "Mỗi ngày kỹ sư chụp ảnh công trình gửi vào nhóm chat. Bạn xem trên điện thoại, không cần tới tận nơi.",
            "Mỗi ngày kỹ sư chụp ảnh công trình gửi vào nhóm chat. Bạn xem trên điện thoại, không cần tới tận nơi.",
            "Mỗi ngày kỹ sư chụp ảnh công trình gửi vào nhóm chat. Bạn xem trên điện thoại, không cần tới tận nơi."],
        "theodoigiamsat.html": [
            "Gắn camera ở công trình, bạn xem trực tiếp trên điện thoại. Có kỹ sư kiểm tra tại chỗ.",
            "Gắn camera ở công trình, bạn xem trực tiếp trên điện thoại. Có kỹ sư kiểm tra tại chỗ.",
            "Gắn camera ở công trình, bạn xem trực tiếp trên điện thoại. Có kỹ sư kiểm tra tại chỗ."]
    };

    function addPlain() {
        const list = PLAIN[currentFile()];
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
