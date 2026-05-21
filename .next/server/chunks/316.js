"use strict";
exports.id = 316;
exports.ids = [316];
exports.modules = {

/***/ 1981:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Q": () => (/* binding */ assertAuthorized)
/* harmony export */ });
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6368);
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_server__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _jwt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5765);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_jwt__WEBPACK_IMPORTED_MODULE_1__]);
_jwt__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


function assertAuthorized(ctx) {
    const { req: { cookies  }  } = ctx;
    if (!cookies.authToken) {
        throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
            code: "UNAUTHORIZED",
            message: "User is not authorized"
        });
    }
    if (!(0,_jwt__WEBPACK_IMPORTED_MODULE_1__/* .verifyAuthToken */ .q8)(cookies.authToken)) {
        throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
            code: "PRECONDITION_FAILED",
            message: "Session expired"
        });
    }
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 2316:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Gv": () => (/* reexport safe */ _password__WEBPACK_IMPORTED_MODULE_2__.G),
/* harmony export */   "QX": () => (/* reexport safe */ _assign_authorized__WEBPACK_IMPORTED_MODULE_0__.Q),
/* harmony export */   "VC": () => (/* reexport safe */ _jwt__WEBPACK_IMPORTED_MODULE_1__.VC),
/* harmony export */   "XG": () => (/* reexport safe */ _jwt__WEBPACK_IMPORTED_MODULE_1__.XG),
/* harmony export */   "ab": () => (/* reexport safe */ _jwt__WEBPACK_IMPORTED_MODULE_1__.ab),
/* harmony export */   "hH": () => (/* reexport safe */ _password__WEBPACK_IMPORTED_MODULE_2__.h),
/* harmony export */   "si": () => (/* reexport safe */ _jwt__WEBPACK_IMPORTED_MODULE_1__.si)
/* harmony export */ });
/* harmony import */ var _assign_authorized__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1981);
/* harmony import */ var _jwt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5765);
/* harmony import */ var _password__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1154);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_assign_authorized__WEBPACK_IMPORTED_MODULE_0__, _jwt__WEBPACK_IMPORTED_MODULE_1__, _password__WEBPACK_IMPORTED_MODULE_2__]);
([_assign_authorized__WEBPACK_IMPORTED_MODULE_0__, _jwt__WEBPACK_IMPORTED_MODULE_1__, _password__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);




__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5765:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "VC": () => (/* binding */ signAuthToken),
/* harmony export */   "XG": () => (/* binding */ unpackAuthToken),
/* harmony export */   "ab": () => (/* binding */ signRefreshToken),
/* harmony export */   "q8": () => (/* binding */ verifyAuthToken),
/* harmony export */   "si": () => (/* binding */ verifyRefreshToken)
/* harmony export */ });
/* unused harmony export unpackRefreshToken */
/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9344);
/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5056);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__]);
_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


const AUTH_SECRET = _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.SESSION_TOKEN_PRIVATE_KEY */ .O.SESSION_TOKEN_PRIVATE_KEY;
const REFRESH_SECRET = _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.REFRESH_TOKEN_PRIVATE_KEY */ .O.REFRESH_TOKEN_PRIVATE_KEY;
const AUTH_LIFETIME = _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.SESSION_TOKEN_LIFETIME */ .O.SESSION_TOKEN_LIFETIME;
const REFRESH_LIFETIME = _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.REFRESH_TOKEN_LIFETIME */ .O.REFRESH_TOKEN_LIFETIME;
// AUTH
function verifyAuthToken(token) {
    try {
        jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.verify(token, AUTH_SECRET);
        return true;
    } catch  {
        return false;
    }
}
function unpackAuthToken(token) {
    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.decode(token);
}
// REFRESH
function verifyRefreshToken(token) {
    try {
        jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.verify(token, REFRESH_SECRET);
        return true;
    } catch  {
        return false;
    }
}
function unpackRefreshToken(token) {
    return jwt.decode(token);
}
// SIGN
function signRefreshToken(data) {
    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.sign(data, REFRESH_SECRET, {
        expiresIn: REFRESH_LIFETIME
    });
}
function signAuthToken(data) {
    return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.sign(data, AUTH_SECRET, {
        expiresIn: AUTH_LIFETIME
    });
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 1154:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "G": () => (/* binding */ verifyPassword),
/* harmony export */   "h": () => (/* binding */ encodePassword)
/* harmony export */ });
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7096);
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(bcrypt__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5056);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__]);
_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


function verifyPassword({ password , encodedPassword  }) {
    return bcrypt__WEBPACK_IMPORTED_MODULE_0__.compare(password, encodedPassword);
}
async function encodePassword(password) {
    const salt = await bcrypt__WEBPACK_IMPORTED_MODULE_0__.genSalt(_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.SALT_ROUNDS */ .O.SALT_ROUNDS);
    return await bcrypt__WEBPACK_IMPORTED_MODULE_0__.hash(password, salt);
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 3411:
/***/ ((__webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ env),
/* harmony export */   "o": () => (/* binding */ formatErrors)
/* harmony export */ });
/* harmony import */ var _schema_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7397);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_schema_mjs__WEBPACK_IMPORTED_MODULE_0__]);
_schema_mjs__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];
// @ts-check

