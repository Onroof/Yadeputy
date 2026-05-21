"use strict";
(() => {
var exports = {};
exports.id = 302;
exports.ids = [302,159,172,9,346,332,866];
exports.modules = {

/***/ 5490:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "D": () => (/* binding */ Title)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const Title = (props)=>{
    const { children , level , className  } = props;
    const sizeMap = {
        1: "text-3xl md:text-4xl font-bold",
        2: "text-2xl md:text-3xl font-bold",
        3: "text-xl md:text-2xl, font-medium"
    };
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("h1", {
        className: sizeMap[level] + " " + className,
        children: children
    });
};


/***/ }),

/***/ 7840:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "getServerSideProps": () => (/* binding */ getServerSideProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2036);
/* harmony import */ var _server_modules_common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2316);
/* harmony import */ var _ui_kit_title__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5490);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(9563);
/* harmony import */ var next_image__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(next_image__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8109);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(6577);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_1__, _server_modules_common_utils__WEBPACK_IMPORTED_MODULE_2__, _constants__WEBPACK_IMPORTED_MODULE_7__]);
([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_1__, _server_modules_common_utils__WEBPACK_IMPORTED_MODULE_2__, _constants__WEBPACK_IMPORTED_MODULE_7__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









const AuthPage = ()=>{
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_5__.useRouter)();
    const { kind  } = router.query;
    const View = _constants__WEBPACK_IMPORTED_MODULE_7__.PAGE_VIEW_REPRESENTATION_MAP.get(kind);
    const title = _constants__WEBPACK_IMPORTED_MODULE_7__.PAGE_VIEW_TITLE_MAP.get(kind);
    const layoutPrefferedView = _constants__WEBPACK_IMPORTED_MODULE_7__.PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP.get(kind);
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_1__/* .DefaultLayout */ .H, {
        prefferedView: layoutPrefferedView,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
            className: "grid grid-cols-1 items-center lg:grid-cols-2 min-h-[90vh]",
            children: [
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_3__/* .Title */ .D, {
                            className: "mb-10 col-[1/2]",
                            level: "1",
                            children: title
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(View, {})
                    ]
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_image__WEBPACK_IMPORTED_MODULE_4___default()), {
                    className: "col-span-2 align-center row-full",
                    src: "/assets/images/hero.svg",
                    width: "700px",
                    height: "700px",
                    alt: "Депутат, разбирающий бумаги"
                })
            ]
        })
    });
};
const getServerSideProps = async (ctx)=>{
    try {
        (0,_server_modules_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .assertAuthorized */ .QX)(ctx);
        return {
            redirect: {
                destination: "/",
                permanent: false
            }
        };
    } catch  {
        const paths = [
            _types__WEBPACK_IMPORTED_MODULE_8__.PageView.SignIn,
            _types__WEBPACK_IMPORTED_MODULE_8__.PageView.SignUp
        ];
        const kind = ctx.params?.kind;
        if (paths.includes(kind)) {
            return {
                props: {
                    kind
                }
            };
        }
        return {
            redirect: {
                destination: "/",
                permanent: false
            }
        };
    }
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AuthPage);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 8109:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP": () => (/* binding */ PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP),
/* harmony export */   "PAGE_VIEW_REPRESENTATION_MAP": () => (/* binding */ PAGE_VIEW_REPRESENTATION_MAP),
/* harmony export */   "PAGE_VIEW_TITLE_MAP": () => (/* binding */ PAGE_VIEW_TITLE_MAP),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2036);
/* harmony import */ var _types__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6577);
/* harmony import */ var _views_sign_in__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9404);
/* harmony import */ var _views_sign_up__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7842);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_0__, _views_sign_in__WEBPACK_IMPORTED_MODULE_2__, _views_sign_up__WEBPACK_IMPORTED_MODULE_3__]);
([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_0__, _views_sign_in__WEBPACK_IMPORTED_MODULE_2__, _views_sign_up__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);




const PAGE_VIEW_LAYOUT_PREFFERED_VIEW_MAP = new Map().set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignIn, _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_0__/* .DefaultLayout.View.WithSignUpOffer */ .H.View.WithSignUpOffer).set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignUp, _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_0__/* .DefaultLayout.View.WithSignInOffer */ .H.View.WithSignInOffer);
const PAGE_VIEW_TITLE_MAP = new Map().set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignIn, "Вход").set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignUp, "Регистрация");
const PAGE_VIEW_REPRESENTATION_MAP = new Map().set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignIn, _views_sign_in__WEBPACK_IMPORTED_MODULE_2__.SignInForm).set(_types__WEBPACK_IMPORTED_MODULE_1__.PageView.SignUp, _views_sign_up__WEBPACK_IMPORTED_MODULE_3__.SignUpForm);
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (()=>null);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 6577:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PageView": () => (/* binding */ PageView),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
var PageView;
(function(PageView) {
    PageView["SignIn"] = "sign-in";
    PageView["SignUp"] = "sign-up";
})(PageView || (PageView = {}));
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (()=>null);


