"use strict";
exports.id = 36;
exports.ids = [36];
exports.modules = {

/***/ 5772:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "W": () => (/* reexport */ useIsPageScrolled)
});

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
;// CONCATENATED MODULE: ./src/client/shared/hooks/use-is-page-scrolled.ts

function useIsPageScrolled() {
    const [isScrolled, setIsScrolled] = external_react_default().useState( true ? false : 0);
    external_react_default().useEffect(()=>{
        const handler = ()=>{
            const currentIsScrolled =  true ? false : 0;
            if (currentIsScrolled !== isScrolled) {
                setIsScrolled(currentIsScrolled);
            }
        };
        window.addEventListener("scroll", handler);
        return ()=>window.removeEventListener("scroll", handler);
    }, [
        setIsScrolled,
        isScrolled
    ]);
    return isScrolled;
}

;// CONCATENATED MODULE: ./src/client/shared/hooks/index.ts



/***/ }),

/***/ 9080:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "k": () => (/* binding */ PREFFERED_VIEW_HEADER_VIEW_MAP)
/* harmony export */ });
/* harmony import */ var _client_widgets_header__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5554);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6334);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_widgets_header__WEBPACK_IMPORTED_MODULE_0__]);
_client_widgets_header__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


const PREFFERED_VIEW_HEADER_VIEW_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_1__/* .View.WithSignInOffer */ .G.WithSignInOffer, _client_widgets_header__WEBPACK_IMPORTED_MODULE_0__/* .Header.View.SignIn */ .h.View.SignIn).set(_enums__WEBPACK_IMPORTED_MODULE_1__/* .View.WithSignUpOffer */ .G.WithSignUpOffer, _client_widgets_header__WEBPACK_IMPORTED_MODULE_0__/* .Header.View.SignUp */ .h.View.SignUp);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 6334:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "G": () => (/* binding */ View)
/* harmony export */ });
var View;
(function(View) {
    View[View["WithSignInOffer"] = 0] = "WithSignInOffer";
    View[View["WithSignUpOffer"] = 1] = "WithSignUpOffer";
})(View || (View = {}));


/***/ }),

