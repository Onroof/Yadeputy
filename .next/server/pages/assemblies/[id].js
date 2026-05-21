"use strict";
(() => {
var exports = {};
exports.id = 445;
exports.ids = [445];
exports.modules = {

/***/ 9027:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "Jf": () => (/* reexport */ FractionDistribution),
  "vo": () => (/* reexport */ FractionList)
});

// UNUSED EXPORTS: fractionLib

;// CONCATENATED MODULE: ./src/client/entities/fraction/lib.ts
const FRACTION_ID_COLOR_MAP = new Map().set("645b213d-8c62-4ab7-be84-3ba5f08334ba", "#cc1111").set("22c2c1db-97e4-4a03-8424-3ea4423d6448", "#e61b23").set("7f79c807-56ae-43a5-93a8-23f480e848ed", "#ff3322").set("1a4386e2-408e-4629-a07f-0d86c0c82141", "#33cc33").set("3ab4d2c1-de1c-4704-817b-e0b0a6d5e054", "#ffc11a").set("2e215b0c-5fa6-4b7e-afc1-a1494622b30e", "#ffc20e").set("5ddb5520-d7fe-4fa8-a18a-5a949fc550be", "#6fb80c").set("a631458a-da72-4c11-b727-b5e5f1dc90f7", "#009933").set("0ff598ba-272d-4a06-ac51-0e036c2a771b", "#47c2c0").set("c5e718f9-a333-4107-8052-d50cfd03cbfd", "#6991d0").set("7547609d-30a7-438d-b19b-0c7648866f01", "#0056b9").set("ec50ad70-4284-41bb-acca-a96a4960c844", "#2E4ea4").set("2ba20fd7-c534-49ed-a439-fe6c59fdb243", "#420f77").set("b628f76f-9658-42fc-ae56-84fb54c17036", "#aaaaaa").set("a1e4cc02-20c5-4d70-802d-d127dba8cba3", "#ffc003").set("bf115d31-2945-46fc-8aea-4dde67752ed4", "#4488cc");
const FRACTION_FALLBACK_COLORS = [
    "black",
    "red",
    "green",
    "blue",
    "cyan",
    "orange",
    "purple", 
];
function getFractionColor(params) {
    const { fractionId , index  } = params;
    return FRACTION_ID_COLOR_MAP.get(fractionId) || FRACTION_FALLBACK_COLORS[index] || "black";
}
function sortFractions(fractionDeputiesAmountMap) {
    return Object.entries(fractionDeputiesAmountMap).sort(([, amountA], [, amountB])=>amountB - amountA);
}
function countTotalDeputiesAmount(fractionDeputiesAmountMap) {
    return Object.values(fractionDeputiesAmountMap).reduce((acc, value)=>acc + value, 0);
}
const publicLib = {
    getFractionColor
};

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
;// CONCATENATED MODULE: ./src/client/entities/fraction/ui/fraction-distribution.tsx



function FractionDistribution(props) {
    const { fractionDeputiesAmountMap  } = props;
    const distPairs = external_react_default().useMemo(()=>sortFractions(fractionDeputiesAmountMap), [
        fractionDeputiesAmountMap
    ]);
    const totalDeputiesAmount = external_react_default().useMemo(()=>countTotalDeputiesAmount(fractionDeputiesAmountMap), [
        fractionDeputiesAmountMap
    ]);
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
        className: "w-full",
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                className: "text-primary font-semibold mb-2",
                children: "Распределение мест:"
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("section", {
                className: "w-full flex rounded-md overflow-hidden",
                children: distPairs.map(([fractionId, deputiesAmount], index)=>/*#__PURE__*/ jsx_runtime_.jsx("div", {
                        style: {
                            backgroundColor: getFractionColor({
                                fractionId,
                                index
                            }),
                            width: `${deputiesAmount / totalDeputiesAmount * 100}%`
                        },
                        className: "text-center h-10 leading-[40px] text-white",
                        children: deputiesAmount
                    }, fractionId))
            })
        ]
    });
}

;// CONCATENATED MODULE: ./src/client/entities/fraction/ui/fraction-list.tsx


function FractionList(props) {
    const { fractions  } = props;
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)(jsx_runtime_.Fragment, {
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                className: "font-semibold text-primary mb-1",
                children: "Фракции: "
            }),
            fractions?.filter((el)=>!!el).map((fraction, index)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
                    className: "ml-6 flex gap-2 items-center mb-2",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "w-3 h-3 rounded-full",
                            style: {
                                backgroundColor: getFractionColor({
                                    fractionId: fraction.id,
                                    index
                                })
                            }
                        }),
                        fraction?.name
                    ]
                }, fraction.id))
        ]
    });
}

;// CONCATENATED MODULE: ./src/client/entities/fraction/ui/index.ts



;// CONCATENATED MODULE: ./src/client/entities/fraction/index.ts





/***/ }),

