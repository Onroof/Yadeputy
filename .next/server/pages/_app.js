"use strict";
(() => {
var exports = {};
exports.id = 888;
exports.ids = [888];
exports.modules = {

/***/ 4563:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Q": () => (/* binding */ createAuthStoreSlice)
/* harmony export */ });
const createAuthStoreSlice = (set)=>({
        user: undefined,
        setAuthUser (user) {
            set(()=>({
                    user
                }));
        },
        removeAuthUser () {
            set(()=>({
                    user: undefined
                }));
        }
    });


/***/ }),

/***/ 2010:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "A": () => (/* binding */ createDeputiesStoreSlice)
/* harmony export */ });
/* unused harmony export deputiesStoreSliceInitialState */
const deputiesStoreSliceInitialState = {
    deputies: []
};
const createDeputiesStoreSlice = (set)=>({
        ...deputiesStoreSliceInitialState,
        removeDeputy (id) {
            set((state)=>({
                    deputies: state.deputies.filter((deputy)=>deputy.id !== id)
                }));
        }
    });


/***/ }),

/***/ 5450:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MO": () => (/* binding */ initializeStore),
/* harmony export */   "g3": () => (/* binding */ StoreProvider)
/* harmony export */ });
/* unused harmony exports initStore, StoreContext, useBoundStore, useHydrate */
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6912);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _auth__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4563);
/* harmony import */ var _deputies__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2010);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zustand__WEBPACK_IMPORTED_MODULE_1__]);
zustand__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];





let store;
const initStore = (preloadedState = {})=>{
    return (0,zustand__WEBPACK_IMPORTED_MODULE_1__.create)((...cfg)=>({
            ...(0,_auth__WEBPACK_IMPORTED_MODULE_4__/* .createAuthStoreSlice */ .Q)(...cfg),
            ...(0,_deputies__WEBPACK_IMPORTED_MODULE_3__/* .createDeputiesStoreSlice */ .A)(...cfg),
            ...preloadedState
        }));
};
const StoreContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_2__.createContext)(null);
const StoreProvider = ({ children , store  })=>{
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(StoreContext.Provider, {
        value: store,
        children: children
    });
};
function useBoundStore(selector) {
    const store = useContext(StoreContext);
    if (!selector) {
        return store.getState();
    }
    const values = store.getState();
    return selector(values);
}
const initializeStore = (preloadedState = {})=>{
    let _store = store ?? initStore(preloadedState);
    // After navigating to a page with an initial Zustand state, merge that state
    // with the current state in the store, and create a new store
    if (preloadedState && store) {
        _store = initStore({
            ...store.getState(),
            ...preloadedState
        });
        // Reset the current store
        store = null;
    }
    // For SSG and SSR always create a new store
    if (true) return _store;
    // Create the store once in the client
    if (!store) store = _store;
    return _store;
};
function useHydrate(initialState = {}) {
    const state = typeof initialState === "string" ? JSON.parse(initialState) : initialState;
    const store = React.useMemo(()=>initializeStore(state), [
        state
    ]);
    return store;
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5258:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _lib_store__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5450);
/* harmony import */ var _client_shared_trpc__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3232);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6190);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_lib_store__WEBPACK_IMPORTED_MODULE_2__, _client_entities_current_user__WEBPACK_IMPORTED_MODULE_4__]);
([_lib_store__WEBPACK_IMPORTED_MODULE_2__, _client_entities_current_user__WEBPACK_IMPORTED_MODULE_4__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);






const MyApp = ({ Component , pageProps  })=>{
    const store = (0,_lib_store__WEBPACK_IMPORTED_MODULE_2__/* .initializeStore */ .MO)();
    const setCurrentUser = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_4__/* .useCurrentUser */ .xJ)((model)=>model.setAuthUser);
    _client_entities_current_user__WEBPACK_IMPORTED_MODULE_4__/* .currentUserApi.useGetUser */ .s$.useGetUser({
        refetchOnWindowFocus: false,
        retryOnMount: false,
        retry: 0,
        onSuccess (user) {
            if (!user) return;
            setCurrentUser(user);
        }
    });
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_lib_store__WEBPACK_IMPORTED_MODULE_2__/* .StoreProvider */ .g3, {
        store: store,
        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(Component, {
            ...pageProps
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_client_shared_trpc__WEBPACK_IMPORTED_MODULE_3__/* .withTrpc */ .J)(MyApp));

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

/***/ 6912:
/***/ ((module) => {

module.exports = import("zustand");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [554,190], () => (__webpack_exec__(5258)));
module.exports = __webpack_exports__;

})();