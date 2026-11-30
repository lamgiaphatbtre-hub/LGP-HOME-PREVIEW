/* ===========================================
   LÂM GIA PHÁT - SOCIAL FOOTER
   DÙNG CHUNG CHO TẤT CẢ CÁC TRANG
=========================================== */

(function () {
    "use strict";

    /* THÔNG TIN MẠNG XÃ HỘI */

    const CONFIG = {
        facebook: "https://www.facebook.com/lam.gia.phat.kova",
        tiktok: "https://www.tiktok.com/@lamgiaphatbtre",
        youtube:
            "https://www.youtube.com/@Xaydungtrongoilamgiaphat-1985/shorts",
        zaloPhone: "0986681897 (Trần Thanh Lâm)",
    };

    const FOOTER_ID = "lgp-social-global";

    /* TẠO GIAO DIỆN */

    const style = document.createElement("style");

    style.textContent = `

        #${FOOTER_ID} {
            width: 100%;
            max-width: 1400px;
            margin: 30px auto 15px;
            padding: 20px 15px;
            background: transparent;
            border: none;
            box-shadow: none;
            text-align: center;
            font-family: "Times New Roman", serif;
            box-sizing: border-box;
        }

        #${FOOTER_ID} * {
            box-sizing: border-box;
        }

        #${FOOTER_ID} .lgp-social-title {
            margin: 0 0 22px;
            color: #f0d098;
            font-size: 20px;
            font-weight: bold;
            letter-spacing: 1px;
            text-align: center;
        }

        #${FOOTER_ID} .lgp-social-links {
            display: flex;
            justify-content: center;
            align-items: center;
            flex-wrap: wrap;
            gap: 38px;
        }

        #${FOOTER_ID} .lgp-social-link {
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            gap: 9px;
            padding: 5px;
            background: transparent;
            border: none;
            box-shadow: none;
            color: #ffffff;
            text-decoration: none;
            font-size: 14px;
            font-weight: bold;
            transition: .2s;
        }

        #${FOOTER_ID} .lgp-social-link:hover {
            color: #f0d098;
            transform: translateY(-3px);
        }

        #${FOOTER_ID} .lgp-social-icon {
            display: flex;
            align-items: center;
            justify-content: center;
            width: 35px;
            height: 35px;
            color: #d6aa60;
            font-size: 28px;
            font-weight: bold;
        }

        #${FOOTER_ID} .lgp-social-link.is-disabled {
            opacity: .55;
            cursor: default;
        }

        #${FOOTER_ID} .lgp-social-link.is-disabled:hover {
            transform: none;
        }

        #${FOOTER_ID} .lgp-social-phone {
            margin-top: 20px;
            color: #f0d098;
            font-size: 15px;
            font-weight: bold;
        }

        #${FOOTER_ID} .lgp-social-phone a {
            color: inherit;
            text-decoration: none;
        }

        @media (max-width: 650px) {

            #${FOOTER_ID} {
                padding: 18px 8px;
            }

            #${FOOTER_ID} .lgp-social-title {
                font-size: 17px;
            }

            #${FOOTER_ID} .lgp-social-links {
                display: grid;
                grid-template-columns:
                    repeat(4, minmax(0,1fr));
                gap: 8px;
            }

            #${FOOTER_ID} .lgp-social-link {
                font-size: 11px;
                gap: 7px;
            }

            #${FOOTER_ID} .lgp-social-icon {
                font-size: 24px;
            }

            #${FOOTER_ID} .lgp-social-phone {
                font-size: 14px;
            }
        }
    `;

    document.head.appendChild(style);

    /* TẠO LIÊN KẾT */

    function createLink(name, icon, url) {

        const link = document.createElement("a");
        link.className = "lgp-social-link";

        const symbol = document.createElement("span");
        symbol.className = "lgp-social-icon";
        symbol.textContent = icon;

        const label = document.createElement("span");
        label.textContent = name;

        link.appendChild(symbol);
        link.appendChild(label);

        if (url) {
            link.href = url;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        } else {
            link.classList.add("is-disabled");
            link.removeAttribute("href");
            link.setAttribute("aria-disabled", "true");
        }

        return link;
    }

    /* HIỂN THỊ FOOTER */

    function renderFooter() {

        if (document.getElementById(FOOTER_ID)) {
            return;
        }

        const footer = document.createElement("section");
        footer.id = FOOTER_ID;

        const title = document.createElement("h2");
        title.className = "lgp-social-title";
        title.textContent =
            "KẾT NỐI VỚI LÂM GIA PHÁT";

        const links = document.createElement("div");
        links.className = "lgp-social-links";

        links.appendChild(
            createLink("FACEBOOK", "f", CONFIG.facebook)
        );

        links.appendChild(
            createLink("TIKTOK", "♪", CONFIG.tiktok)
        );

        links.appendChild(
            createLink("YOUTUBE", "▶", CONFIG.youtube)
        );

        links.appendChild(
            createLink(
                "ZALO",
                "☎",
                "https://zalo.me/" + CONFIG.zaloPhone
            )
        );

        const phone = document.createElement("div");
        phone.className = "lgp-social-phone";

        const phoneLink = document.createElement("a");

        phoneLink.href =
            "https://zalo.me/" + CONFIG.zaloPhone;

        phoneLink.target = "_blank";
        phoneLink.rel = "noopener noreferrer";

        phoneLink.textContent =
            "HOTLINE: " + CONFIG.zaloPhone;

        phone.appendChild(phoneLink);

        footer.appendChild(title);
        footer.appendChild(links);
        footer.appendChild(phone);

        /* ƯU TIÊN CHÈN TRƯỚC BẢN QUYỀN */

        const copyright = document.querySelector(
            "footer.footer, footer"
        );

        if (copyright) {
            copyright.insertAdjacentElement(
                "beforebegin",
                footer
            );
        } else {
            document.body.appendChild(footer);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            renderFooter
        );
    } else {
        renderFooter();
    }

})();