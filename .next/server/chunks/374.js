"use strict";
exports.id = 374;
exports.ids = [374];
exports.modules = {

/***/ 6981:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "T": () => (/* reexport */ RateLine),
  "o": () => (/* reexport */ publicLib)
});

;// CONCATENATED MODULE: ./src/client/entities/rating/lib.ts
const DEFAULT_RATINGS = {
    1: 0,
    2: 0,
    3: 0,
    4: 0,
    5: 0
};
function getRatingProgress(ratingDetails) {
    const maxValue = Math.max(...Object.values(ratingDetails || {}));
    const progressEntries = Object.entries({
        ...DEFAULT_RATINGS,
        ...ratingDetails
    }).map(([key, value])=>[
            key,
            value / maxValue
        ]);
    return progressEntries;
}
const publicLib = {
    getRatingProgress,
    DEFAULT_RATINGS
};

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
;// CONCATENATED MODULE: ./src/client/entities/rating/ui/rate-line.tsx

function RateLine(props) {
    const { value , progress  } = props;
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: "w-full flex items-center",
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                className: "text-xs mr-2 w-2 text-center",
                children: value
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("div", {
                className: "grow bg-ghost rounded-md h-2",
                children: /*#__PURE__*/ jsx_runtime_.jsx("div", {
                    className: `rounded-md bg-primary h-full`,
                    style: {
                        width: `${progress}%`
                    }
                })
            })
        ]
    });
}

;// CONCATENATED MODULE: ./src/client/entities/rating/ui/index.ts


;// CONCATENATED MODULE: ./src/client/entities/rating/index.ts





/***/ }),

/***/ 8335:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "$": () => (/* reexport */ SignInButton)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./src/client/shared/ui-kit/button/index.tsx
var ui_kit_button = __webpack_require__(7236);
// EXTERNAL MODULE: external "next/router"
var router_ = __webpack_require__(1853);
;// CONCATENATED MODULE: ./src/client/features/sign-in-button/ui.tsx



function SignInButton() {
    const router = (0,router_.useRouter)();
    return /*#__PURE__*/ jsx_runtime_.jsx(ui_kit_button/* Button */.z, {
        className: "w-full",
        onClick: ()=>{
            router.push("/auth/sign-in");
        },
        children: "Войдите, чтобы голосовать"
    });
}

;// CONCATENATED MODULE: ./src/client/features/sign-in-button/index.ts



/***/ }),

/***/ 3211:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PL": () => (/* binding */ TARGET_MUTATION_MAP),
/* harmony export */   "U": () => (/* binding */ TARGET_USER_RATING_QUERY_MAP),
/* harmony export */   "e7": () => (/* binding */ VOTE_VALUES)
/* harmony export */ });
/* harmony import */ var _client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1328);
/* harmony import */ var _client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2611);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(8948);



const VOTE_VALUES = [
    1,
    2,
    3,
    4,
    5
];
const TARGET_MUTATION_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Deputy */ .V.Deputy, (target_id)=>_client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__/* .deputyApi.useRate */ .Di.useRate({
        deputy_id: target_id
    })).set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Assembly */ .V.Assembly, (target_id)=>_client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__/* .assemblyApi.useRate */ .Q4.useRate({
        assembly_id: target_id
    }));
const TARGET_USER_RATING_QUERY_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Deputy */ .V.Deputy, (target_id)=>_client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__/* .deputyApi.useGetCurrentUserRate */ .Di.useGetCurrentUserRate({
        deputy_id: target_id
    })).set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Assembly */ .V.Assembly, (target_id)=>_client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__/* .assemblyApi.useGetCurrentUserRate */ .Q4.useGetCurrentUserRate({
        assembly_id: target_id
    }));


/***/ }),

/***/ 8948:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "V": () => (/* binding */ Target)
/* harmony export */ });
var Target;
(function(Target) {
    Target[Target["Deputy"] = 0] = "Deputy";
    Target[Target["Assembly"] = 1] = "Assembly";
})(Target || (Target = {}));


/***/ }),

/***/ 9280:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "k": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.k)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3184);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 3184:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "k": () => (/* binding */ VoteSelect)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6190);
/* harmony import */ var _ui_kit_icons_star__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(552);
/* harmony import */ var _ui_kit_loader__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6547);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _sign_in_button__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(8335);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(3211);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(8948);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__]);
_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];








function VoteSelect(props) {
    const { target , targetId  } = props;
    const user = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__/* .useCurrentUser */ .xJ)((state)=>state.user);
    const { rate , state: { isLoading  } ,  } = _constants__WEBPACK_IMPORTED_MODULE_6__/* .TARGET_MUTATION_MAP.get */ .PL.get(target)(targetId);
    const { currentUserRate  } = _constants__WEBPACK_IMPORTED_MODULE_6__/* .TARGET_USER_RATING_QUERY_MAP.get */ .U.get(target)(targetId);
    const [hoveredValue, setHoveredValue] = react__WEBPACK_IMPORTED_MODULE_4___default().useState(0);
    if (!user) {
        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_sign_in_button__WEBPACK_IMPORTED_MODULE_5__/* .SignInButton */ .$, {});
    }
    if (isLoading) {
        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
            className: "flex",
            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_loader__WEBPACK_IMPORTED_MODULE_3__/* .Loader */ .a, {
                className: " !w-6 !h-6 border-2"
            })
        });
    }
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.Fragment, {
        children: _constants__WEBPACK_IMPORTED_MODULE_6__/* .VOTE_VALUES.map */ .e7.map((value)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
                className: [
                    value > (hoveredValue || currentUserRate || 0) ? "fill-ghost" : "fill-primary",
                    "p-1 w-7 h-7", 
                ].join(" "),
                onMouseEnter: ()=>setHoveredValue(value),
                onMouseLeave: ()=>setHoveredValue(0),
                onClick: ()=>rate(value),
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_icons_star__WEBPACK_IMPORTED_MODULE_2__/* .StarIcon */ .r, {})
            }, value))
    });
}
VoteSelect.Target = _enums__WEBPACK_IMPORTED_MODULE_7__/* .Target */ .V;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5740:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "hu": () => (/* binding */ TARGET_RATING_QUERY_MAP),
/* harmony export */   "l8": () => (/* binding */ TARGET_RATING_DETAILS_QUERY_MAP),
/* harmony export */   "s6": () => (/* binding */ TARGET_VOTE_TARGET_MAP)
/* harmony export */ });
/* harmony import */ var _client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1328);
/* harmony import */ var _client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2611);
/* harmony import */ var _client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9280);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(9819);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__]);
_client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];




const TARGET_RATING_QUERY_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Assembly */ .V.Assembly, (targetId)=>_client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__/* .assemblyApi.useGetRating */ .Q4.useGetRating({
        assembly_id: targetId
    })).set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Deputy */ .V.Deputy, (targetId)=>_client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__/* .deputyApi.useGetRating */ .Di.useGetRating({
        deputy_id: targetId
    }));
const TARGET_RATING_DETAILS_QUERY_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Assembly */ .V.Assembly, (targetId)=>_client_entities_assembly__WEBPACK_IMPORTED_MODULE_0__/* .assemblyApi.useGetDetailedRating */ .Q4.useGetDetailedRating({
        assembly_id: targetId
    })).set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Deputy */ .V.Deputy, (targetId)=>_client_entities_deputy__WEBPACK_IMPORTED_MODULE_1__/* .deputyApi.useGetDetailedRating */ .Di.useGetDetailedRating({
        deputy_id: targetId
    }));
const TARGET_VOTE_TARGET_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Assembly */ .V.Assembly, _client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__/* .VoteSelect.Target.Assembly */ .k.Target.Assembly).set(_enums__WEBPACK_IMPORTED_MODULE_3__/* .Target.Deputy */ .V.Deputy, _client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__/* .VoteSelect.Target.Deputy */ .k.Target.Deputy);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 9819:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "V": () => (/* binding */ Target)
/* harmony export */ });
var Target;
(function(Target) {
    Target[Target["Assembly"] = 0] = "Assembly";
    Target[Target["Deputy"] = 1] = "Deputy";
})(Target || (Target = {}));