const _clientEnv = _schema_mjs__WEBPACK_IMPORTED_MODULE_0__/* .clientSchema.safeParse */ .Xq.safeParse(_schema_mjs__WEBPACK_IMPORTED_MODULE_0__/* .clientEnv */ .xZ);
const formatErrors = (/** @type {import('zod').ZodFormattedError<Map<string,string>,string>} */ errors)=>Object.entries(errors).map(([name, value])=>{
        if (value && "_errors" in value) return `${name}: ${value._errors.join(", ")}\n`;
    }).filter(Boolean);
if (_clientEnv.success === false) {
    console.error("❌ Invalid environment variables:\n", ...formatErrors(_clientEnv.error.format()));
    throw new Error("Invalid environment variables");
}
/**
 * Validate that client-side environment variables are exposed to the client.
 */ for (let key of Object.keys(_clientEnv.data)){
    if (!key.startsWith("NEXT_PUBLIC_")) {
        console.warn("❌ Invalid public environment variable name:", key);
        throw new Error("Invalid public environment variable name");
    }
}
const env = _clientEnv.data;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 7397:
/***/ ((__webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Rz": () => (/* binding */ serverSchema),
/* harmony export */   "Xq": () => (/* binding */ clientSchema),
/* harmony export */   "xZ": () => (/* binding */ clientEnv)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zod__WEBPACK_IMPORTED_MODULE_0__]);
zod__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];
// @ts-check

/**
 * Specify your server-side environment variables schema here.
 * This way you can ensure the app isn't built with invalid env vars.
 */ const serverSchema = zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
    DATABASE_URL: zod__WEBPACK_IMPORTED_MODULE_0__.z.string().url(),
    NODE_ENV: zod__WEBPACK_IMPORTED_MODULE_0__.z["enum"]([
        "development",
        "test",
        "production"
    ]),
    SALT_ROUNDS: zod__WEBPACK_IMPORTED_MODULE_0__.z.string().regex(/^\d+$/).transform(Number),
    SESSION_TOKEN_PRIVATE_KEY: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
    SESSION_TOKEN_LIFETIME: zod__WEBPACK_IMPORTED_MODULE_0__.z.string().regex(/^\d+$/).transform(Number),
    REFRESH_TOKEN_PRIVATE_KEY: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
    REFRESH_TOKEN_LIFETIME: zod__WEBPACK_IMPORTED_MODULE_0__.z.string().regex(/^\d+$/).transform(Number)
});
/**
 * Specify your client-side environment variables schema here.
 * This way you can ensure the app isn't built with invalid env vars.
 * To expose them to the client, prefix them with `NEXT_PUBLIC_`.
 */ const clientSchema = zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
});
/**
 * You can't destruct `process.env` as a regular object, so you have to do
 * it manually here. This is because Next.js evaluates this at build time,
 * and only used environment variables are included in the build.
 * @type {{ [k in keyof z.infer<typeof clientSchema>]: z.infer<typeof clientSchema>[k] | undefined }}
 */ const clientEnv = {
};

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5056:
/***/ ((__webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ env)
/* harmony export */ });
/* harmony import */ var _schema_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7397);
/* harmony import */ var _client_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3411);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_schema_mjs__WEBPACK_IMPORTED_MODULE_0__, _client_mjs__WEBPACK_IMPORTED_MODULE_1__]);
([_schema_mjs__WEBPACK_IMPORTED_MODULE_0__, _client_mjs__WEBPACK_IMPORTED_MODULE_1__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
// @ts-check
/**
 * This file is included in `/next.config.mjs` which ensures the app isn't built with invalid env vars.
 * It has to be a `.mjs`-file to be imported there.
 */ 

const _serverEnv = _schema_mjs__WEBPACK_IMPORTED_MODULE_0__/* .serverSchema.safeParse */ .Rz.safeParse(process.env);
if (_serverEnv.success === false) {
    console.error("❌ Invalid environment variables:\n", ...(0,_client_mjs__WEBPACK_IMPORTED_MODULE_1__/* .formatErrors */ .o)(_serverEnv.error.format()));
    throw new Error("Invalid environment variables");
}
/**
 * Validate that server-side environment variables are not exposed to the client.
 */ for (let key of Object.keys(_serverEnv.data)){
    if (key.startsWith("NEXT_PUBLIC_")) {
        console.warn("❌ You are exposing a server-side env-variable:", key);
        throw new Error("You are exposing a server-side env-variable");
    }
}
const env = {
    ..._serverEnv.data,
    ..._client_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env */ .O
};

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;