/***/ 2036:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "H": () => (/* binding */ DefaultLayout)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6190);
/* harmony import */ var _client_widgets_head__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1679);
/* harmony import */ var _client_widgets_header__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5554);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9080);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6334);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__, _client_widgets_header__WEBPACK_IMPORTED_MODULE_3__, _constants__WEBPACK_IMPORTED_MODULE_4__]);
([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__, _client_widgets_header__WEBPACK_IMPORTED_MODULE_3__, _constants__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);






function DefaultLayout(props) {
    const { prefferedView , children , mainClassName , meta  } = props;
    const user = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__/* .useCurrentUser */ .xJ)((state)=>state.user);
    const headerView = user && _client_widgets_header__WEBPACK_IMPORTED_MODULE_3__/* .Header.View.LoggedIn */ .h.View.LoggedIn || _constants__WEBPACK_IMPORTED_MODULE_4__/* .PREFFERED_VIEW_HEADER_VIEW_MAP.get */ .k.get(prefferedView) || _client_widgets_header__WEBPACK_IMPORTED_MODULE_3__/* .Header.View.SignUp */ .h.View.SignUp;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_head__WEBPACK_IMPORTED_MODULE_2__/* .Head */ .F, {
                meta: meta
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_header__WEBPACK_IMPORTED_MODULE_3__/* .Header */ .h, {
                view: headerView
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                className: "container min-h-[90vh] flex flex-col items-start pb-12 " + mainClassName,
                children: children
            })
        ]
    });
}
DefaultLayout.View = _enums__WEBPACK_IMPORTED_MODULE_5__/* .View */ .G;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 7184:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "K": () => (/* binding */ LogoIcon)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const LogoIcon = ()=>/*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("svg", {
        width: "104",
        height: "24",
        viewBox: "0 0 104 24",
        fill: "none",
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M22.2177 18.398H23.9137V16.814H33.2897V18.398H34.9857V15.15H34.1857V2.42997H26.6977L23.6577 15.15H22.2177V18.398ZM25.4657 15.15L28.0897 3.98197H32.4257V15.15H25.4657Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M47.4518 12.11C47.4518 7.48597 45.4838 5.56597 42.1238 5.56597C38.7638 5.56597 36.7638 7.48597 36.7638 11.582C36.7638 13.486 37.3878 16.878 42.1238 16.878C44.8118 16.878 46.9718 15.646 47.2438 13.246H45.4038C45.2118 14.542 44.0598 15.182 42.1238 15.182C39.1158 15.182 38.7798 13.502 38.7798 12.11H47.4518ZM45.3558 10.686H38.7798C38.9398 8.44597 39.8038 7.22997 42.1238 7.22997C44.4598 7.22997 45.2118 8.44597 45.3558 10.686Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M59.3662 5.61397H48.9182V16.814H50.8862V7.21397H57.3822V16.814H59.3662V5.61397Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M60.6451 5.61397L62.9651 15.31C63.2051 16.334 63.9891 16.814 64.8851 16.814H65.7651L64.8531 20.67C64.6291 21.614 64.1491 22.062 63.6211 22.318L64.5971 23.854C65.7011 23.31 66.3091 22.59 66.7731 20.67L70.3571 5.61397H68.4371L66.1171 15.47H64.9491L62.6131 5.61397H60.6451Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M80.4049 5.61397H71.3649V7.16597H74.9809V16.814H76.8369V7.16597H80.4049V5.61397Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M81.8743 13.342C81.8743 15.39 83.2183 16.878 85.9863 16.878C88.4183 16.878 90.4503 14.734 90.9623 13.182V16.814H92.8343V9.91797C92.8343 8.02997 92.1623 5.56597 87.4903 5.56597C84.5943 5.56597 82.5143 6.81397 82.1943 9.13397H83.8903C84.0983 7.64597 85.6183 7.11797 87.4743 7.11797C90.2743 7.11797 90.9623 8.65397 90.9623 9.48597L85.5223 10.014C83.2823 10.238 81.8743 11.662 81.8743 13.342ZM83.7463 13.358C83.7463 12.478 84.3703 11.502 85.8423 11.358L90.9463 10.894C89.9543 13.886 87.8583 15.326 86.0023 15.326C84.4343 15.326 83.7463 14.494 83.7463 13.358Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M103.014 5.61397H93.9743V7.16597H97.5903V16.814H99.4463V7.16597H103.014V5.61397Z",
                fill: "black"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M13 7.24816C13 10.7406 10.1688 13.5718 6.67638 13.5718C3.18396 13.5718 0.352783 10.7406 0.352783 7.24816C0.352783 3.75573 3.18396 0.924561 6.67638 0.924561C10.1688 0.924561 13 3.75573 13 7.24816ZM2.96612 7.24816C2.96612 9.29728 4.62726 10.9584 6.67638 10.9584C8.72551 10.9584 10.3866 9.29728 10.3866 7.24816C10.3866 5.19904 8.72551 3.5379 6.67638 3.5379C4.62726 3.5379 2.96612 5.19904 2.96612 7.24816Z",
                fill: "#000099"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M11.2932 13.5286C10.2638 15.2007 8.82342 16.5815 7.10921 17.5393C5.395 18.497 3.46409 18.9999 1.50046 19L1.50037 16.4466C3.028 16.4466 4.53018 16.0553 5.86378 15.3102C7.19738 14.5651 8.31797 13.4909 9.11879 12.19L11.2932 13.5286Z",
                fill: "#0069FF"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M10.3702 1.09246H13.0004V18.5803H10.3702V1.09246Z",
                fill: "#000099"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M7.31996 12.7883L8.24332 13.3899L10.3698 14.8169L11.2232 15.4325L11.6709 10.9836L7.31996 12.7883Z",
                fill: "#0069FF"
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
                d: "M17.4723 17.2963C17.4723 18.1196 16.8049 18.7871 15.9816 18.7871C15.1583 18.7871 14.4908 18.1196 14.4908 17.2963C14.4908 16.473 15.1583 15.8056 15.9816 15.8056C16.8049 15.8056 17.4723 16.473 17.4723 17.2963Z",
                fill: "#0069FF"
            })
        ]
    });


/***/ }),

/***/ 1679:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "F": () => (/* binding */ Head)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(968);
/* harmony import */ var next_head__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_head__WEBPACK_IMPORTED_MODULE_1__);


const Head = (props)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_head__WEBPACK_IMPORTED_MODULE_1___default()), {
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("title", {
                    children: "Я.Депутат"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("meta", {
                    name: "description",
                    content: "сайт, позволяющий связать депутатов и граждан"
                }),
                props.meta,
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("link", {
                    rel: "icon",
                    href: "/favicon.ico"
                })
            ]
        })
    });


/***/ }),

