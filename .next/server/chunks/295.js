"use strict";
exports.id = 295;
exports.ids = [295];
exports.modules = {

/***/ 1328:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "YU": () => (/* reexport */ AssemblyCard),
  "Q4": () => (/* reexport */ api_namespaceObject),
  "c9": () => (/* reexport */ publicLib)
});

// NAMESPACE OBJECT: ./src/client/entities/assembly/api/index.ts
var api_namespaceObject = {};
__webpack_require__.r(api_namespaceObject);
__webpack_require__.d(api_namespaceObject, {
  "useGetAssembly": () => (useGetAssembly),
  "useGetCurrentUserRate": () => (useGetCurrentUserRate),
  "useGetDeputies": () => (useGetDeputies),
  "useGetDeputiesDistribution": () => (useGetDeputiesDistribution),
  "useGetDetailedRating": () => (useGetDetailedRating),
  "useGetPresentedFractions": () => (useGetPresentedFractions),
  "useGetRating": () => (useGetRating),
  "useRate": () => (useRate)
});

// EXTERNAL MODULE: ./src/client/shared/trpc.ts
var trpc = __webpack_require__(3232);
;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-current-user-rate.ts

function useGetCurrentUserRate(params, options) {
    const { data: currentUserRate , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getMyVote",
        params
    ], options);
    return {
        currentUserRate,
        ...state
    };
}
useGetCurrentUserRate.prefetch = function(ssgHelper, params) {
    return ssgHelper.prefetchQuery("assembly.getMyVote", params);
};

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-deputies-distribution.ts

function useGetDeputiesDistribution(params, options) {
    const { data ={} , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getDistribution",
        params
    ], options);
    return {
        distribution: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-deputies.ts

function useGetDeputies(params, options) {
    const { assembly_id  } = params;
    const { data: deputies , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "deputy.getOfAssembly",
        {
            assemblyId: assembly_id
        }
    ], options);
    return {
        deputies,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-detailed-rating.ts

function useGetDetailedRating(params, options) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getRatingDetails",
        params
    ], options);
    return {
        ratingDetails: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-presented-fractions.ts

function useGetPresentedFractions(params, options) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getFractions",
        params
    ], options);
    return {
        fractions: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-rating.ts

function useGetRating(params, options) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getRating",
        params
    ], options);
    return {
        rating: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/get-assembly.ts

function useGetAssembly(params) {
    const { data: assembly , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "assembly.getById",
        {
            id: params.assembly_id
        }, 
    ]);
    return {
        assembly,
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/queries/index.ts








;// CONCATENATED MODULE: ./src/client/entities/assembly/api/mutations/rate.ts

function useRate(params) {
    const { assembly_id  } = params;
    const trpcContext = trpc/* trpc.useContext */.S.useContext();
    const { mutate , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        "assembly.vote"
    ], {
        async onSuccess () {
            await Promise.all([
                trpcContext.refetchQueries([
                    "assembly.getMyVote",
                    {
                        assembly_id
                    }, 
                ]),
                trpcContext.refetchQueries([
                    "assembly.getRating",
                    {
                        assembly_id
                    }, 
                ]),
                trpcContext.refetchQueries([
                    "assembly.getRatingDetails",
                    {
                        assembly_id
                    }, 
                ]), 
            ]);
        }
    });
    return {
        rate: (value)=>mutate({
                value,
                assembly_id
            }),
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/assembly/api/mutations/index.ts


;// CONCATENATED MODULE: ./src/client/entities/assembly/api/index.ts



// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./src/client/shared/ui-kit/image-with-fallback/index.ts + 1 modules
var image_with_fallback = __webpack_require__(2944);
// EXTERNAL MODULE: ./src/client/shared/ui-kit/icons/star/index.tsx
var star = __webpack_require__(552);
;// CONCATENATED MODULE: ./src/client/entities/assembly/ui/assembly-card.tsx



function AssemblyCard(props) {
    const { assembly , onClick  } = props;
    const dataset = [
        [
            "Депутаты",
            assembly.deputies_amount
        ],
        [
            "Фракции",
            assembly.fractions_amount
        ], 
    ];
    const imageSrc = `/assets/images/assemblies/${assembly.id}.png`;
    return /*#__PURE__*/ jsx_runtime_.jsx("button", {
        onClick: onClick,
        className: "bg-primary rounded-lg",
        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
            className: "bg-base grid grid-cols-1 sm:grid-cols-[120px_minmax(min-content,_1fr)] gap-x-7 border-primary border-4 rounded-lg p-4 gap-y-6 hover:-translate-x-2 hover:-translate-y-2 transition-transform h-full",
            children: [
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("section", {
                    className: "flex flex-col items-center self-start",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx(image_with_fallback/* ImageWithFallback */.J, {
                            src: imageSrc,
                            className: "sm:mb-4 rounded-md w-full h-40 object-cover bg-ghost-light",
                            width: "100%",
                            height: "160px",
                            fallbackSrc: "/assets/images/assembly-placeholder.png",
                            alt: `Фото здания ${assembly.name}`
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx(RatingBlock, {
                            className: "sm:flex hidden",
                            rating: assembly.rating
                        })
                    ]
                }),
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("section", {
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("h5", {
                            className: "font-semibold text-xl text-left mb-4",
                            children: assembly.name
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "grid grid-cols-2 content-start gap-y-3 justify-start gap-x-3",
                            children: dataset.map(([title, value])=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)(jsx_runtime_.Fragment, {
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h6", {
                                            className: "grid-col-1 text-left font-semibold",
                                            children: [
                                                title,
                                                ":"
                                            ]
                                        }),
                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                            className: "grid-col-2 text-left",
                                            children: value
                                        })
                                    ]
                                }))
                        })
                    ]
                }),
                /*#__PURE__*/ jsx_runtime_.jsx(RatingBlock, {
                    className: "sm:hidden flex",
                    rating: assembly.rating
                })
            ]
        })
    });
}
const RatingBlock = (props)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: `col-span-1 font-bold items-center gap-x-3 fill-primary text-primary ${props.className || ""}`,
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx(star/* StarIcon */.r, {}),
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                children: props.rating || "-"
            })
        ]
    });