/***/ }),

/***/ 6883:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "i": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.i)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5465);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5465:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "i": () => (/* binding */ Rating)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_rating__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6981);
/* harmony import */ var _client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9280);
/* harmony import */ var _ui_kit_icons_star__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(552);
/* harmony import */ var _ui_kit_title__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5490);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5740);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(9819);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__, _constants__WEBPACK_IMPORTED_MODULE_6__]);
([_client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__, _constants__WEBPACK_IMPORTED_MODULE_6__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);








function Rating(props) {
    const { target , targetId  } = props;
    const { rating  } = _constants__WEBPACK_IMPORTED_MODULE_6__/* .TARGET_RATING_QUERY_MAP.get */ .hu.get(target)(targetId);
    const { ratingDetails  } = _constants__WEBPACK_IMPORTED_MODULE_6__/* .TARGET_RATING_DETAILS_QUERY_MAP.get */ .l8.get(target)(targetId);
    const percentageRating = react__WEBPACK_IMPORTED_MODULE_5___default().useMemo(()=>_client_entities_rating__WEBPACK_IMPORTED_MODULE_1__/* .ratingLib.getRatingProgress */ .o.getRatingProgress(ratingDetails || _client_entities_rating__WEBPACK_IMPORTED_MODULE_1__/* .ratingLib.DEFAULT_RATINGS */ .o.DEFAULT_RATINGS), [
        ratingDetails
    ]);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
        className: "w-full grow",
        children: [
            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                className: "w-full flex justify-between mb-4",
                children: [
                    /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_4__/* .Title */ .D, {
                        level: "3",
                        children: "Рейтинг"
                    }),
                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                        className: "fill-primary text-primary flex items-center gap-x-2",
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_icons_star__WEBPACK_IMPORTED_MODULE_3__/* .StarIcon */ .r, {}),
                            rating || "-"
                        ]
                    })
                ]
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("article", {
                className: "mb-8",
                children: percentageRating.map(([rating, progress])=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_rating__WEBPACK_IMPORTED_MODULE_1__/* .RateLine */ .T, {
                        progress: Math.round(progress * 100),
                        value: rating
                    }, rating))
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_features_vote_select__WEBPACK_IMPORTED_MODULE_2__/* .VoteSelect */ .k, {
                target: _constants__WEBPACK_IMPORTED_MODULE_6__/* .TARGET_VOTE_TARGET_MAP.get */ .s6.get(target),
                targetId: targetId
            })
        ]
    });
}
Rating.Target = _enums__WEBPACK_IMPORTED_MODULE_7__/* .Target */ .V;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 848:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "m": () => (/* reexport */ Sex),
  "V": () => (/* reexport */ user_kind/* UserKind */.V)
});

// EXTERNAL MODULE: ./src/common/enums/user-kind.ts
var user_kind = __webpack_require__(3842);
;// CONCATENATED MODULE: ./src/common/enums/sex.ts
var Sex;
(function(Sex) {
    Sex[Sex["Male"] = 0] = "Male";
    Sex[Sex["Female"] = 1] = "Female";
})(Sex || (Sex = {}));

;// CONCATENATED MODULE: ./src/common/enums/index.ts




/***/ }),

/***/ 3842:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "V": () => (/* binding */ UserKind)
/* harmony export */ });
var UserKind;
(function(UserKind) {
    UserKind[UserKind["User"] = 0] = "User";
    UserKind[UserKind["Deputy"] = 1] = "Deputy";
})(UserKind || (UserKind = {}));


/***/ }),

/***/ 6544:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "_": () => (/* binding */ prisma)
/* harmony export */ });
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3524);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(5056);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__]);
_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];
// src/server/db/client.ts


const prisma = global.prisma || new _prisma_client__WEBPACK_IMPORTED_MODULE_0__.PrismaClient({
    log: _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.NODE_ENV */ .O.NODE_ENV === "development" ? [
        "query",
        "error",
        "warn"
    ] : [
        "error"
    ]
});
if (_env_server_mjs__WEBPACK_IMPORTED_MODULE_1__/* .env.NODE_ENV */ .O.NODE_ENV !== "production") {
    global.prisma = prisma;
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5667:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "k": () => (/* binding */ AssemblyCommentsMapper)
/* harmony export */ });
class AssemblyCommentsMapper {
    static mapToDTO(params) {
        const { comment , assembly_id , author_name  } = params;
        return {
            ...comment,
            replies: [],
            author_name,
            assembly_id
        };
    }
}


/***/ }),

/***/ 1388:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ assemblyRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(130);
/* harmony import */ var _common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1585);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2316);
/* harmony import */ var _mappers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5667);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_1__, _common_utils__WEBPACK_IMPORTED_MODULE_2__]);
([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_1__, _common_utils__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);





const assemblyRouter = (0,_router_context__WEBPACK_IMPORTED_MODULE_1__/* .createRouter */ .p7)().query("getById", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
        returnDeputies: zod__WEBPACK_IMPORTED_MODULE_0__.z.boolean().nullish()
    }),
    resolve ({ input , ctx  }) {
        return ctx.prisma.assembly.findFirst({
            where: {
                id: input.id
            },
            include: {
                deputies: true,
                user_ratings: true
            }
        }).then((assembly)=>{
            if (!assembly) {
                return undefined;
            }
            const fractions_amount = Array.from(new Set(assembly.deputies.map((deputy)=>deputy.assembly_id))).length;
            const rating = assembly.user_ratings.map((rating)=>rating.value).reduce((acc, user_rating)=>acc + user_rating, 0) / assembly.user_ratings.length;
            return _common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_3__/* .AssembliesMapper.mapToDto */ .e.mapToDto(assembly, assembly.deputies.length, fractions_amount, rating);
        });
    }
}).query("getMyVote", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { assembly_id  } , ctx  }) {
        try {
            (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .assertAuthorized */ .QX)(ctx);
            const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
            const result = await ctx.prisma.userAssemblyRating.findFirst({
                where: {
                    user_id: uid,
                    assembly_id
                }
            });
            return result?.value;
        } catch  {
            return 0;
        }
    }
}).query("getRating", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    resolve ({ input: { assembly_id  } , ctx  }) {
        return ctx.prisma.userAssemblyRating.aggregate({
            where: {
                assembly_id
            },
            _avg: {
                value: true
            }
        }).then((res)=>res && res._avg.value?.toFixed(1));
    }
}).query("getRatingDetails", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { assembly_id  } , ctx  }) {
        const userRatings = await ctx.prisma.userAssemblyRating.groupBy({
            where: {
                assembly_id
            },
            by: [
                "value"
            ],
            _count: {
                value: true
            }
        });
        const ratings = userRatings?.reduce((acc, result)=>{
            acc[result.value] = result._count.value;
            return acc;
        }, {});
        return ratings;
    }
}).mutation("vote", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        value: zod__WEBPACK_IMPORTED_MODULE_0__.z.number(),
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { assembly_id , value  } , ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .assertAuthorized */ .QX)(ctx);
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
        const existingRating = await ctx.prisma.userAssemblyRating.findFirst({
            where: {
                user_id: uid,
                assembly_id
            }
        });
        if (existingRating) {
            await ctx.prisma.userAssemblyRating.update({
                where: {
                    user_id_assembly_id: {
                        user_id: uid,
                        assembly_id
                    }
                },
                data: {
                    value
                }
            });
            return {};
        }
        await ctx.prisma.userAssemblyRating.create({
            data: {
                user_id: uid,
                assembly_id,
                value
            }
        });
        return {};
    }
}).mutation("leaveComment", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        message: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { message , assembly_id  } , ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .assertAuthorized */ .QX)(ctx);
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
        await ctx.prisma.comment.create({
            data: {
                author_id: uid,
                assembly_id,
                message
            }
        });
        return {};
    }
}).query("getFractions", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    resolve ({ ctx , input  }) {
        return ctx.prisma.deputy.findMany({
            where: {
                assembly_id: input.assembly_id
            },
            select: {
                fraction: {
                    select: {
                        name: true,
                        id: true
                    }
                }
            },
            distinct: "fraction_id"
        }).then((fractionsList)=>fractionsList?.map(({ fraction  })=>fraction).filter((fraction)=>!!fraction));
    }
}).query("getDistribution", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ ctx , input  }) {
        const deputies = await ctx.prisma.deputy.findMany({
            where: {
                assembly_id: input.assembly_id
            },
            select: {
                fraction: {
                    select: {
                        id: true
                    }
                }
            }
        });
        return deputies.reduce((acc, deputy)=>{
            if (!deputy.fraction?.id || !(deputy.fraction.id in acc)) {
                acc[deputy.fraction.id] = 0;
            }
            acc[deputy.fraction.id] += 1;
            return acc;
        }, {});
    }
}).query("getComments", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assembly_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { assembly_id  } , ctx  }) {
        const rawComments = await ctx.prisma.comment.findMany({
            orderBy: [
                {
                    created_at: "desc"
                }, 
            ],
            where: {
                assembly_id
            },
            include: {
                author: {
                    select: {
                        login: true,
                        email: true
                    }
                },
                replies: true
            }
        });
        return rawComments.map((comment)=>_mappers__WEBPACK_IMPORTED_MODULE_4__/* .AssemblyCommentsMapper.mapToDTO */ .k.mapToDTO({
                comment,
                assembly_id,
                replies: comment.replies,
                author_name: comment.author.login || comment.author.email
            }));
    }
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 4350:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "p": () => (/* binding */ bootstrapAuthModule)
/* harmony export */ });
/* harmony import */ var _common_services_env_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8729);
/* harmony import */ var _repositories__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1410);
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7760);
/* harmony import */ var _services_hasher_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2871);
/* harmony import */ var _services_session_tokens_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8206);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_common_services_env_config_service__WEBPACK_IMPORTED_MODULE_0__]);
_common_services_env_config_service__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];