/***/ 1757:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "G": () => (/* binding */ View)
/* harmony export */ });
var View;
(function(View) {
    View["SignIn"] = "sign-in";
    View["SignUp"] = "sign-up";
    View["LoggedIn"] = "logged-in";
})(View || (View = {}));


/***/ }),

/***/ 5554:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "h": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.h)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6677);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 6677:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "h": () => (/* binding */ Header)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(363);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _ui_kit_icons_logo__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(7184);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1757);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6190);
/* harmony import */ var _client_shared_hooks__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5772);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_6__]);
_client_entities_current_user__WEBPACK_IMPORTED_MODULE_6__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];








const VIEW_AUTH_BUTTON_MESSAGE_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_5__/* .View.SignUp */ .G.SignUp, "Регистрация").set(_enums__WEBPACK_IMPORTED_MODULE_5__/* .View.SignIn */ .G.SignIn, "Войти").set(_enums__WEBPACK_IMPORTED_MODULE_5__/* .View.LoggedIn */ .G.LoggedIn, "Выход");
const VIEW_PAIRED_PAGE_LINK_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_5__/* .View.SignUp */ .G.SignUp, "/auth/sign-in").set(_enums__WEBPACK_IMPORTED_MODULE_5__/* .View.SignIn */ .G.SignIn, "/auth/sign-up");
function Header(props) {
    const { view  } = props;
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();
    const isPinned = (0,_client_shared_hooks__WEBPACK_IMPORTED_MODULE_7__/* .useIsPageScrolled */ .W)();
    const { signOut  } = _client_entities_current_user__WEBPACK_IMPORTED_MODULE_6__/* .currentUserApi.useSignOut */ .s$.useSignOut();
    const [isVisible, setIsVisible] = react__WEBPACK_IMPORTED_MODULE_3___default().useState(false);
    const toggleVisibility = ()=>{
        setIsVisible((isVisible)=>!isVisible);
    };
    const onAuthButtonClick = async (event)=>{
        event.preventDefault();
        if (view === _enums__WEBPACK_IMPORTED_MODULE_5__/* .View.LoggedIn */ .G.LoggedIn) {
            handleSignOut();
            return;
        }
        redirectToPairedPage();
    };
    async function handleSignOut() {
        await signOut();
        router.reload();
        return;
    }
    function redirectToPairedPage() {
        const nextPage = VIEW_PAIRED_PAGE_LINK_MAP.get(view);
        router.replace(nextPage, undefined, {
            shallow: false
        });
    }
    const authButtonMessage = VIEW_AUTH_BUTTON_MESSAGE_MAP.get(view);
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("header", {
        className: `sticky top-0 w-screen px-[7vw] py-6 z-50 transition-colors ${isPinned && "bg-base"}`,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("nav", {
            className: "flex justify-between",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_1___default()), {
                    href: "/",
                    children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                        className: "mr-8 z-10",
                        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_icons_logo__WEBPACK_IMPORTED_MODULE_4__/* .LogoIcon */ .K, {})
                    })
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("button", {
                    className: `p-2 md:hidden z-10 transition-color duration-300 ${isVisible ? "text-base" : "text-primary"}`,
                    onClick: toggleVisibility,
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "rounded-md w-4 h-[3px] bg-current mb-0.5"
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "rounded-md w-4 h-[3px] bg-current mb-0.5"
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "rounded-md w-4 h-[3px] bg-current"
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("ul", {
                    className: `
						h-screen bg-primary md:bg-transparent md:h-auto translate-x-full flex w-full align-center
						gap-x-9 md:translate-x-0 md:relative fixed top-0 left-0 flex-col md:flex-row justify-center
						items-center gap-y-6 md:gap-y-0 transition-transform md:transition-none duration-300
						text-base md:text-font z-0
						${isVisible && "!translate-x-0"}
					`,
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                            className: "flex items-center",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_1___default()), {
                                href: "/about",
                                children: "О проекте"
                            })
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                            className: "flex items-center",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_1___default()), {
                                href: "/faq",
                                children: "FAQ"
                            })
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("li", {
                            className: "md:ml-auto",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                                type: "button",
                                onClick: onAuthButtonClick,
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                    className: "p-2 block bg-primary text-base rounded-xl min-w-[155px] text-center",
                                    children: authButtonMessage
                                })
                            })
                        })
                    ]
                })
            ]
        })
    });
}
Header.View = _enums__WEBPACK_IMPORTED_MODULE_5__/* .View */ .G;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;