;// CONCATENATED MODULE: ./src/client/entities/assembly/ui/index.ts


;// CONCATENATED MODULE: ./src/client/entities/assembly/lib.ts
function getImageOfAssembly(assemblyId) {
    return `/assets/images/assemblies/${assemblyId}.png`;
}
const IMAGE_PLACEHODER = "/assets/images/assembly-placeholder.png";
const publicLib = {
    getImageOfAssembly,
    IMAGE_PLACEHODER
};

;// CONCATENATED MODULE: ./src/client/entities/assembly/index.ts






/***/ }),

/***/ 2611:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "IR": () => (/* reexport */ DeputyCard),
  "NV": () => (/* reexport */ DeputyDetails),
  "Di": () => (/* reexport */ api_namespaceObject),
  "gf": () => (/* reexport */ publicLib)
});

// NAMESPACE OBJECT: ./src/client/entities/deputy/api/index.ts
var api_namespaceObject = {};
__webpack_require__.r(api_namespaceObject);
__webpack_require__.d(api_namespaceObject, {
  "useGetById": () => (useGetById),
  "useGetCurrentUserRate": () => (useGetCurrentUserRate),
  "useGetDetailedRating": () => (useGetDetailedRating),
  "useGetRating": () => (useGetRating),
  "useRate": () => (useRate)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./src/client/shared/ui-kit/image-with-fallback/index.ts + 1 modules
var image_with_fallback = __webpack_require__(2944);
// EXTERNAL MODULE: ./src/client/shared/ui-kit/icons/star/index.tsx
var star = __webpack_require__(552);
;// CONCATENATED MODULE: ./src/client/entities/deputy/lib.ts
function getImageOfDeputy(deputyId) {
    return `/assets/images/deputies/${deputyId}.jpg`;
}
const IMAGE_PLACEHOLDER = "/assets/images/deputy-placeholder.png";
const publicLib = {
    getImageOfDeputy,
    IMAGE_PLACEHOLDER
};

;// CONCATENATED MODULE: ./src/client/entities/deputy/ui/deputy-card.tsx




function DeputyCard(props) {
    const { onClick , deputy  } = props;
    const image_url = getImageOfDeputy(deputy.id);
    const dataset = [
        [
            "Партия",
            deputy.fraction_name
        ],
        [
            "Зак. собрание",
            deputy.assembly_name
        ],
        [
            "Округ",
            deputy.constituency_name
        ], 
    ];
    return /*#__PURE__*/ jsx_runtime_.jsx("button", {
        onClick: onClick,
        className: "rounded-lg bg-primary",
        children: /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
            className: "bg-base grid grid-cols-1 sm:grid-cols-[120px,_1fr] gap-x-7 border-primary border-4 rounded-lg p-4 gap-y-6 hover:-translate-x-2 hover:-translate-y-2 transition-transform h-full",
            children: [
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("section", {
                    className: "flex flex-col items-center self-start",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx(image_with_fallback/* ImageWithFallback */.J, {
                            src: image_url,
                            fallbackSrc: IMAGE_PLACEHOLDER,
                            className: "object-cover w-full h-40 rounded-md sm:mb-4 bg-ghost-light",
                            width: "100%",
                            height: "160px",
                            alt: `Фотография депутата ${deputy.name}`
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx(RatingBlock, {
                            className: "hidden sm:flex",
                            rating: deputy.rating
                        })
                    ]
                }),
                /*#__PURE__*/ (0,jsx_runtime_.jsxs)("section", {
                    className: "w-full grow",
                    children: [
                        /*#__PURE__*/ jsx_runtime_.jsx("h5", {
                            className: "mb-4 text-xl font-semibold text-left",
                            children: deputy.name
                        }),
                        /*#__PURE__*/ jsx_runtime_.jsx("div", {
                            className: "grid grid-cols-[1fr,_minmax(min-content,_max-content)] content-start gap-y-3 justify-start gap-x-3",
                            children: dataset.map(([title, value])=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)(jsx_runtime_.Fragment, {
                                    children: [
                                        /*#__PURE__*/ (0,jsx_runtime_.jsxs)("h6", {
                                            className: "font-semibold text-left grid-col-1",
                                            children: [
                                                title,
                                                ":"
                                            ]
                                        }),
                                        /*#__PURE__*/ jsx_runtime_.jsx("span", {
                                            className: "text-left grid-col-2",
                                            children: value
                                        })
                                    ]
                                }))
                        })
                    ]
                }),
                /*#__PURE__*/ jsx_runtime_.jsx(RatingBlock, {
                    className: "flex sm:hidden",
                    rating: deputy.rating
                })
            ]
        })
    });
}
const RatingBlock = (props)=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)("div", {
        className: `col-span-1 font-bold items-center gap-x-3 fill-primary text-primary ${props.className || ""}`,
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx(star/* StarIcon */.r, {}),
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                children: props.rating || "-"
            })
        ]
    });

// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
;// CONCATENATED MODULE: ./src/client/entities/deputy/ui/deputy-details.tsx


function DeputyDetails(props) {
    const { deputy  } = props;
    return /*#__PURE__*/ jsx_runtime_.jsx("div", {
        className: "grid grid-cols-[auto,_1fr] gap-x-4 gap-y-2",
        children: [
            [
                "Собрание",
                deputy.assembly_name
            ],
            [
                "Партия",
                deputy.fraction_name
            ],
            [
                "Округ",
                deputy.constituency_name
            ],
            [
                "Год рождения",
                deputy.birth_year
            ], 
        ].filter(([, value])=>!!value).map(([title, value])=>/*#__PURE__*/ (0,jsx_runtime_.jsxs)((external_react_default()).Fragment, {
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                        className: "text-primary font-semibold",
                        children: [
                            title,
                            ": "
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("p", {
                        className: "w-full",
                        children: value
                    })
                ]
            }, title))
    });
}

;// CONCATENATED MODULE: ./src/client/entities/deputy/ui/index.ts



// EXTERNAL MODULE: ./src/client/shared/trpc.ts
var trpc = __webpack_require__(3232);
;// CONCATENATED MODULE: ./src/client/entities/deputy/api/queries/get-rating.ts

function useGetRating(params, options) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "deputy.getRating",
        params
    ], options);
    return {
        rating: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/deputy/api/queries/get-detailed-rating.ts

function useGetDetailedRating(params, options) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "deputy.getRatingDetails",
        params
    ], options);
    return {
        ratingDetails: data,
        ...state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/deputy/api/queries/get-current-user-rate.ts

function useGetCurrentUserRate(params, options) {
    const { data: currentUserRate , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "deputy.getMyVote",
        params
    ], options);
    return {
        currentUserRate,
        ...state
    };
}
useGetCurrentUserRate.prefetch = function(ssgHelper, params) {
    return ssgHelper.prefetchQuery("deputy.getMyVote", params);
};

