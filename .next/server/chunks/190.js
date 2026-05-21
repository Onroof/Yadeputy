"use strict";
exports.id = 190;
exports.ids = [190];
exports.modules = {

/***/ 7101:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "useGetUser": () => (/* reexport */ useGetUser),
  "useRefreshAuth": () => (/* reexport */ useRefreshAuth),
  "useSignIn": () => (/* reexport */ useSignIn),
  "useSignOut": () => (/* reexport */ useSignOut),
  "useSignUp": () => (/* reexport */ useSignUp)
});

// EXTERNAL MODULE: ./src/client/shared/trpc.ts
var trpc = __webpack_require__(3232);
// EXTERNAL MODULE: ./src/common/routes.ts
var routes = __webpack_require__(1529);
;// CONCATENATED MODULE: ./src/client/entities/current-user/api/sign-in.ts


function useSignIn() {
    const { mutateAsync: signIn , data , error , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        `${routes/* Routes.Auth.root */.Z.Auth.root}${routes/* Routes.Auth.signIn */.Z.Auth.signIn}`
    ]);
    return {
        signIn,
        data,
        error,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/current-user/api/sign-up.ts


function useSignUp() {
    const { mutateAsync: signUp , data , error , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        `${routes/* Routes.Auth.root */.Z.Auth.root}${routes/* Routes.Auth.signUp */.Z.Auth.signUp}`
    ]);
    return {
        signUp,
        data,
        error,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/current-user/api/sign-out.ts


function useSignOut() {
    const { mutateAsync: signOut , data , error , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        `${routes/* Routes.Auth.root */.Z.Auth.root}${routes/* Routes.Auth.signOut */.Z.Auth.signOut}`
    ]);
    return {
        signOut,
        data,
        error,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/current-user/api/refresh-auth.ts


function useRefreshAuth() {
    const { mutateAsync: refreshAuth , data , error , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        `${routes/* Routes.Auth.root */.Z.Auth.root}${routes/* Routes.Auth.refreshAuth */.Z.Auth.refreshAuth}`
    ]);
    return {
        refreshAuth,
        data,
        error,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/current-user/api/get-user.ts



function useGetUser(options) {
    const trpcContext = trpc/* trpc.useContext */.S.useContext();
    const { refreshAuth  } = useRefreshAuth();
    const { data: user , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        `${routes/* Routes.Auth.root */.Z.Auth.root}${routes/* Routes.Auth.getUser */.Z.Auth.getUser}`
    ], {
        ...options,
        onSuccess (success) {
            options?.onSuccess?.(success);
        },
        async onError (error) {
            console.log("ERROR ON GETTING USER", error.data);
            if (error.data?.code === "PRECONDITION_FAILED") {
                try {
                    console.log("Attempting to refresh authorization");
                    await refreshAuth();
                    trpcContext.invalidateQueries([
                        "auth.getUser"
                    ]);
                } catch  {
                    console.log("Failed to refresh authorization. Session expired");
                }
            }
        }
    });
    return {
        user,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/current-user/api/index.ts







/***/ }),

/***/ 6190:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "s$": () => (/* reexport module object */ _api__WEBPACK_IMPORTED_MODULE_1__),
/* harmony export */   "xJ": () => (/* reexport safe */ _model__WEBPACK_IMPORTED_MODULE_0__.x)
/* harmony export */ });
/* harmony import */ var _model__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9242);
/* harmony import */ var _api__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7101);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_model__WEBPACK_IMPORTED_MODULE_0__]);
_model__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];



__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 9242:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "x": () => (/* binding */ useCurrentUser)
/* harmony export */ });
/* unused harmony export createAuthStoreSlice */
/* harmony import */ var zustand__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6912);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zustand__WEBPACK_IMPORTED_MODULE_0__]);
zustand__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

const useCurrentUser = (0,zustand__WEBPACK_IMPORTED_MODULE_0__.create)((set)=>({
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
    }));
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

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 3232:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "J": () => (/* binding */ withTrpc),
/* harmony export */   "S": () => (/* binding */ trpc)
/* harmony export */ });
/* harmony import */ var _trpc_react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1782);
/* harmony import */ var _trpc_react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _trpc_client_links_httpBatchLink__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5834);
/* harmony import */ var _trpc_client_links_httpBatchLink__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_trpc_client_links_httpBatchLink__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _trpc_client_links_loggerLink__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1671);
/* harmony import */ var _trpc_client_links_loggerLink__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_trpc_client_links_loggerLink__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _trpc_next__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7554);
/* harmony import */ var _shared_utils__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6102);
// src/utils/trpc.ts