function bootstrapAuthModule(prismaClient) {
    const configService = new _common_services_env_config_service__WEBPACK_IMPORTED_MODULE_0__/* .EnvConfigService */ .P();
    const tokensRepository = new _repositories__WEBPACK_IMPORTED_MODULE_1__/* .TokensRepository */ .C(prismaClient, console);
    const usersRepository = new _repositories__WEBPACK_IMPORTED_MODULE_1__/* .UsersRepository */ .m(prismaClient, console);
    const hasherService = new _services_hasher_service__WEBPACK_IMPORTED_MODULE_3__/* .HasherService */ .Z(configService);
    const sessionTokensService = new _services_session_tokens_service__WEBPACK_IMPORTED_MODULE_4__/* .SessionTokensService */ .c(configService, tokensRepository);
    const authService = new _services_auth__WEBPACK_IMPORTED_MODULE_2__/* .AuthService */ .e(tokensRepository, usersRepository, hasherService, sessionTokensService);
    return {
        authService
    };
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 1410:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "C": () => (/* reexport */ TokensRepository),
  "m": () => (/* reexport */ UsersRepository)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 2 modules
var utils = __webpack_require__(6102);
;// CONCATENATED MODULE: ./src/server/modules/auth/repositories/tokens.repository.ts

class TokensRepository {
    constructor(prismaClient, logger){
        this.prismaClient = prismaClient;
        this.logger = logger;
    }
    get serviceName() {
        return this.constructor.name;
    }
    async setRefreshToken(uid, token) {
        try {
            await this.prismaClient.refreshToken.create({
                data: {
                    user_id: uid,
                    token: token
                }
            });
            return utils/* Result.Ok */.x4.Ok();
        } catch  {
            this.logger.error(`${this.serviceName}: Could not set refresh token for user: ${uid}`);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async removeRefreshToken(uid, token) {
        try {
            await this.prismaClient.refreshToken.delete({
                where: {
                    user_id_token: {
                        user_id: uid,
                        token: token
                    }
                }
            });
            return utils/* Result.Ok */.x4.Ok();
        } catch  {
            this.logger.error(`${this.serviceName}: Could not delete refresh token ${token} of user ${uid}`);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async getRefreshToken(uid) {
        try {
            const token = await this.prismaClient.refreshToken.findFirst({
                where: {
                    user_id: uid
                }
            });
            if (!token) {
                return utils/* Result.Fail */.x4.Fail();
            }
            return utils/* Result.Ok */.x4.Ok(token.token);
        } catch (error) {
            this.logger.error(`${this.serviceName}: Could not get refresh token for user: ${uid}`, error);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
}

// EXTERNAL MODULE: external "@trpc/server"
var server_ = __webpack_require__(6368);
// EXTERNAL MODULE: ./src/server/modules/common/mappers/index.ts + 2 modules
var mappers = __webpack_require__(2362);
;// CONCATENATED MODULE: ./src/server/modules/auth/repositories/users.repository.ts



class UsersRepository {
    constructor(prismaClient, logger){
        this.prismaClient = prismaClient;
        this.logger = logger;
    }
    get serviceName() {
        return this.constructor.name;
    }
    async getUserPassword(params) {
        const where = "login" in params ? {
            login: params.login
        } : {
            email: params.email
        };
        try {
            const user = await this.prismaClient.user.findFirst({
                where
            });
            if (!user?.password || !user.password) {
                throw new server_.TRPCError({
                    code: "INTERNAL_SERVER_ERROR",
                    message: "no password"
                });
            }
            return utils/* Result.Ok */.x4.Ok(user.password);
        } catch  {
            const userIdentifier = "login" in params ? params.login : params.email;
            this.logger.error(`${this.serviceName}: Could not get password of user: ${userIdentifier}`);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async getUserById(params) {
        const where = {
            id: params.id
        };
        try {
            const user = await this.prismaClient.user.findFirst({
                where
            });
            if (!user) {
                return utils/* Result.Fail */.x4.Fail();
            }
            return utils/* Result.Ok */.x4.Ok(user);
        } catch  {
            this.logger.error(`${this.serviceName}: Could not get user: ${params.id}`);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async getUserByLogin(params) {
        const where = "login" in params ? {
            login: params.login
        } : {
            email: params.email
        };
        try {
            const user = await this.prismaClient.user.findFirst({
                where
            });
            if (!user) {
                return utils/* Result.Fail */.x4.Fail();
            }
            return utils/* Result.Ok */.x4.Ok(user);
        } catch  {
            const userIdentifier = "login" in params ? params.login : params.email;
            this.logger.error(`${this.serviceName}: Could not get user: ${userIdentifier}`);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async createUser(params) {
        try {
            const user = await this.prismaClient.user.create({
                data: {
                    email: params.email,
                    password: params.password,
                    kind: mappers/* UserKindMapper.mapToDbEntity */.vp.mapToDbEntity(params.kind)
                }
            });
            return utils/* Result.Ok */.x4.Ok(user);
        } catch (error) {
            this.logger.error(`${this.serviceName}: Could not create user with email ${params.email}`, error);
            return utils/* Result.Fail */.x4.Fail();
        }
    }
    async isEmailTaken(params) {
        try {
            const user = await this.prismaClient.user.findFirst({
                where: {
                    email: params.email
                }
            });
            return utils/* Result.Ok */.x4.Ok(!!user);
        } catch (error) {
            this.logger.error(`${this.serviceName}: Email is taken ${params.email}`, error);
            return utils/* Result.Fail */.x4.Fail(error);
        }
    }
}

;// CONCATENATED MODULE: ./src/server/modules/auth/repositories/index.ts




/***/ }),

/***/ 2416:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "m": () => (/* binding */ authRouter)
/* harmony export */ });
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6368);
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_server__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var cookies_next__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8982);
/* harmony import */ var cookies_next__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(cookies_next__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9926);
/* harmony import */ var _common_enums__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(848);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1529);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(130);
/* harmony import */ var _common_mappers__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(2362);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(2316);
/* harmony import */ var _users_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(8378);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zod__WEBPACK_IMPORTED_MODULE_2__, _router_context__WEBPACK_IMPORTED_MODULE_5__, _common_utils__WEBPACK_IMPORTED_MODULE_7__]);
([zod__WEBPACK_IMPORTED_MODULE_2__, _router_context__WEBPACK_IMPORTED_MODULE_5__, _common_utils__WEBPACK_IMPORTED_MODULE_7__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









const authRouter = (0,_router_context__WEBPACK_IMPORTED_MODULE_5__/* .createRouter */ .p7)().query(_common_routes__WEBPACK_IMPORTED_MODULE_4__/* .Routes.Auth.getUser */ .Z.Auth.getUser, {
    async resolve ({ ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .assertAuthorized */ .QX)(ctx);
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
        return ctx.prisma.user.findFirst({
            where: {
                id: uid
            }
        }).then((user)=>{
            if (!user) {
                return undefined;
            }
            return _users_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_8__/* .UserMapper.mapToDto */ .E.mapToDto(user);
        });
    }
}).mutation(_common_routes__WEBPACK_IMPORTED_MODULE_4__/* .Routes.Auth.signIn */ .Z.Auth.signIn, {
    input: zod__WEBPACK_IMPORTED_MODULE_2__.z.object({
        email: zod__WEBPACK_IMPORTED_MODULE_2__.z.string(),
        password: zod__WEBPACK_IMPORTED_MODULE_2__.z.string()
    }).or(zod__WEBPACK_IMPORTED_MODULE_2__.z.object({
        login: zod__WEBPACK_IMPORTED_MODULE_2__.z.string(),
        password: zod__WEBPACK_IMPORTED_MODULE_2__.z.string()
    })),
    async resolve ({ input , ctx  }) {
        const { req , res  } = ctx;
        if (req.cookies.authToken) {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "FORBIDDEN",
                message: "Already authorized"
            });
        }
        const where = "login" in input ? {
            login: input.login
        } : {
            email: input.email
        };
        const rawUser = await ctx.prisma.user.findFirst({
            where
        });
        if (!rawUser?.password || !(0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .verifyPassword */ .Gv)({
            encodedPassword: rawUser.password,
            password: input.password
        })) {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "BAD_REQUEST",
                message: "Incorrect login or password"
            });
        }
        const user = _users_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_8__/* .UserMapper.mapToDto */ .E.mapToDto(rawUser);
        const refreshToken = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signRefreshToken */ .ab)({
            uid: user.id
        });
        const authToken = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signAuthToken */ .VC)({
            uid: user.id,
            userKind: user.kind
        });
        try {
            await ctx.prisma.refreshToken.create({
                data: {
                    user_id: user.id,
                    token: refreshToken
                }
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", authToken, {
                req,
                res
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", refreshToken, {
                req,
                res
            });
            return user;
        } catch  {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Try again later"
            });
        }
    }
}).mutation(_common_routes__WEBPACK_IMPORTED_MODULE_4__/* .Routes.Auth.refreshAuth */ .Z.Auth.refreshAuth, {
    async resolve ({ ctx  }) {
        const { req , res  } = ctx;
        if (!req.cookies.authToken || !req.cookies.refreshToken || !(0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .verifyRefreshToken */ .si)(req.cookies.refreshToken)) {
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", "", {
                req,
                res,
                httpOnly: true
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", "", {
                req,
                res,
                httpOnly: true
            });
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "FORBIDDEN",
                message: "Session expired"
            });
        }
        const authBody = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .unpackAuthToken */ .XG)(req.cookies.authToken);
        const existingRefreshToken = await ctx.prisma.refreshToken.findFirst({
            where: {
                user_id: authBody.uid,
                token: req.cookies.refreshToken
            }
        });
        if (!existingRefreshToken) {
            console.log("No such refresh token");
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", "", {
                req,
                res,
                httpOnly: true
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", "", {
                req,
                res,
                httpOnly: true
            });
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "FORBIDDEN",
                message: "Session expired"
            });
        }
        const authToken = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signAuthToken */ .VC)({
            uid: authBody.uid,
            userKind: authBody.userKind
        });
        const refreshToken = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signRefreshToken */ .ab)({
            uid: authBody.uid
        });
        await ctx.prisma.refreshToken.delete({
            where: {
                user_id_token: {
                    user_id: existingRefreshToken.user_id,
                    token: existingRefreshToken.token
                }
            }
        });
        await ctx.prisma.refreshToken.create({
            data: {
                user_id: authBody.uid,
                token: refreshToken
            }
        });
        (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", authToken, {
            req,
            res,
            httpOnly: true
        });
        (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", refreshToken, {
            req,
            res,
            httpOnly: true
        });
        const user = await ctx.prisma.user.findFirst({
            where: {
                id: authBody.uid
            }
        });
        return _users_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_8__/* .UserMapper.mapToDto */ .E.mapToDto(user);
    }
}).mutation(_common_routes__WEBPACK_IMPORTED_MODULE_4__/* .Routes.Auth.signUp */ .Z.Auth.signUp, {
    input: zod__WEBPACK_IMPORTED_MODULE_2__.z.object({
        email: zod__WEBPACK_IMPORTED_MODULE_2__.z.string().email(),
        password: zod__WEBPACK_IMPORTED_MODULE_2__.z.string(),
        kind: zod__WEBPACK_IMPORTED_MODULE_2__.z.nativeEnum(_common_enums__WEBPACK_IMPORTED_MODULE_3__/* .UserKind */ .V)
    }),
    async resolve ({ input , ctx  }) {
        const { req , res  } = ctx;
        if (req.cookies.authToken) {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "FORBIDDEN",
                message: "Already authorized"
            });
        }
        const existingUser = await ctx.prisma.user.findFirst({
            where: {
                email: input.email
            }
        });
        if (existingUser) {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "CONFLICT",
                message: "Already exists"
            });
        }
        const user = await ctx.prisma.user.create({
            data: {
                email: input.email,
                kind: _common_mappers__WEBPACK_IMPORTED_MODULE_6__/* .UserKindMapper.mapToDbEntity */ .vp.mapToDbEntity(input.kind),
                password: await (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .encodePassword */ .hH)(input.password)
            }
        });
        const refreshToken = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signRefreshToken */ .ab)({
            uid: user.id
        });
        try {
            await ctx.prisma.refreshToken.create({
                data: {
                    token: refreshToken,
                    user_id: user.id
                }
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .signAuthToken */ .VC)({
                uid: user.id,
                userKind: _common_mappers__WEBPACK_IMPORTED_MODULE_6__/* .UserKindMapper.mapToAppEntity */ .vp.mapToAppEntity(user.kind)
            }), {
                req,
                res,
                httpOnly: true
            });
            (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", refreshToken, {
                req,
                res,
                httpOnly: true
            });
            return user;
        } catch  {
            throw new _trpc_server__WEBPACK_IMPORTED_MODULE_0__.TRPCError({
                code: "INTERNAL_SERVER_ERROR",
                message: "Could not register user"
            });
        }
    }
}).mutation(_common_routes__WEBPACK_IMPORTED_MODULE_4__/* .Routes.Auth.signOut */ .Z.Auth.signOut, {
    async resolve ({ ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .assertAuthorized */ .QX)(ctx);
        const { req , res  } = ctx;
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_7__/* .unpackAuthToken */ .XG)(req.cookies.authToken);
        const tokenExists = await ctx.prisma.refreshToken.findFirst({
            where: {
                user_id: uid,
                token: ctx.req.cookies.refreshToken
            }
        });
        if (tokenExists) {
            await ctx.prisma.refreshToken.delete({
                where: {
                    user_id_token: {
                        user_id: uid,
                        token: tokenExists.token
                    }
                }
            });
        }
        (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("authToken", "", {
            req,
            res,
            httpOnly: true
        });
        (0,cookies_next__WEBPACK_IMPORTED_MODULE_1__.setCookie)("refreshToken", "", {
            req,
            res,
            httpOnly: true
        });
        return {};
    }
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 7760:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "e": () => (/* reexport */ AuthService)
});

