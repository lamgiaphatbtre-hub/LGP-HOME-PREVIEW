/* ============================================================
   LÂM GIA PHÁT - LGP HOME PREVIEW
   MENU CHUYỂN NHANH HẠNG MỤC - PHIÊN BẢN DÙNG CHUNG

   CHỨC NĂNG:
   1. Dùng chung cho nhiều trang HTML
   2. Tự nhận diện hạng mục đang xem
   3. Không hiển thị trang hiện tại trong menu
   4. Giữ nguyên gói xây dựng
   5. Không có nút nổi bên phải
   6. Responsive máy tính / điện thoại
   7. Có thể bổ sung hạng mục không giới hạn
============================================================ */

(function () {
    "use strict";

    /* ========================================================
       1. DANH SÁCH HẠNG MỤC

       QUAN TRỌNG:
       Các tên file bên dưới là cấu hình dự kiến.
       Anh cần sửa lại cho đúng tên file HTML thực tế.
    ======================================================== */

    const GROUPS = {

        /* NHÓM 1: KẾT CẤU */

        ketcau: {
            title: "KẾT CẤU",
            items: [
                {
                    name: "MÓNG – CỌC – THÉP",
                    file: "foundation.html"
                },
                {
                    name: "TƯỜNG XÂY",
                    file: "wall.html"
                },
                {
                    name: "HỆ MÁI",
                    file: "roof.html"
                },
                {
                    name: "CẦU THANG",
                    file: "stairs.html"
                },
                {
                    name: "XỊT CHỐNG MỐI",
                    file: "moimot.html"
                }
            ]
        },

        /* NHÓM 2: HOÀN THIỆN */

        chongtham: {
            title: "CHỐNG THẤM",
            items: [
                {
                    name: "WC – KHU VỰC ƯỚT",
                    file: "wckhuvucuot.html"
                },
                {
                    name: "BAN CÔNG – SÂN THƯỢNG",
                    file: "bancongsanthuong.html"
                },
                {
                    name: "CHỐNG THẤM CỔ ỐNG",
                    file: "vitricoong.html"
                },
                {
                    name: "CHÂN TƯỜNG CHỐNG THẤM",
                    file: "chantuong.html"
                }
            ]
        },

        /* NHÓM 3: ĐIỆN – NƯỚC */

        diennuoc: {
            title: "ĐIỆN – NƯỚC",
            items: [
                {
                    name: "ĐÈN CHIẾU SÁNG",
                    file: "lighting.html"
                },
                {
                    name: "CÔNG TẮC – Ổ CẮM",
                    file: "congtacocam.html"
                },
                {
                    name: "HỆ THỐNG ĐIỆN",
                    file: "hethongdien.html"
                },
                {
                    name: "HỆ THỐNG NƯỚC",
                    file: "hethongcapthoatnuoc.html"
                }
            ]
        },

        /* NHÓM 4: NỘI THẤT – TIỆN NGHI */

        hoanthien: {
            title: "HOÀN THIỆN",
            items: [
                {
                    name: "GẠCH ỐP LÁT",
                    file: "tiles.html"
                },
                {
                    name: "RON GẠCH",
                    file: "grout.html"
                },
                {
                    name: "SƠN",
                    file: "paint.html"
                },
                {
                    name: "CỬA",
                    file: "door.html"
                }
            ]
        },

        /* NHÓM 5: BẢO HÀNH – GIÁM SÁT */

        tienghi: {
            title: "TIỆN NGHI",
            items: [
                {
                    name: "TỦ BẾP",
                    file: "kitchen.html"
                },
                {
                    name: "THIẾT BỊ VỆ SINH",
                    file: "bathroom.html"
                },
                {
                    name: "ĐÈN CHIẾU SÁNG",
                    file: "lighting.html"
                },
                {
                    name: "NỘI THẤT",
                    file: "interior.html"
                },
                {
                    name: "BỂ TỰ HOẠI",
                    file: "betuhoai.html"
                }
            ]
        },

        /* NHÓM 7: KHÁCH HÀNG */

        baohanh: {
            title: "BẢO HÀNH SAU BÀN GIAO",
            items: [
                {
                    name: "KỸ THUẬT XÂY DỰNG",
                    file: "baohanhkythuat.html"
                },
                {
                    name: "KỸ THUẬT ĐIỆN – NƯỚC",
                    file: "kythuatdiennuoc.html"
                },
                {
                    name: "NHẬT KÝ THI CÔNG",
                    file: "nhatkythicong.html"
                },
                {
                    name: "THEO DÕI & GIÁM SÁT",
                    file: "theodoigiamsat.html"
                }
            ]
        }

    };

    /* ========================================================
       2. CẤU HÌNH
    ======================================================== */

    const WRAPPER_ID = "lgp-category-menu-wrapper";
    const MENU_ID = "lgp-category-menu-dropdown";
    const STYLE_ID = "lgp-category-menu-styles";

    /* ========================================================
       3. XÁC ĐỊNH TRANG ĐANG XEM
    ======================================================== */

    function getCurrentFile() {

        return decodeURIComponent(
            window.location.pathname.split("/").pop()
        ).toLowerCase();

    }

    function findCurrentItem() {

        const currentFile = getCurrentFile();

        for (const [groupKey, group] of Object.entries(GROUPS)) {

            const item = group.items.find(function (entry) {

                return entry.file.toLowerCase() === currentFile;

            });

            if (item) {

                return {
                    groupKey: groupKey,
                    group: group,
                    item: item
                };

            }
        }

        return null;
    }

    /* ========================================================
       4. GIỮ NGUYÊN GÓI XÂY DỰNG
    ======================================================== */

    function getCurrentPackage() {

        const validPackages = [
            "standard",
            "plus",
            "premium"
        ];

        const params = new URLSearchParams(
            window.location.search
        );

        const fromUrl = params.get("package");

        if (validPackages.includes(fromUrl)) {
            return fromUrl;
        }

        try {

            const saved = localStorage.getItem("lgpPackage");

            if (validPackages.includes(saved)) {
                return saved;
            }

        } catch (error) {}

        return "plus";
    }

    /* ========================================================
       5. TÌM NÚT HẠNG MỤC TRÊN HEADER

       Ưu tiên id="lgp-category-button".
       Nếu chưa có ID, tự tìm theo nội dung.
    ======================================================== */

    function findHeaderButton() {

        const fixedButton = document.getElementById(
            "lgp-category-button"
        );

        if (fixedButton) {
            return fixedButton;
        }

        const selectors = [
            "header",
            ".header",
            ".topbar",
            ".site-header"
        ];

        const candidates = [];

        selectors.forEach(function (selector) {

            document.querySelectorAll(
                selector + " *"
            ).forEach(function (element) {

                if (!candidates.includes(element)) {
                    candidates.push(element);
                }

            });

        });

        const matching = candidates.filter(function (element) {

            const content = (
                element.textContent || ""
            ).trim().replace(/\s+/g, " ");

            return (
                /^HẠNG MỤC\s*:/i.test(content) ||
                /^KẾT CẤU\s*[→:–-]/i.test(content)
            );

        });

        /*
           Chọn phần tử nhỏ nhất chứa tiêu đề,
           tránh thay thế cả thanh header.
        */

        matching.sort(function (a, b) {

            return (
                a.querySelectorAll("*").length -
                b.querySelectorAll("*").length
            );

        });

        return matching[0] || null;
    }

    /* ========================================================
       6. GIAO DIỆN CSS
    ======================================================== */

    function addStyles() {

        if (document.getElementById(STYLE_ID)) {
            return;
        }

        const style = document.createElement("style");

        style.id = STYLE_ID;

        style.textContent = `

            /* KHUNG CHỨA */

            #${WRAPPER_ID} {
                position: relative !important;
                display: inline-flex !important;
                align-items: center !important;
                font-family: "Times New Roman", serif !important;
                z-index: 9999 !important;
            }

            /* NÚT HẠNG MỤC */

            #${WRAPPER_ID} .lgp-menu-trigger {

                display: inline-flex !important;
                align-items: center !important;
                justify-content: center !important;

                gap: 9px !important;

                padding: 11px 17px !important;

                background: #111923 !important;

                border: 1px solid rgba(214,170,96,.55) !important;

                border-radius: 30px !important;

                color: #ffffff !important;

                font-family: "Times New Roman", serif !important;

                font-size: 13px !important;
                font-weight: bold !important;

                cursor: pointer !important;

                transition: all .2s ease !important;
            }

            #${WRAPPER_ID} .lgp-menu-trigger:hover {

                border-color: #d6aa60 !important;

                color: #f0d098 !important;
            }

            #${WRAPPER_ID} .lgp-menu-trigger:focus-visible {

                outline: 2px solid #d6aa60 !important;

                outline-offset: 3px !important;
            }

            /* DẤU MŨI TÊN */

            #${WRAPPER_ID} .lgp-menu-chevron {

                color: #d6aa60 !important;

                font-size: 12px !important;

                transition: transform .2s ease !important;
            }

            #${WRAPPER_ID}
            .lgp-menu-trigger[aria-expanded="true"]
            .lgp-menu-chevron {

                transform: rotate(180deg) !important;
            }

            /* MENU XỔ XUỐNG */

            #${MENU_ID} {

                position: absolute !important;

                top: calc(100% + 10px) !important;

                right: 0 !important;
                left: auto !important;

                width: 300px !important;

                max-width: calc(100vw - 24px) !important;

                max-height: 65vh !important;

                overflow-y: auto !important;

                padding: 12px !important;

                background: #0b131d !important;

                border: 1px solid rgba(214,170,96,.65) !important;

                border-radius: 14px !important;

                box-shadow: 0 18px 45px rgba(0,0,0,.55) !important;

                box-sizing: border-box !important;

                z-index: 99999 !important;
            }

            #${MENU_ID}[hidden] {
                display: none !important;
            }

            /* TIÊU ĐỀ MENU */

            #${MENU_ID} .lgp-menu-title {

                padding: 5px 8px 12px !important;

                color: #d6aa60 !important;

                font-size: 13px !important;

                font-weight: bold !important;

                text-align: center !important;

                border-bottom: 1px solid rgba(214,170,96,.25) !important;

                margin-bottom: 8px !important;
            }

            /* CÁC HẠNG MỤC */

            #${MENU_ID} .lgp-menu-link {

                display: flex !important;

                align-items: center !important;

                justify-content: space-between !important;

                gap: 12px !important;

                padding: 13px !important;

                margin-top: 7px !important;

                background: #17212c !important;

                border: 1px solid rgba(255,255,255,.1) !important;

                border-radius: 9px !important;

                color: #ffffff !important;

                text-decoration: none !important;

                font-family: "Times New Roman", serif !important;

                font-size: 13px !important;

                font-weight: bold !important;

                transition: all .2s ease !important;
            }

            #${MENU_ID} .lgp-menu-link:hover {

                background: #283645 !important;

                border-color: #d6aa60 !important;

                color: #f0d098 !important;
            }

            #${MENU_ID} .lgp-menu-arrow {

                color: #d6aa60 !important;

                font-size: 18px !important;

                flex-shrink: 0 !important;
            }

            /* RESPONSIVE */

            @media (max-width: 650px) {

                #${WRAPPER_ID} .lgp-menu-trigger {

                    padding: 10px 12px !important;

                    font-size: 11px !important;

                    text-align: center !important;
                }

                #${MENU_ID} {

                    width: min(280px, calc(100vw - 24px)) !important;
                }

                #${MENU_ID} .lgp-menu-link {

                    font-size: 12px !important;
                }
            }
        `;

        document.head.appendChild(style);
    }

    /* ========================================================
       7. TẠO MENU
    ======================================================== */

    function initMenu() {

        const current = findCurrentItem();

        if (!current) {
            return;
        }

        if (document.getElementById(WRAPPER_ID)) {
            return;
        }

        const originalButton = findHeaderButton();

        if (!originalButton) {

            console.warn(
                "LGP: Không tìm thấy nút hạng mục trên header."
            );

            return;
        }

        addStyles();

        const wrapper = document.createElement("div");

        wrapper.id = WRAPPER_ID;

        /* NÚT BẤM */

        const trigger = document.createElement("button");

        trigger.type = "button";

        trigger.className = "lgp-menu-trigger";

        trigger.setAttribute(
            "aria-expanded",
            "false"
        );

        trigger.setAttribute(
            "aria-controls",
            MENU_ID
        );

        const label = document.createElement("span");

        label.textContent =
            "HẠNG MỤC: " + current.item.name;

        const chevron = document.createElement("span");

        chevron.className = "lgp-menu-chevron";

        chevron.textContent = "▼";

        trigger.append(label, chevron);

        /* MENU */

        const menu = document.createElement("nav");

        menu.id = MENU_ID;

        menu.hidden = true;

        menu.setAttribute(
            "aria-label",
            "Chuyển nhanh hạng mục"
        );

        const title = document.createElement("div");

        title.className = "lgp-menu-title";

        title.textContent =
            "CHỌN HẠNG MỤC " + current.group.title;

        menu.appendChild(title);

        /*
           KHÔNG HIỂN THỊ TRANG ĐANG XEM
        */

        const otherItems = current.group.items.filter(
            function (item) {

                return (
                    item.file.toLowerCase() !==
                    current.item.file.toLowerCase()
                );

            }
        );

        otherItems.forEach(function (item) {

            const link = document.createElement("a");

            link.className = "lgp-menu-link";

            const url = new URL(
                item.file,
                window.location.href
            );

            url.searchParams.set(
                "package",
                getCurrentPackage()
            );

            link.href = url.href;

            const name = document.createElement("span");

            name.textContent = item.name;

            const arrow = document.createElement("span");

            arrow.className = "lgp-menu-arrow";

            arrow.textContent = "→";

            link.append(name, arrow);

            menu.appendChild(link);

        });

        if (otherItems.length === 0) {

            const empty = document.createElement("div");

            empty.style.cssText =
                "padding:12px;color:#d6aa60;text-align:center;";

            empty.textContent =
                "Chưa có hạng mục khác trong nhóm.";

            menu.appendChild(empty);
        }

        /*
           THAY NÚT CŨ
        */

        originalButton.replaceWith(wrapper);

        wrapper.append(trigger, menu);

        /* ====================================================
           8. ĐÓNG / MỞ MENU
        ==================================================== */

        function closeMenu() {

            menu.hidden = true;

            trigger.setAttribute(
                "aria-expanded",
                "false"
            );
        }

        function openMenu() {

            /*
               Cập nhật lại package trước khi mở,
               phòng trường hợp khách vừa chuyển gói.
            */

            menu.querySelectorAll("a").forEach(function (link) {

                const url = new URL(link.href);

                url.searchParams.set(
                    "package",
                    getCurrentPackage()
                );

                link.href = url.href;

            });

            menu.hidden = false;

            trigger.setAttribute(
                "aria-expanded",
                "true"
            );
        }

        trigger.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                event.stopPropagation();

                if (menu.hidden) {

                    openMenu();

                } else {

                    closeMenu();

                }
            }
        );

        document.addEventListener(
            "click",
            function (event) {

                if (!wrapper.contains(event.target)) {

                    closeMenu();

                }
            }
        );

        document.addEventListener(
            "keydown",
            function (event) {

                if (event.key === "Escape") {

                    closeMenu();

                    trigger.focus();

                }
            }
        );

    }

    /* ========================================================
       9. KHỞI ĐỘNG
    ======================================================== */

    if (document.readyState === "loading") {

        document.addEventListener(
            "DOMContentLoaded",
            initMenu
        );

    } else {

        initMenu();

    }

})();