;// CONCATENATED MODULE: ./src/client/entities/deputy/api/queries/get-by-id.ts

const QUERY_NAME = "deputy.getById";
function useGetById(params) {
    const { data: deputy , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        QUERY_NAME,
        params
    ]);
    return {
        deputy,
        state
    };
}
useGetById.prefetch = function(ssgHelper, params) {
    return ssgHelper.prefetchQuery(QUERY_NAME, params);
};

;// CONCATENATED MODULE: ./src/client/entities/deputy/api/queries/index.ts





;// CONCATENATED MODULE: ./src/client/entities/deputy/api/mutations/rate.ts

function useRate(params) {
    const { deputy_id: deputy_id  } = params;
    const trpcContext = trpc/* trpc.useContext */.S.useContext();
    const { mutate , ...state } = trpc/* trpc.useMutation */.S.useMutation([
        "deputy.vote"
    ], {
        async onSuccess () {
            await Promise.all([
                trpcContext.refetchQueries([
                    "deputy.getMyVote",
                    {
                        deputy_id
                    }
                ]),
                trpcContext.refetchQueries([
                    "deputy.getRating",
                    {
                        deputy_id
                    }
                ]),
                trpcContext.refetchQueries([
                    "deputy.getRatingDetails",
                    {
                        deputy_id
                    }, 
                ]), 
            ]);
        }
    });
    return {
        rate: (value)=>mutate({
                deputy_id,
                value
            }),
        state
    };
}

;// CONCATENATED MODULE: ./src/client/entities/deputy/api/mutations/index.ts


;// CONCATENATED MODULE: ./src/client/entities/deputy/api/index.ts



;// CONCATENATED MODULE: ./src/client/entities/deputy/index.ts






/***/ }),

/***/ 7236:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "z": () => (/* binding */ Button)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const Button = (props)=>{
    const { children , onClick , className , type ="button"  } = props;
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("button", {
        type: type,
        onClick: onClick,
        className: "px-4 py-3 rounded-lg bg-primary text-base" + " " + className,
        children: children
    });
};


/***/ }),