/***/ }),

/***/ 9404:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInForm": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.SignInForm),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4086);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (()=>null);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 7842:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpForm": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.SignUpForm),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6333);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (()=>null);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5834:
/***/ ((module) => {

module.exports = require("@trpc/client/links/httpBatchLink");

/***/ }),

/***/ 1671:
/***/ ((module) => {

module.exports = require("@trpc/client/links/loggerLink");

/***/ }),

/***/ 1782:
/***/ ((module) => {

module.exports = require("@trpc/react");

/***/ }),

/***/ 6368:
/***/ ((module) => {

module.exports = require("@trpc/server");

/***/ }),

/***/ 7096:
/***/ ((module) => {

module.exports = require("bcrypt");

/***/ }),

/***/ 9344:
/***/ ((module) => {

module.exports = require("jsonwebtoken");

/***/ }),

/***/ 3280:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/app-router-context.js");

/***/ }),

/***/ 2796:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/head-manager-context.js");

/***/ }),

/***/ 4957:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/head.js");

/***/ }),

/***/ 4014:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/i18n/normalize-locale-path.js");

/***/ }),

/***/ 744:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/image-config-context.js");

/***/ }),

/***/ 5843:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/image-config.js");

/***/ }),

/***/ 8524:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/is-plain-object.js");

/***/ }),

/***/ 8020:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/mitt.js");

/***/ }),

/***/ 4406:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/page-path/denormalize-page-path.js");

/***/ }),

/***/ 4964:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router-context.js");

/***/ }),

/***/ 1751:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/add-path-prefix.js");

/***/ }),

/***/ 6220:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/compare-states.js");

/***/ }),

/***/ 299:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-next-pathname-info.js");

/***/ }),

/***/ 3938:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/format-url.js");

/***/ }),

/***/ 9565:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-asset-path-from-route.js");

/***/ }),

/***/ 5789:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/get-next-pathname-info.js");

/***/ }),

/***/ 1428:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/is-dynamic.js");

/***/ }),

/***/ 8854:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-path.js");

/***/ }),

/***/ 1292:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/parse-relative-url.js");

/***/ }),

/***/ 4567:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/path-has-prefix.js");

/***/ }),

/***/ 979:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/querystring.js");

/***/ }),

/***/ 3297:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/remove-trailing-slash.js");

/***/ }),

/***/ 6052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/resolve-rewrites.js");

/***/ }),

/***/ 4226:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-matcher.js");

/***/ }),

/***/ 5052:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/router/utils/route-regex.js");

/***/ }),

/***/ 9232:
/***/ ((module) => {

module.exports = require("next/dist/shared/lib/utils.js");

/***/ }),

/***/ 968:
/***/ ((module) => {

module.exports = require("next/head");

/***/ }),

/***/ 1853:
/***/ ((module) => {

module.exports = require("next/router");

/***/ }),

/***/ 6689:
/***/ ((module) => {

module.exports = require("react");

/***/ }),

/***/ 1175:
/***/ ((module) => {

module.exports = require("react-query");

/***/ }),

/***/ 997:
/***/ ((module) => {

module.exports = require("react/jsx-runtime");

/***/ }),

/***/ 72:
/***/ ((module) => {

module.exports = require("superjson");

/***/ }),

/***/ 5641:
/***/ ((module) => {

module.exports = import("react-hook-form");;

/***/ }),

/***/ 9926:
/***/ ((module) => {

module.exports = import("zod");;

/***/ }),

/***/ 6912:
/***/ ((module) => {

module.exports = import("zustand");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [554,46,363,563,190,36,619,333,86,316], () => (__webpack_exec__(7840)));
module.exports = __webpack_exports__;

})();