const trpc = (0,_trpc_react__WEBPACK_IMPORTED_MODULE_0__.createReactQueryHooks)();
const getBaseUrl = ()=>{
    if (false) {} // browser should use relative url
    if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`; // SSR should use vercel url
    return `http://localhost:${process.env.PORT ?? 3000}`; // dev SSR should use localhost
};
const withTrpc = (component)=>(0,_trpc_next__WEBPACK_IMPORTED_MODULE_3__.withTRPC)({
        config ({ ctx  }) {
            /**
			 * If you want to use SSR, you need to use the server's full URL
			 * @link https://trpc.io/docs/ssr
			 */ const url = `${getBaseUrl()}/api/trpc`;
            return {
                links: [
                    (0,_trpc_client_links_loggerLink__WEBPACK_IMPORTED_MODULE_2__.loggerLink)({
                        enabled: (opts)=> false || opts.direction === "down" && opts.result instanceof Error
                    }),
                    (0,_trpc_client_links_httpBatchLink__WEBPACK_IMPORTED_MODULE_1__.httpBatchLink)({
                        url
                    }), 
                ],
                transformer: _shared_utils__WEBPACK_IMPORTED_MODULE_4__/* .transformer */ .l4,
                /**
				 * @link https://react-query.tanstack.com/reference/QueryClient
				 */ queryClientConfig: {
                    defaultOptions: {
                        queries: {
                            staleTime: 60
                        }
                    }
                },
                headers () {
                    if (ctx?.req) {
                        return {
                            ...ctx.req.headers,
                            "x-ssr": "1"
                        };
                    }
                    return {};
                }
            };
        },
        /**
		 * @link https://trpc.io/docs/ssr
		 */ ssr: false
    })(component);


/***/ }),

/***/ 1529:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (/* binding */ Routes)
/* harmony export */ });
class Routes {
    static Auth = {
        root: "auth.",
        signIn: "signIn",
        signUp: "signUp",
        signOut: "signOut",
        getUser: "getUser",
        refreshAuth: "refreshAuth"
    };
    static User = {
        root: "user.",
        getProfile: "getProfile"
    };
    static Deputy = {
        root: "deputy.",
        getById: "getById",
        getOfAssembly: "getOfAssembly",
        find: "find"
    };
}


/***/ }),

/***/ 6102:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "x4": () => (/* reexport */ Result),
  "l4": () => (/* reexport */ transformer)
});

// UNUSED EXPORTS: ResultState

;// CONCATENATED MODULE: ./src/common/utils/result.ts
var ResultState;
(function(ResultState) {
    ResultState[ResultState["Success"] = 0] = "Success";
    ResultState[ResultState["Failed"] = 1] = "Failed";
})(ResultState || (ResultState = {}));
class Result {
    constructor(state, value, error){
        this.state = state;
        this.value = value;
        this.error = error;
    }
    get isOk() {
        return this.state === ResultState.Success;
    }
    get isFailed() {
        return this.state === ResultState.Failed;
    }
    static Ok(value) {
        return new Result(ResultState.Success, value);
    }
    static Fail(error) {
        return new Result(ResultState.Failed, undefined, error);
    }
    toJSONValue() {
        return {
            state: this.state,
            value: this.value,
            error: this.error
        };
    }
    static fromJSONValue(value) {
        if (value.state === ResultState.Success) {
            return Result.Ok(value.value);
        }
        return Result.Fail(value.error);
    }
    mapSuccess(mapper) {
        if (this.isOk) {
            return Result.Ok(mapper(this.value));
        }
        return this;
    }
    mapError(mapper) {
        if (this.isFailed) {
            return Result.Fail(mapper(this.error));
        }
        return this;
    }
    andThen(mapper) {
        if (this.isOk) {
            return mapper(this.value);
        }
        return this;
    }
    chain(successCallback, errorCallback) {
        if (this.isOk) {
            return successCallback(this.value);
        }
        return errorCallback(this.error);
    }
}

// EXTERNAL MODULE: external "superjson"
var external_superjson_ = __webpack_require__(72);
var external_superjson_default = /*#__PURE__*/__webpack_require__.n(external_superjson_);
;// CONCATENATED MODULE: ./src/common/utils/transformer.ts

const transformer = (external_superjson_default());

;// CONCATENATED MODULE: ./src/common/utils/index.ts





/***/ })

};
;