// EXTERNAL MODULE: ./src/server/modules/common/mappers/index.ts + 2 modules
var mappers = __webpack_require__(2362);
// EXTERNAL MODULE: ./src/common/enums/user-kind.ts
var user_kind = __webpack_require__(3842);
// EXTERNAL MODULE: ./src/common/utils/index.ts + 2 modules
var utils = __webpack_require__(6102);
;// CONCATENATED MODULE: ./src/server/modules/auth/enums.ts
var AuthError;
(function(AuthError) {
    AuthError["AlreadyAuthorized"] = "AlreadyAuthorized";
    AuthError["Unauthorized"] = "Unauthorized";
    AuthError["AuthExpired"] = "AuthExpired";
    AuthError["Forbidden"] = "Forbidden";
    AuthError["WeakPassword"] = "WeakPassword";
    AuthError["EmailIsTaken"] = "EmailIsTaken";
    AuthError["IncorrectLoginOrPassword"] = "IncorrectLoginOrPassword";
    AuthError["InternalError"] = "InternalError";
})(AuthError || (AuthError = {}));

// EXTERNAL MODULE: ./src/server/modules/users/mappers/user.mapper.ts + 1 modules
var user_mapper = __webpack_require__(8378);
;// CONCATENATED MODULE: ./src/server/modules/auth/services/auth/auth.service.ts