/***/ 552:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "r": () => (/* binding */ StarIcon)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const StarIcon = ({ className , onMouseEnter , onMouseLeave  })=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("svg", {
        viewBox: "0 0 20 21",
        className: "w-5 h-[21px] " + className,
        onMouseEnter: onMouseEnter,
        onMouseLeave: onMouseLeave,
        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("path", {
            d: "M19.4607 9.57081C19.685 9.39576 19.8513 9.15157 19.9364 8.87247C20.0216 8.59337 20.0212 8.29335 19.9353 8.01449C19.8495 7.73563 19.6825 7.49191 19.4579 7.31749C19.2332 7.14308 18.962 7.04673 18.6824 7.04194L13.2521 6.82699C13.2254 6.82506 13.1998 6.81508 13.1784 6.79826C13.157 6.78143 13.1407 6.75848 13.1315 6.73216L11.255 1.42155C11.1607 1.15137 10.9895 0.918065 10.7645 0.753232C10.5395 0.5884 10.2715 0.5 9.99698 0.5C9.72243 0.5 9.45452 0.5884 9.2295 0.753232C9.00449 0.918065 8.83325 1.15137 8.73897 1.42155L6.86854 6.75113C6.8593 6.77744 6.84299 6.8004 6.82158 6.81722C6.80016 6.83405 6.77457 6.84403 6.74787 6.84596L1.31759 7.06091C1.038 7.0657 0.766843 7.16205 0.542147 7.33646C0.317451 7.51087 0.150483 7.7546 0.0646547 8.03346C-0.0211739 8.31232 -0.0215589 8.61233 0.0635534 8.89144C0.148666 9.17054 0.315008 9.41473 0.539255 9.58977L4.799 13.0986C4.82032 13.1161 4.83626 13.1399 4.84484 13.1669C4.85341 13.1938 4.85426 13.2228 4.84727 13.2503L3.3811 18.6937C3.30512 18.9709 3.31248 19.2659 3.40218 19.5385C3.49188 19.8112 3.65955 20.0482 3.8824 20.2175C4.10525 20.3867 4.37245 20.48 4.64765 20.4845C4.92285 20.489 5.1927 20.4045 5.42047 20.2426L9.92156 17.0815C9.94374 17.0655 9.97004 17.0569 9.99698 17.0569C10.0239 17.0569 10.0502 17.0655 10.0724 17.0815L14.5735 20.2426C14.7982 20.41 15.0671 20.5 15.3428 20.5C15.6185 20.5 15.8874 20.41 16.1121 20.2426C16.335 20.0749 16.5028 19.839 16.5925 19.5673C16.6822 19.2956 16.6893 19.0014 16.6129 18.7253L15.1346 13.2629C15.1268 13.2355 15.1272 13.2062 15.1359 13.1791C15.1445 13.1519 15.1609 13.1282 15.1829 13.1112L19.4607 9.57081Z",
            fill: "inherit"
        })
    });


/***/ }),

/***/ 2944:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "J": () => (/* reexport */ ImageWithFallback)
});

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./node_modules/.pnpm/next@12.2.5_react-dom@18.2.0_react@18.2.0__react@18.2.0/node_modules/next/image.js
var next_image = __webpack_require__(9563);
var image_default = /*#__PURE__*/__webpack_require__.n(next_image);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
;// CONCATENATED MODULE: ./src/client/shared/ui-kit/image-with-fallback/ui.tsx



function ImageWithFallback(props) {
    const { className , src , fallbackSrc , alt , ...restProps } = props;
    const [isInitialImageError, setIsInitialImageError] = external_react_default().useState(true);
    const handleError = (error)=>{
        if (isInitialImageError) {
            error.target.src = fallbackSrc;
            setIsInitialImageError(false);
        }
    };
    return /*#__PURE__*/ jsx_runtime_.jsx((image_default()), {
        ...restProps,
        src: src,
        className: className,
        alt: alt,
        onError: handleError
    });
}

;// CONCATENATED MODULE: ./src/client/shared/ui-kit/image-with-fallback/index.ts



/***/ }),

/***/ 6547:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ Loader)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);

const Loader = ({ className  })=>{
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
        className: "w-16 h-16 rounded-full border-r-primary border-8 animate-spin " + className,
        children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {})
    });
};


/***/ }),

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


/***/ })

};
;