/***/ 7425:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "s": () => (/* binding */ DEFAULT_PAGE_QUERY_API_OPTIONS)
/* harmony export */ });
const DEFAULT_PAGE_QUERY_API_OPTIONS = {
    refetchOnMount: true,
    refetchOnWindowFocus: false
};


/***/ }),

/***/ 1851:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "K": () => (/* binding */ AssemblyFractionDistribution)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1328);
/* harmony import */ var _client_entities_fraction__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9027);
/* harmony import */ var _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7425);




function AssemblyFractionDistribution(props) {
    const { assemblyId  } = props;
    const { distribution  } = _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyApi.useGetDeputiesDistribution */ .Q4.useGetDeputiesDistribution({
        assembly_id: assemblyId
    }, _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__/* .DEFAULT_PAGE_QUERY_API_OPTIONS */ .s);
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_fraction__WEBPACK_IMPORTED_MODULE_2__/* .FractionDistribution */ .Jf, {
        fractionDeputiesAmountMap: distribution
    });
}


/***/ }),

/***/ 9550:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "getServerSideProps": () => (/* binding */ getServerSideProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1328);
/* harmony import */ var _client_entities_fraction__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(9027);
/* harmony import */ var _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7425);
/* harmony import */ var _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2036);
/* harmony import */ var _client_widgets_assembly_fraction_distribution__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(1851);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(3524);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _server_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(691);
/* harmony import */ var _server_router_context__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(130);
/* harmony import */ var _shared_utils__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(6102);
/* harmony import */ var _trpc_react_ssg__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(3414);
/* harmony import */ var _trpc_react_ssg__WEBPACK_IMPORTED_MODULE_10___default = /*#__PURE__*/__webpack_require__.n(_trpc_react_ssg__WEBPACK_IMPORTED_MODULE_10__);
/* harmony import */ var _ui_kit_image_with_fallback__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(2944);
/* harmony import */ var _ui_kit_loader__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(6547);
/* harmony import */ var _ui_kit_title__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(5490);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_15___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_15__);
/* harmony import */ var _client_entities_deputy__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(2611);
/* harmony import */ var _client_widgets_rating__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(6883);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_4__, _server_router__WEBPACK_IMPORTED_MODULE_7__, _server_router_context__WEBPACK_IMPORTED_MODULE_8__, _client_widgets_rating__WEBPACK_IMPORTED_MODULE_17__]);
([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_4__, _server_router__WEBPACK_IMPORTED_MODULE_7__, _server_router_context__WEBPACK_IMPORTED_MODULE_8__, _client_widgets_rating__WEBPACK_IMPORTED_MODULE_17__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);


















const AssemblyPage = (props)=>{
    const { assembly  } = props;
    const { fractions  } = _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyApi.useGetPresentedFractions */ .Q4.useGetPresentedFractions({
        assembly_id: assembly.id
    }, _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__/* .DEFAULT_PAGE_QUERY_API_OPTIONS */ .s);
    const { deputies  } = _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyApi.useGetDeputies */ .Q4.useGetDeputies({
        assembly_id: assembly.id
    }, _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__/* .DEFAULT_PAGE_QUERY_API_OPTIONS */ .s);
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_4__/* .DefaultLayout */ .H, {
        prefferedView: _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_4__/* .DefaultLayout.View.WithSignUpOffer */ .H.View.WithSignUpOffer,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
            className: "grid grid-cols-1 md:grid-cols-[auto,_1fr] grid-rows-[repeat(3,_auto)] min-h-[80vh] w-full pt-10 gap-y-12 gap-x-16",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_13__/* .Title */ .D, {
                    level: "2",
                    className: "col-span-full",
                    children: assembly.name
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("aside", {
                    className: "gap-x-10 md:block md:col-start-1 md:col-end-2 md:w-52",
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "relative mb-8 w-full h-fit",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_image_with_fallback__WEBPACK_IMPORTED_MODULE_11__/* .ImageWithFallback */ .J, {
                                src: _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyLib.getImageOfAssembly */ .c9.getImageOfAssembly(assembly.id),
                                className: "object-cover object-center w-full rounded-lg max-h-[250px]",
                                layout: "responsive",
                                width: "100%",
                                height: "100%",
                                fallbackSrc: _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyLib.IMAGE_PLACEHODER */ .c9.IMAGE_PLACEHODER,
                                alt: `Фото здания ${assembly.name}`
                            })
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_rating__WEBPACK_IMPORTED_MODULE_17__/* .Rating */ .i, {
                            target: _client_widgets_rating__WEBPACK_IMPORTED_MODULE_17__/* .Rating.Target.Assembly */ .i.Target.Assembly,
                            targetId: assembly.id
                        })
                    ]
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("article", {
                    className: "flex flex-col gap-6 h-full md:col-start-2 md:col-end-3",
                    children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                        className: "p-6 h-full rounded-xl bg-ghost",
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_13__/* .Title */ .D, {
                                level: "3",
                                className: "mb-3",
                                children: "Информация о зак. собрании"
                            }),
                            /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("div", {
                                className: "flex gap-x-3 mb-2",
                                children: [
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                        className: "font-semibold text-primary",
                                        children: [
                                            "Состав:",
                                            " "
                                        ]
                                    }),
                                    /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("p", {
                                        children: [
                                            deputies?.length,
                                            " Депутатов"
                                        ]
                                    })
                                ]
                            }),
                            fractions && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                                className: "mb-4",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_fraction__WEBPACK_IMPORTED_MODULE_2__/* .FractionList */ .vo, {
                                    fractions: fractions
                                })
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_assembly_fraction_distribution__WEBPACK_IMPORTED_MODULE_5__/* .AssemblyFractionDistribution */ .K, {
                                assemblyId: assembly.id
                            })
                        ]
                    })
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(Deputies, {
                    assemblyId: assembly.id,
                    className: "col-span-full row-span-3 mt-8"
                })
            ]
        })
    });
};
const Deputies = ({ assemblyId , className  })=>{
    const { deputies , isLoading  } = _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyApi.useGetDeputies */ .Q4.useGetDeputies({
        assembly_id: assemblyId
    }, _client_shared_api_options__WEBPACK_IMPORTED_MODULE_3__/* .DEFAULT_PAGE_QUERY_API_OPTIONS */ .s);
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_14__.useRouter)();
    if (isLoading) {
        return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
            className: [
                "flex w-full justify-center items-center",
                className, 
            ].join(" "),
            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_loader__WEBPACK_IMPORTED_MODULE_12__/* .Loader */ .a, {})
        });
    }
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
        className: [
            "w-full",
            className
        ].join(" "),
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("header", {
                className: "mb-8",
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_13__/* .Title */ .D, {
                    level: "2",
                    children: "Депутаты"
                })
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                className: "grid grid-cols-[repeat(auto-fill,_minmax(min(400px,_86vw),_1fr))] gap-x-12 gap-y-10",
                children: deputies?.map((deputy)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_deputy__WEBPACK_IMPORTED_MODULE_16__/* .DeputyCard */ .IR, {
                        deputy: deputy,
                        onClick: ()=>router.push(`/deputies/${deputy.id}`)
                    }, deputy.id))
            })
        ]
    });
};
const getServerSideProps = async (ctx)=>{
    const prisma = new _prisma_client__WEBPACK_IMPORTED_MODULE_6__.PrismaClient();
    const id = ctx.params?.id;
    if (!id) {
        return {
            redirect: {
                destination: "/404",
                permanent: false
            }
        };
    }
    const assembly = await prisma?.assembly.findFirst({
        where: {
            id
        },
        include: {
            deputies: true
        }
    });
    if (!assembly) {
        return {
            redirect: {
                destination: "/404",
                permanent: false
            }
        };
    }
    const ssg = (0,_trpc_react_ssg__WEBPACK_IMPORTED_MODULE_10__.createSSGHelpers)({
        ctx: await (0,_server_router_context__WEBPACK_IMPORTED_MODULE_8__/* .createContext */ .kr)(ctx),
        router: _server_router__WEBPACK_IMPORTED_MODULE_7__/* .appRouter */ .q,
        transformer: _shared_utils__WEBPACK_IMPORTED_MODULE_9__/* .transformer */ .l4
    });
    const assemblyQueries = [
        "assembly.getRatingDetails",
        "assembly.getRating",
        "assembly.getComments",
        "assembly.getDistribution",
        "assembly.getFractions", 
    ];
    const params = {
        assembly_id: assembly.id
    };
    await Promise.all([
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        ssg.prefetchQuery("auth.getUser", {}),
        _client_entities_assembly__WEBPACK_IMPORTED_MODULE_1__/* .assemblyApi.useGetCurrentUserRate.prefetch */ .Q4.useGetCurrentUserRate.prefetch(ssg, params),
        ...assemblyQueries.map((name)=>ssg.prefetchQuery(name, {
                assembly_id: assembly.id
            })), 
    ]);
    return {
        props: {
            assembly,
            trpcState: ssg.dehydrate()
        }
    };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AssemblyPage);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 3524:
/***/ ((module) => {

module.exports = require("@prisma/client");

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

/***/ 3414:
/***/ ((module) => {

module.exports = require("@trpc/react/ssg");

/***/ }),

/***/ 6368:
/***/ ((module) => {

module.exports = require("@trpc/server");

/***/ }),

/***/ 7096:
/***/ ((module) => {

module.exports = require("bcrypt");

/***/ }),

/***/ 8982:
/***/ ((module) => {

module.exports = require("cookies-next");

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
var __webpack_exports__ = __webpack_require__.X(0, [554,46,363,563,190,36,295,316,374], () => (__webpack_exec__(9550)));
module.exports = __webpack_exports__;

})();