class AuthService {
    constructor(tokensRepository, usersRepository, hasherService, sessionTokensService){
        this.tokensRepository = tokensRepository;
        this.usersRepository = usersRepository;
        this.hasherService = hasherService;
        this.sessionTokensService = sessionTokensService;
    }
    async signIn(params) {
        const userPasswordHash = await this.usersRepository.getUserPassword(params);
        if (userPasswordHash.isFailed) {
            return utils/* Result.Fail */.x4.Fail(AuthError.IncorrectLoginOrPassword);
        }
        const isMatching = userPasswordHash.mapSuccess((passwordHash)=>{
            this.hasherService.verifyPassword({
                password: params.password,
                encodedPassword: passwordHash
            });
        });
        if (!isMatching) {
            return utils/* Result.Fail */.x4.Fail(AuthError.IncorrectLoginOrPassword);
        }
        const userResult = await this.usersRepository.getUserByLogin(params);
        return userResult.mapSuccess((user)=>{
            const authToken = this.sessionTokensService.getSessionToken({
                uid: user.id,
                userKind: mappers/* UserKindMapper.mapToAppEntity */.vp.mapToAppEntity(user.kind)
            });
            const refreshToken = this.sessionTokensService.getRefreshToken({
                userId: user.id
            });
            return {
                authToken,
                refreshToken,
                user
            };
        }).mapError(()=>AuthError.IncorrectLoginOrPassword).andThen(async ({ refreshToken , user , authToken  })=>{
            const setTokenResult = await this.tokensRepository.setRefreshToken(user.id, refreshToken);
            return setTokenResult.mapSuccess(()=>({
                    authToken,
                    refreshToken,
                    user: user_mapper/* UserMapper.mapToDto */.E.mapToDto(user)
                })).mapError(()=>AuthError.InternalError);
        });
    }
    async signUp(params) {
        const isEmailTakenResult = await this.usersRepository.isEmailTaken(params);
        if (isEmailTakenResult.isFailed) {
            return utils/* Result.Fail */.x4.Fail(AuthError.InternalError);
        }
        if (isEmailTakenResult.value) {
            return utils/* Result.Fail */.x4.Fail(AuthError.EmailIsTaken);
        }
        if (this.isPasswordWeak(params.password)) {
            return utils/* Result.Fail */.x4.Fail(AuthError.WeakPassword);
        }
        const hashedPassword = await this.hasherService.encodePassword(params);
        const userResult = await this.usersRepository.createUser({
            email: params.email,
            kind: params.kind,
            password: hashedPassword
        });
        return userResult.andThen((user)=>utils/* Result.Ok */.x4.Ok([
                user,
                this.sessionTokensService.getSessionToken({
                    uid: user.id,
                    userKind: mappers/* UserKindMapper.mapToAppEntity */.vp.mapToAppEntity(user.kind)
                })
            ])).andThen(([user, sessionToken])=>utils/* Result.Ok */.x4.Ok([
                user,
                sessionToken,
                this.sessionTokensService.getRefreshToken({
                    userId: user.id
                })
            ])).chain(async ([user, authToken, refreshToken])=>{
            const setRefreshTokenResult = await this.tokensRepository.setRefreshToken(user.id, refreshToken);
            return setRefreshTokenResult.mapSuccess(()=>({
                    authToken,
                    refreshToken,
                    user: user_mapper/* UserMapper.mapToDto */.E.mapToDto(user)
                })).mapError(()=>AuthError.InternalError);
        }, ()=>Promise.resolve(utils/* Result.Fail */.x4.Fail(AuthError.InternalError)));
    }
    isPasswordWeak(password) {
        if (password.length < 8) {
            return true;
        }
        // TODO: Add more password strength checks
        return false;
    }
    async signOut(params) {
        const isSucceeded = await this.tokensRepository.removeRefreshToken(params.userId, params.refreshToken);
        return isSucceeded ? utils/* Result.Ok */.x4.Ok() : utils/* Result.Fail */.x4.Fail();
    }
    isDeputy(params) {
        const { userKind  } = this.sessionTokensService.getSessionTokenPayload(params);
        return userKind === user_kind/* UserKind.Deputy */.V.Deputy;
    }
    getUserId(params) {
        return this.sessionTokensService.getSessionTokenPayload(params).uid;
    }
    async getUser(params) {
        const getUserResult = await this.usersRepository.getUserById({
            id: params.id
        });
        return getUserResult.mapSuccess((user)=>{
            return user_mapper/* UserMapper.mapToDto */.E.mapToDto(user);
        });
    }
    async updateAuth(params) {
        const { refreshToken , authToken  } = params;
        if (!this.sessionTokensService.validateSessionToken({
            token: authToken
        })) {
            return utils/* Result.Fail */.x4.Fail(AuthError.Forbidden);
        }
        const { uid: uid , userKind  } = this.sessionTokensService.getSessionTokenPayload({
            token: authToken
        });
        if (!this.sessionTokensService.validateRefreshToken({
            token: refreshToken,
            uid
        })) {
            return utils/* Result.Fail */.x4.Fail(AuthError.Forbidden);
        }
        this.tokensRepository.removeRefreshToken(uid, refreshToken);
        const newAuthToken = this.sessionTokensService.getSessionToken({
            uid: uid,
            userKind
        });
        const newRefreshToken = this.sessionTokensService.getRefreshToken({
            userId: uid
        });
        this.tokensRepository.setRefreshToken(uid, newRefreshToken);
        return utils/* Result.Ok */.x4.Ok({
            authToken: newAuthToken,
            refreshToken: newRefreshToken
        });
    }
}

;// CONCATENATED MODULE: ./src/server/modules/auth/services/auth/index.ts



/***/ }),

/***/ 2871:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Z": () => (/* binding */ HasherService)
/* harmony export */ });
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7096);
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(bcrypt__WEBPACK_IMPORTED_MODULE_0__);

class HasherService {
    constructor(configService){
        this.configService = configService;
    }
    get saltRounds() {
        return this.configService.get("SALT_ROUNDS");
    }
    async verifyPassword(params) {
        return await bcrypt__WEBPACK_IMPORTED_MODULE_0__.compare(params.password, params.encodedPassword);
    }
    async encodePassword(params) {
        const salt = await bcrypt__WEBPACK_IMPORTED_MODULE_0__.genSalt(this.saltRounds);
        return await bcrypt__WEBPACK_IMPORTED_MODULE_0__.hash(params.password, salt);
    }
}


/***/ }),

/***/ 8206:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ SessionTokensService)
/* harmony export */ });
/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9344);
/* harmony import */ var jsonwebtoken__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__);

class SessionTokensService {
    constructor(configService, tokensRepository){
        this.configService = configService;
        this.tokensRepository = tokensRepository;
    }
    get sessionTokenPrivateKey() {
        return this.configService.get("SESSION_TOKEN_PRIVATE_KEY");
    }
    get sessionTokenLifetime() {
        return this.configService.get("SESSION_TOKEN_LIFETIME");
    }
    get refreshTokenPrivateKey() {
        return this.configService.get("REFRESH_TOKEN_PRIVATE_KEY");
    }
    get refreshTokenLifetime() {
        return this.configService.get("REFRESH_TOKEN_LIFETIME");
    }
    getSessionToken(params) {
        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.sign(params, this.sessionTokenPrivateKey, {
            expiresIn: this.sessionTokenLifetime
        });
    }
    validateToken(params) {
        try {
            jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.verify(params.token, params.privateKey);
            return true;
        } catch  {
            return false;
        }
    }
    validateSessionToken(params) {
        return this.validateToken({
            token: params.token,
            privateKey: this.sessionTokenPrivateKey
        });
    }
    async validateRefreshToken(params) {
        const isRefreshTokenValid = this.validateToken({
            token: params.token,
            privateKey: this.refreshTokenPrivateKey
        });
        if (!isRefreshTokenValid) {
            return false;
        }
        const refreshTokenResult = await this.tokensRepository.getRefreshToken(params.uid);
        return refreshTokenResult.chain((token)=>{
            return token === params.token;
        }, ()=>false);
    }
    getTokenPayload(params) {
        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.decode(params.token);
    }
    getSessionTokenPayload(params) {
        return this.getTokenPayload({
            token: params.token,
            privateKey: this.sessionTokenPrivateKey
        });
    }
    getRefreshToken(params) {
        return jsonwebtoken__WEBPACK_IMPORTED_MODULE_0__.sign(params, this.refreshTokenPrivateKey, {
            expiresIn: this.refreshTokenLifetime
        });
    }
}


/***/ }),

/***/ 1585:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "e": () => (/* binding */ AssembliesMapper)
/* harmony export */ });
class AssembliesMapper {
    static mapToDto(assembly, deputies_amount, fractions_amount, rating) {
        return {
            ...assembly,
            fractions_amount,
            deputies_amount,
            rating
        };
    }
}


/***/ }),

/***/ 2362:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "f7": () => (/* reexport */ SexMapper),
  "vp": () => (/* reexport */ UserKindMapper)
});

// UNUSED EXPORTS: ConstituencyMapper, RegionMapper

// EXTERNAL MODULE: external "@prisma/client"
var client_ = __webpack_require__(3524);
// EXTERNAL MODULE: ./src/common/enums/user-kind.ts
var user_kind = __webpack_require__(3842);
;// CONCATENATED MODULE: ./src/server/modules/common/mappers/user-kind.mapper.ts


class UserKindMapper {
    static mapToDbEntity(userKind) {
        const map = {
            [user_kind/* UserKind.Deputy */.V.Deputy]: client_.UserKind.DEPUTY,
            [user_kind/* UserKind.User */.V.User]: client_.UserKind.USER
        };
        return map[userKind];
    }
    static mapToAppEntity(userKind) {
        const map = {
            [client_.UserKind.DEPUTY]: user_kind/* UserKind.Deputy */.V.Deputy,
            [client_.UserKind.USER]: user_kind/* UserKind.User */.V.User
        };
        return map[userKind];
    }
}

// EXTERNAL MODULE: ./src/common/enums/index.ts + 1 modules
var enums = __webpack_require__(848);
;// CONCATENATED MODULE: ./src/server/modules/common/mappers/sex.mapper.ts


class SexMapper {
    static mapToDbEntity(sex) {
        const map = {
            [enums/* Sex.Male */.m.Male]: client_.Sex.MALE,
            [enums/* Sex.Female */.m.Female]: client_.Sex.FEMALE
        };
        return map[sex];
    }
    static mapToAppEntity(sex) {
        const map = {
            [client_.Sex.MALE]: enums/* Sex.Male */.m.Male,
            [client_.Sex.FEMALE]: enums/* Sex.Female */.m.Female
        };
        return map[sex];
    }
}

;// CONCATENATED MODULE: ./src/server/modules/common/mappers/index.ts






/***/ }),

/***/ 8729:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "P": () => (/* binding */ EnvConfigService)
/* harmony export */ });
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(5056);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_env_server_mjs__WEBPACK_IMPORTED_MODULE_0__]);
_env_server_mjs__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];

class EnvConfigService {
    get(key) {
        return _env_server_mjs__WEBPACK_IMPORTED_MODULE_0__/* .env */ .O[key];
    }
}

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 8447:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "J": () => (/* binding */ bootstrapDeputiesModule)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 2 modules
var utils = __webpack_require__(6102);
;// CONCATENATED MODULE: ./src/server/modules/deputies/enums.ts
var DeputiesError;
(function(DeputiesError) {
    DeputiesError[DeputiesError["InternalError"] = 0] = "InternalError";
    DeputiesError[DeputiesError["NotFound"] = 1] = "NotFound";
})(DeputiesError || (DeputiesError = {}));

;// CONCATENATED MODULE: ./src/server/modules/deputies/repositories/deputies.repository.ts


class DeputiesRepository {
    constructor(prismaClient, logger){
        this.prismaClient = prismaClient;
        this.logger = logger;
    }
    get serviceName() {
        return this.constructor.name;
    }
    async getDeputyById(params) {
        try {
            const result = await this.prismaClient.deputy.findFirst({
                where: {
                    id: params.deputyId
                },
                include: {
                    constituency: true,
                    region: true
                }
            });
            if (!result) {
                return utils/* Result.Fail */.x4.Fail(DeputiesError.NotFound);
            }
            return utils/* Result.Ok */.x4.Ok({
                deputy: result,
                constituency: result.constituency,
                region: result.region
            });
        } catch (error) {
            const deputyId = params.deputyId;
            this.logger.error(`${this.serviceName}: Could not find deputy with id ${deputyId}`);
            return utils/* Result.Fail */.x4.Fail(DeputiesError.InternalError);
        }
    }
    async getDeputiesOfAssembly(params) {
        try {
            const result = await this.prismaClient.deputy.findMany({
                where: {
                    assembly_id: params.assemblyId
                },
                include: {
                    constituency: true,
                    region: true
                }
            });
            if (!result) {
                return utils/* Result.Fail */.x4.Fail(DeputiesError.NotFound);
            }
            return utils/* Result.Ok */.x4.Ok(result.map((responseUnit)=>({
                    deputy: responseUnit,
                    region: responseUnit.region,
                    constituency: responseUnit.constituency
                })));
        } catch (error) {
            const assemblyId = params.assemblyId;
            this.logger.error(`${this.serviceName}: Could not find deputies of assembly with id ${assemblyId}`);
            return utils/* Result.Fail */.x4.Fail(DeputiesError.InternalError);
        }
    }
}

;// CONCATENATED MODULE: ./src/server/modules/deputies/repositories/index.ts


;// CONCATENATED MODULE: ./src/server/modules/deputies/services/deputies.service.ts
class DeputiesService {
    constructor(deputiesRepoisitory){
        this.deputiesRepoisitory = deputiesRepoisitory;
    }
}

;// CONCATENATED MODULE: ./src/server/modules/deputies/bootstrap.ts


function bootstrapDeputiesModule(prismaClient) {
    const logger = console;
    const deputiesRepository = new DeputiesRepository(prismaClient, logger);
    const deputiesService = new DeputiesService(deputiesRepository);
    return {
        deputiesService
    };
}


/***/ }),

/***/ 7900:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "c": () => (/* binding */ DeputyCommentsMapper)
/* harmony export */ });
class DeputyCommentsMapper {
    static mapToDTO(params) {
        const { comment , deputy_id , author_name  } = params;
        return {
            ...comment,
            replies: [],
            author_name,
            deputy_id
        };
    }
}


/***/ }),

/***/ 1890:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "U": () => (/* binding */ DeputiesMapper)
/* harmony export */ });
class DeputiesMapper {
    static mapToDTO(params) {
        const { deputy , constituency , assembly , fraction  } = params;
        const rating_list = params.rating_list || [];
        return {
            ...deputy,
            rating: Number((rating_list.reduce((sum, value)=>sum + value.value, 0) / rating_list.length).toFixed(1)),
            constituency_name: constituency?.number ? `Избирательный округ №${constituency?.number}` : "Единый избирательный округ",
            constituency_id: constituency?.id ?? null,
            assembly_id: assembly.id,
            assembly_name: assembly.name,
            fraction_id: fraction?.id ?? null,
            fraction_name: fraction?.name ?? null
        };
    }
}


/***/ }),

/***/ 9885:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "V": () => (/* binding */ deputiesRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1529);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(130);
/* harmony import */ var _common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1585);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(2316);
/* harmony import */ var _mappers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(1890);
/* harmony import */ var _mappers_comments__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7900);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_2__, _common_utils__WEBPACK_IMPORTED_MODULE_3__]);
([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_2__, _common_utils__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);







const deputiesRouter = (0,_router_context__WEBPACK_IMPORTED_MODULE_2__/* .createRouter */ .p7)().query(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Deputy.getById */ .Z.Deputy.getById, {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    resolve ({ input , ctx  }) {
        const deputyId = input.id;
        return ctx.prisma.deputy.findFirst({
            where: {
                id: deputyId
            },
            include: {
                region: true,
                constituency: true,
                assembly: true,
                fraction: true,
                user_ratings: true
            }
        }).then((deputy)=>{
            if (!deputy) {
                return undefined;
            }
            return _mappers__WEBPACK_IMPORTED_MODULE_4__/* .DeputiesMapper.mapToDTO */ .U.mapToDTO({
                deputy,
                constituency: deputy.constituency,
                assembly: deputy.assembly,
                fraction: deputy.fraction,
                rating_list: deputy.user_ratings
            });
        });
    }
}).query(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Deputy.getOfAssembly */ .Z.Deputy.getOfAssembly, {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        assemblyId: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input , ctx  }) {
        const assemblyId = input.assemblyId;
        const deputies = await ctx.prisma.deputy.findMany({
            where: {
                assembly_id: assemblyId
            },
            include: {
                region: true,
                constituency: true,
                fraction: true,
                assembly: true,
                user_ratings: true
            }
        });
        return deputies.map((deputy)=>_mappers__WEBPACK_IMPORTED_MODULE_4__/* .DeputiesMapper.mapToDTO */ .U.mapToDTO({
                deputy,
                constituency: deputy.constituency,
                assembly: deputy.assembly,
                fraction: deputy.fraction,
                rating_list: deputy.user_ratings
            }));
    }
}).query(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Deputy.find */ .Z.Deputy.find, {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
    async resolve ({ input , ctx  }) {
        const SEARCH_LIMIT = 60;
        const deputies = await ctx.prisma.deputy.findMany({
            take: SEARCH_LIMIT,
            where: {
                OR: [
                    {
                        name: {
                            contains: input,
                            mode: "insensitive"
                        }
                    },
                    {
                        region: {
                            name: {
                                contains: input,
                                mode: "insensitive"
                            }
                        }
                    },
                    {
                        assembly: {
                            name: {
                                contains: input,
                                mode: "insensitive"
                            }
                        }
                    },
                    {
                        constituency: {
                            number: {
                                contains: input,
                                mode: "insensitive"
                            }
                        }
                    },
                    {
                        fraction: {
                            name: {
                                contains: input,
                                mode: "insensitive"
                            }
                        }
                    }, 
                ]
            },
            include: {
                region: true,
                constituency: true,
                assembly: true,
                fraction: true,
                user_ratings: true
            }
        }).then((deputies)=>{
            return deputies.map((deputy)=>_mappers__WEBPACK_IMPORTED_MODULE_4__/* .DeputiesMapper.mapToDTO */ .U.mapToDTO({
                    deputy,
                    constituency: deputy.constituency,
                    assembly: deputy.assembly,
                    fraction: deputy.fraction,
                    rating_list: deputy.user_ratings
                }));
        });
        const assemblies = await ctx.prisma.assembly.findMany({
            take: SEARCH_LIMIT,
            where: {
                OR: [
                    {
                        name: {
                            contains: input,
                            mode: "insensitive"
                        }
                    },
                    {
                        deputies: {
                            some: {
                                OR: [
                                    {
                                        fraction: {
                                            name: {
                                                contains: input,
                                                mode: "insensitive"
                                            }
                                        }
                                    },
                                    {
                                        name: {
                                            contains: input,
                                            mode: "insensitive"
                                        }
                                    }, 
                                ]
                            }
                        }
                    }, 
                ]
            },
            select: {
                id: true,
                name: true,
                link: true,
                news_link: true,
                laws_link: true,
                user_ratings: {
                    select: {
                        value: true
                    }
                },
                deputies: {
                    select: {
                        fraction_id: true
                    }
                },
                _count: {
                    select: {
                        deputies: true
                    }
                }
            }
        }).then((assemblies)=>{
            return assemblies.map((assembly)=>_common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_5__/* .AssembliesMapper.mapToDto */ .e.mapToDto(assembly, assembly._count.deputies, Array.from(new Set(assembly.deputies.map((deputy)=>deputy.fraction_id))).length, Number((assembly.user_ratings.reduce((sum, { value  })=>sum + value, 0) / assembly.user_ratings.length).toFixed(1))));
        });
        return {
            assemblies,
            deputies
        };
    }
}).query("getMyVote", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { deputy_id  } , ctx  }) {
        try {
            (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .assertAuthorized */ .QX)(ctx);
            const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
            const result = await ctx.prisma.userDeputyRating.findFirst({
                where: {
                    user_id: uid,
                    deputy_id
                }
            });
            return result?.value;
        } catch  {
            return 0;
        }
    }
}).query("getRating", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    resolve ({ input: { deputy_id  } , ctx  }) {
        return ctx.prisma.userDeputyRating.aggregate({
            where: {
                deputy_id
            },
            _avg: {
                value: true
            }
        }).then((res)=>res && res._avg.value?.toFixed(1));
    }
}).query("getRatingDetails", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { deputy_id  } , ctx  }) {
        const userRatings = await ctx.prisma.userDeputyRating.groupBy({
            where: {
                deputy_id
            },
            by: [
                "value"
            ],
            _count: {
                value: true
            }
        });
        const ratings = userRatings?.reduce((acc, result)=>{
            acc[result.value] = result._count.value;
            return acc;
        }, {});
        return ratings;
    }
}).mutation("vote", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        value: zod__WEBPACK_IMPORTED_MODULE_0__.z.number(),
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { deputy_id , value  } , ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .assertAuthorized */ .QX)(ctx);
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
        const existingRating = await ctx.prisma.userDeputyRating.findFirst({
            where: {
                user_id: uid,
                deputy_id
            }
        });
        if (existingRating) {
            await ctx.prisma.userDeputyRating.update({
                where: {
                    user_id_deputy_id: {
                        user_id: uid,
                        deputy_id
                    }
                },
                data: {
                    value
                }
            });
            return {};
        }
        await ctx.prisma.userDeputyRating.create({
            data: {
                user_id: uid,
                deputy_id,
                value
            }
        });
        return {};
    }
}).mutation("leaveComment", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        message: zod__WEBPACK_IMPORTED_MODULE_0__.z.string(),
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { message , deputy_id  } , ctx  }) {
        (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .assertAuthorized */ .QX)(ctx);
        const { uid  } = (0,_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .unpackAuthToken */ .XG)(ctx.req.cookies.authToken);
        await ctx.prisma.comment.create({
            data: {
                author_id: uid,
                deputy_id,
                message
            }
        });
        return {};
    }
}).query("getComments", {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        deputy_id: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    async resolve ({ input: { deputy_id  } , ctx ,  }) {
        const rawComments = await ctx.prisma.comment.findMany({
            orderBy: [
                {
                    created_at: "desc"
                }, 
            ],
            where: {
                deputy_id
            },
            include: {
                author: {
                    select: {
                        login: true,
                        email: true
                    }
                },
                replies: true
            }
        });
        return rawComments.map((comment)=>_mappers_comments__WEBPACK_IMPORTED_MODULE_6__/* .DeputyCommentsMapper.mapToDTO */ .c.mapToDTO({
                comment,
                deputy_id,
                replies: comment.replies,
                author_name: comment.author.login || comment.author.email
            }));
    }
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 5362:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "U": () => (/* binding */ bootstrapUsersModule)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 2 modules
var utils = __webpack_require__(6102);
;// CONCATENATED MODULE: ./src/server/modules/users/enums.ts
var UserError;
(function(UserError) {
    UserError["UserDoesNotExist"] = "UserDoesNotExist";
    UserError["InternalError"] = "InternalError";
})(UserError || (UserError = {}));

;// CONCATENATED MODULE: ./src/server/modules/users/repositories/users.repository.ts


class UsersRepository {
    constructor(prismaClient, logger){
        this.prismaClient = prismaClient;
        this.logger = logger;
    }
    get serviceName() {
        return this.constructor.name;
    }
    async getUserById(params) {
        try {
            const user = await this.prismaClient.user.findFirst({
                where: {
                    id: params.userId
                }
            });
            if (!user) {
                return utils/* Result.Fail */.x4.Fail(UserError.UserDoesNotExist);
            }
            return utils/* Result.Ok */.x4.Ok(user);
        } catch (e) {
            this.logger.error(`${this.serviceName}: Could not user with id: ${params.userId}`);
            return utils/* Result.Fail */.x4.Fail(UserError.InternalError);
        }
    }
}

;// CONCATENATED MODULE: ./src/server/modules/users/services/user.service.ts
class UserService {
    constructor(usersRepository){
        this.usersRepository = usersRepository;
    }
    getUserById(params) {
        return this.usersRepository.getUserById(params);
    }
}

;// CONCATENATED MODULE: ./src/server/modules/users/bootstrap.ts


function bootstrapUsersModule(prismaClient) {
    const logger = console;
    const usersRepository = new UsersRepository(prismaClient, logger);
    const userService = new UserService(usersRepository);
    return {
        userService
    };
}


/***/ }),

/***/ 8378:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "E": () => (/* binding */ UserMapper)
});

;// CONCATENATED MODULE: ./src/common/dtos/user.ts
class UserDTO {
    constructor(params){
        this.kind = params.kind;
        this.email = params.email;
        this.birth_date = params.birth_date;
        this.sex = params.sex;
        this.avatar_url = params.avatar_url;
        this.login = params.login;
        this.phone = params.phone;
        this.id = params.id;
    }
}

// EXTERNAL MODULE: ./src/server/modules/common/mappers/index.ts + 2 modules
var mappers = __webpack_require__(2362);
;// CONCATENATED MODULE: ./src/server/modules/users/mappers/user.mapper.ts


class UserMapper {
    static mapToDto(user) {
        return new UserDTO({
            id: user.id,
            kind: mappers/* UserKindMapper.mapToAppEntity */.vp.mapToAppEntity(user.kind),
            email: user.email,
            birth_date: user.birth_date || undefined,
            sex: user.sex && mappers/* SexMapper.mapToAppEntity */.f7.mapToAppEntity(user.sex) || undefined,
            avatar_url: user.avatar_url || undefined,
            login: user.login || undefined,
            phone: user.phone || undefined
        });
    }
}


/***/ }),

/***/ 399:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ userRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1529);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6102);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(130);
/* harmony import */ var _mappers_user_mapper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(8378);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_3__]);
([zod__WEBPACK_IMPORTED_MODULE_0__, _router_context__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);





const userRouter = (0,_router_context__WEBPACK_IMPORTED_MODULE_3__/* .createRouter */ .p7)().query(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.User.getProfile */ .Z.User.getProfile, {
    input: zod__WEBPACK_IMPORTED_MODULE_0__.z.object({
        userId: zod__WEBPACK_IMPORTED_MODULE_0__.z.string()
    }),
    output: zod__WEBPACK_IMPORTED_MODULE_0__.z.promise(zod__WEBPACK_IMPORTED_MODULE_0__.z["instanceof"](_common_utils__WEBPACK_IMPORTED_MODULE_2__/* .Result */ .x4)),
    async resolve ({ ctx , input  }) {
        const userResult = await ctx.userService.getUserById({
            userId: input.userId
        });
        return userResult.mapSuccess(_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_4__/* .UserMapper.mapToDto */ .E.mapToDto);
    }
});

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 130:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "kr": () => (/* binding */ createContext),
/* harmony export */   "p7": () => (/* binding */ createRouter)
/* harmony export */ });
/* unused harmony export createContextInner */
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6368);
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_server__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _db_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6544);
/* harmony import */ var _modules_auth_bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(4350);
/* harmony import */ var _modules_deputies_bootstrap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(8447);
/* harmony import */ var _modules_users_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5362);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_db_client__WEBPACK_IMPORTED_MODULE_1__, _modules_auth_bootstrap__WEBPACK_IMPORTED_MODULE_2__]);
([_db_client__WEBPACK_IMPORTED_MODULE_1__, _modules_auth_bootstrap__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
// src/server/router/context.ts





const modulesBootstrapFunctions = [
    _modules_auth_bootstrap__WEBPACK_IMPORTED_MODULE_2__/* .bootstrapAuthModule */ .p,
    _modules_users_bootstrap__WEBPACK_IMPORTED_MODULE_4__/* .bootstrapUsersModule */ .U,
    _modules_deputies_bootstrap__WEBPACK_IMPORTED_MODULE_3__/* .bootstrapDeputiesModule */ .J
];
const modulesDependencies = modulesBootstrapFunctions.reduce((deps, bootstrapFunction)=>{
    const moduleDeps = bootstrapFunction(_db_client__WEBPACK_IMPORTED_MODULE_1__/* .prisma */ ._);
    return {
        ...deps,
        ...moduleDeps
    };
}, {});
/** Use this helper for:
 * - testing, where we dont have to Mock Next.js' req/res
 * - trpc's `createSSGHelpers` where we don't have req/res
 **/ const createContextInner = async (opts)=>{
    return {
        prisma: _db_client__WEBPACK_IMPORTED_MODULE_1__/* .prisma */ ._,
        ...opts,
        ...modulesDependencies
    };
};
/**
 * This is the actual context you'll use in your router
 * @link https://trpc.io/docs/context
 **/ const createContext = async (opts)=>{
    return await createContextInner(opts);
};
const createRouter = ()=>_trpc_server__WEBPACK_IMPORTED_MODULE_0__.router();

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 691:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "q": () => (/* binding */ appRouter)
/* harmony export */ });
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(130);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1529);
/* harmony import */ var _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2416);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6102);
/* harmony import */ var _modules_users_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(399);
/* harmony import */ var _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(9885);
/* harmony import */ var _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(1388);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_context__WEBPACK_IMPORTED_MODULE_0__, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__, _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__]);
([_context__WEBPACK_IMPORTED_MODULE_0__, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__, _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);







const appRouter = (0,_context__WEBPACK_IMPORTED_MODULE_0__/* .createRouter */ .p7)().transformer(_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .transformer */ .l4).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Auth.root */ .Z.Auth.root, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__/* .authRouter */ .m).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.User.root */ .Z.User.root, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__/* .userRouter */ .O).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Deputy.root */ .Z.Deputy.root, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__/* .deputiesRouter */ .V).merge("assembly.", _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__/* .assemblyRouter */ .a);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;