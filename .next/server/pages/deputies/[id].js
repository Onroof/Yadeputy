"use strict";
(() => {
var exports = {};
exports.id = 321;
exports.ids = [321];
exports.modules = {

/***/ 7815:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

// ESM COMPAT FLAG
__webpack_require__.r(__webpack_exports__);

// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "useGetCommentsOfAssembly": () => (/* reexport */ useGetCommentsOfAssembly),
  "useGetCommentsOfDeputy": () => (/* reexport */ useGetCommentsOfDeputy)
});

// EXTERNAL MODULE: ./src/client/shared/trpc.ts
var trpc = __webpack_require__(3232);
;// CONCATENATED MODULE: ./src/client/entities/comment/api/get-comments-of-deputy.ts

const QUERY_NAME = "deputy.getComments";
function useGetCommentsOfDeputy(params, options) {
    const { data: comments , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        "deputy.getComments",
        params
    ], options);
    return {
        comments: comments,
        state
    };
}
useGetCommentsOfDeputy.prefetch = function(ssgHelper, params) {
    return ssgHelper.prefetchQuery(QUERY_NAME, params);
};

;// CONCATENATED MODULE: ./src/client/entities/comment/api/get-comments-of-assembly.ts

const get_comments_of_assembly_QUERY_NAME = "assembly.getComments";
function useGetCommentsOfAssembly(params) {
    const { data , ...state } = trpc/* trpc.useQuery */.S.useQuery([
        get_comments_of_assembly_QUERY_NAME,
        params
    ]);
    return {
        comments: data,
        state
    };
}
useGetCommentsOfAssembly.prefetch = function(ssgHelper, params) {
    return ssgHelper.prefetchQuery(get_comments_of_assembly_QUERY_NAME, params);
};

;// CONCATENATED MODULE: ./src/client/entities/comment/api/index.ts




/***/ }),

/***/ 9251:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "p8": () => (/* reexport */ CommentCard),
  "h5": () => (/* reexport */ NewCommentField),
  "SZ": () => (/* reexport */ api)
});

// UNUSED EXPORTS: model

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
;// CONCATENATED MODULE: ./src/client/entities/comment/lib.ts
const ESCAPE_MAP = new Map().set("&", "&amp;").set("<", "&lt;").set(">", "&gt;").set('"', "&quot;").set("'", "&#x27;").set("/", "&#x2F;");
const ESCAPE_REVERSE_MAP = new Map(Array.from(ESCAPE_MAP.entries()).map(([key, value])=>[
        value,
        key
    ]));
function escapeComment(comment) {
    let escaped_comment = "";
    for (const letter of comment){
        if (ESCAPE_MAP.has(letter)) {
            escaped_comment += ESCAPE_MAP.get(letter);
            continue;
        }
        escaped_comment += letter;
    }
    return escaped_comment;
}
function unescapeComment(comment) {
    let unescaped_comment = "";
    let currentCharSet = null;
    for (const letter of comment){
        if (letter === "&") {
            currentCharSet = letter;
            continue;
        }
        if (letter === ";") {
            currentCharSet += letter;
            const originalChar = ESCAPE_REVERSE_MAP.get(currentCharSet);
            currentCharSet = null;
            unescaped_comment += originalChar;
            continue;
        }
        if (currentCharSet === null) {
            unescaped_comment += letter;
            continue;
        }
        currentCharSet += letter;
    }
    return unescaped_comment;
}
function formatDate(date) {
    return `${date.getDate()}.${date.getMonth()}.${date.getFullYear()}`;
}

;// CONCATENATED MODULE: ./src/client/entities/comment/ui/comment.tsx


function CommentCard(props) {
    const { comment  } = props;
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
        className: "border-ghost border-2 rounded-xl p-6 w-full h-fit",
        children: [
            /*#__PURE__*/ (0,jsx_runtime_.jsxs)("header", {
                className: "flex justify-between mb-3",
                children: [
                    /*#__PURE__*/ (0,jsx_runtime_.jsxs)("p", {
                        className: "text-l text-primary font-semibold",
                        children: [
                            "От: ",
                            comment.author_name
                        ]
                    }),
                    /*#__PURE__*/ jsx_runtime_.jsx("p", {
                        className: "text-l text-primary font-semibold",
                        children: formatDate(comment.created_at)
                    })
                ]
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                children: unescapeComment(comment.message)
            })
        ]
    }, comment.id);
}

// EXTERNAL MODULE: ./src/client/shared/ui-kit/button/index.tsx
var ui_kit_button = __webpack_require__(7236);
// EXTERNAL MODULE: external "react"
var external_react_ = __webpack_require__(6689);
var external_react_default = /*#__PURE__*/__webpack_require__.n(external_react_);
;// CONCATENATED MODULE: ./src/client/entities/comment/ui/new-comment-field.tsx




function NewCommentField(props) {
    const { className , onSubmit  } = props;
    const [message, setMessage] = external_react_default().useState("");
    const handleSubmit = ()=>{
        onSubmit(escapeComment(message));
    };
    return /*#__PURE__*/ (0,jsx_runtime_.jsxs)("article", {
        className: [
            "p-6 bg-ghost rounded-xl",
            className
        ].join(" "),
        children: [
            /*#__PURE__*/ jsx_runtime_.jsx("p", {
                className: "text-l mb-3",
                children: "Ваш комментарий: "
            }),
            /*#__PURE__*/ jsx_runtime_.jsx("textarea", {
                onChange: (event)=>setMessage(event.target.value),
                value: message,
                // eslint-disable-next-line @typescript-eslint/ban-ts-comment
                // @ts-ignore
                resize: "vertical",
                placeholder: "Введите комментарий",
                className: "w-full rounded-xl min-h-[100px] p-4"
            }),
            /*#__PURE__*/ jsx_runtime_.jsx(ui_kit_button/* Button */.z, {
                onClick: handleSubmit,
                children: "Отправить"
            })
        ]
    });
}

;// CONCATENATED MODULE: ./src/client/entities/comment/ui/index.ts



// EXTERNAL MODULE: ./src/client/entities/comment/api/index.ts + 2 modules
var api = __webpack_require__(7815);
;// CONCATENATED MODULE: ./src/client/entities/comment/index.ts





/***/ }),

/***/ 1656:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "u": () => (/* reexport */ LeaveCommentBlock)
});

// UNUSED EXPORTS: LeaveCommentTarget

// EXTERNAL MODULE: external "react/jsx-runtime"
var jsx_runtime_ = __webpack_require__(997);
// EXTERNAL MODULE: ./src/client/shared/trpc.ts
var trpc = __webpack_require__(3232);
// EXTERNAL MODULE: ./src/client/entities/comment/index.ts + 4 modules
var comment = __webpack_require__(9251);
;// CONCATENATED MODULE: ./src/client/features/leave-comment/enums.ts
var Target;
(function(Target) {
    Target["deputy"] = "deputy";
    Target["assembly"] = "assembly";
})(Target || (Target = {}));

;// CONCATENATED MODULE: ./src/client/features/leave-comment/constants.ts

const TARGET_MUTATION_NAME_MAP = new Map().set(Target.deputy, "deputy.leaveComment").set(Target.assembly, "assembly.leaveComment");
const TARGET_QUERY_NAME_MAP = new Map().set(Target.deputy, "deputy.getComments").set(Target.assembly, "assembly.getComments");
const TARGET_ID_NAME_MAP = new Map().set(Target.deputy, "deputy_id").set(Target.assembly, "assembly_id");

;// CONCATENATED MODULE: ./src/client/features/leave-comment/ui.tsx





function LeaveCommentBlock(props) {
    const { target , targetId , onSubmitted  } = props;
    const trpcContext = trpc/* trpc.useContext */.S.useContext();
    const queryName = TARGET_QUERY_NAME_MAP.get(target);
    const mutationName = TARGET_MUTATION_NAME_MAP.get(target);
    const targetIdName = TARGET_ID_NAME_MAP.get(target);
    const { mutate: leaveComment  } = trpc/* trpc.useMutation */.S.useMutation([
        mutationName
    ], {
        onSuccess () {
            trpcContext.invalidateQueries([
                queryName,
                {
                    [targetIdName]: targetId
                }, 
            ]);
        }
    });
    const onSubmit = (message)=>{
        leaveComment({
            [targetIdName]: targetId,
            message: message
        });
        onSubmitted?.();
    };
    return /*#__PURE__*/ jsx_runtime_.jsx(comment/* NewCommentField */.h5, {
        onSubmit: onSubmit
    });
}
LeaveCommentBlock.Target = Target;

;// CONCATENATED MODULE: ./src/client/features/leave-comment/index.ts




/***/ }),

/***/ 2054:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "h": () => (/* binding */ Header)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _ui_kit_button__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(7236);
/* harmony import */ var _ui_kit_title__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5490);



function Header(props) {
    const { title , onButtonClick , buttonLabel  } = props;
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("header", {
        className: "w-full flex sm:flex-row flex-col gap-y-3 justify-between mb-3",
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_2__/* .Title */ .D, {
                level: "3",
                children: title
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_button__WEBPACK_IMPORTED_MODULE_1__/* .Button */ .z, {
                onClick: onButtonClick,
                children: buttonLabel
            })
        ]
    });
}


/***/ }),

/***/ 3821:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "E": () => (/* binding */ TARGET_LEAVE_COMMENT_TARGET_MAP),
/* harmony export */   "S": () => (/* binding */ TARGET_COMMENTS_QUERY_MAP)
/* harmony export */ });
/* harmony import */ var _client_entities_comment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9251);
/* harmony import */ var _client_features_leave_comment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1656);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(8246);



const TARGET_LEAVE_COMMENT_TARGET_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Assembly */ .V.Assembly, _client_features_leave_comment__WEBPACK_IMPORTED_MODULE_1__/* .LeaveCommentBlock.Target.assembly */ .u.Target.assembly).set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Deputy */ .V.Deputy, _client_features_leave_comment__WEBPACK_IMPORTED_MODULE_1__/* .LeaveCommentBlock.Target.deputy */ .u.Target.deputy);
const TARGET_COMMENTS_QUERY_MAP = new Map().set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Deputy */ .V.Deputy, (targetId)=>_client_entities_comment__WEBPACK_IMPORTED_MODULE_0__/* .commentApi.useGetCommentsOfDeputy */ .SZ.useGetCommentsOfDeputy({
        deputy_id: targetId
    })).set(_enums__WEBPACK_IMPORTED_MODULE_2__/* .Target.Assembly */ .V.Assembly, (targetId)=>_client_entities_comment__WEBPACK_IMPORTED_MODULE_0__/* .commentApi.useGetCommentsOfAssembly */ .SZ.useGetCommentsOfAssembly({
        assembly_id: targetId
    }));


/***/ }),

/***/ 8246:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "G": () => (/* binding */ View),
/* harmony export */   "V": () => (/* binding */ Target)
/* harmony export */ });
var View;
(function(View) {
    View[View["AllComments"] = 0] = "AllComments";
    View[View["NewComment"] = 1] = "NewComment";
    View[View["Loading"] = 2] = "Loading";
})(View || (View = {}));
var Target;
(function(Target) {
    Target[Target["Assembly"] = 0] = "Assembly";
    Target[Target["Deputy"] = 1] = "Deputy";
})(Target || (Target = {}));


/***/ }),

/***/ 7801:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "H": () => (/* reexport safe */ _ui__WEBPACK_IMPORTED_MODULE_0__.H)
/* harmony export */ });
/* harmony import */ var _ui__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(96);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_ui__WEBPACK_IMPORTED_MODULE_0__]);
_ui__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];


__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 96:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "H": () => (/* binding */ Comments)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _client_features_leave_comment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(1656);
/* harmony import */ var _enums__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(8246);
/* harmony import */ var _components_header__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2054);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6190);
/* harmony import */ var _ui_kit_loader__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(6547);
/* harmony import */ var _client_entities_comment__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(9251);
/* harmony import */ var _constants__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(3821);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__]);
_client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];









function Comments(props) {
    const { className , target , targetId  } = props;
    const user = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__/* .useCurrentUser */ .xJ)((state)=>state.user);
    const [view, setView] = react__WEBPACK_IMPORTED_MODULE_1___default().useState(_enums__WEBPACK_IMPORTED_MODULE_3__/* .View.AllComments */ .G.AllComments);
    const { comments , state  } = _constants__WEBPACK_IMPORTED_MODULE_8__/* .TARGET_COMMENTS_QUERY_MAP.get */ .S.get(target)?.(targetId) || {
        state: {}
    };
    react__WEBPACK_IMPORTED_MODULE_1___default().useEffect(()=>{
        if (state.isLoading) {
            setView(_enums__WEBPACK_IMPORTED_MODULE_3__/* .View.Loading */ .G.Loading);
        }
    }, [
        state.isLoading
    ]);
    function goToNewCommentView() {
        if (!user) {
            return;
        }
        setView(_enums__WEBPACK_IMPORTED_MODULE_3__/* .View.NewComment */ .G.NewComment);
    }
    function goToAllCommentsView() {
        setView(_enums__WEBPACK_IMPORTED_MODULE_3__/* .View.AllComments */ .G.AllComments);
    }
    switch(view){
        case _enums__WEBPACK_IMPORTED_MODULE_3__/* .View.NewComment */ .G.NewComment:
            {
                return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                    className: className,
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_header__WEBPACK_IMPORTED_MODULE_4__/* .Header */ .h, {
                            title: "Комментарии",
                            onButtonClick: goToAllCommentsView,
                            buttonLabel: "Отменить"
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_features_leave_comment__WEBPACK_IMPORTED_MODULE_2__/* .LeaveCommentBlock */ .u, {
                            target: _constants__WEBPACK_IMPORTED_MODULE_8__/* .TARGET_LEAVE_COMMENT_TARGET_MAP.get */ .E.get(target),
                            targetId: targetId,
                            onSubmitted: goToAllCommentsView
                        })
                    ]
                });
            }
        case _enums__WEBPACK_IMPORTED_MODULE_3__/* .View.Loading */ .G.Loading:
            {
                return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                    className: className,
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_header__WEBPACK_IMPORTED_MODULE_4__/* .Header */ .h, {
                            title: "Комментарии",
                            onButtonClick: goToAllCommentsView,
                            buttonLabel: "Оставить комментарий"
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                            className: "w-full h-full flex justify-center items-center",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_loader__WEBPACK_IMPORTED_MODULE_6__/* .Loader */ .a, {})
                        })
                    ]
                });
            }
        case _enums__WEBPACK_IMPORTED_MODULE_3__/* .View.AllComments */ .G.AllComments:
            {
                if (comments?.length) {
                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                        className: className,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_header__WEBPACK_IMPORTED_MODULE_4__/* .Header */ .h, {
                                title: "Комментарии",
                                onButtonClick: goToNewCommentView,
                                buttonLabel: "Оставить комментарий"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                                className: "w-full h-full flex justify-center items-center flex-col gap-6",
                                children: comments.map((comment)=>/*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_comment__WEBPACK_IMPORTED_MODULE_7__/* .CommentCard */ .p8, {
                                        comment: comment
                                    }, comment.id))
                            })
                        ]
                    });
                } else {
                    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                        className: className,
                        children: [
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_components_header__WEBPACK_IMPORTED_MODULE_4__/* .Header */ .h, {
                                title: "Комментарии",
                                onButtonClick: goToNewCommentView,
                                buttonLabel: "Оставить комментарий"
                            }),
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("main", {
                                className: "w-full h-full flex justify-center items-center",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    children: "Комментарии не найдены"
                                })
                            })
                        ]
                    });
                }
            }
    }
}
Comments.Target = _enums__WEBPACK_IMPORTED_MODULE_3__/* .Target */ .V;

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 2877:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__),
/* harmony export */   "getServerSideProps": () => (/* binding */ getServerSideProps)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _trpc_react_ssg__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(3414);
/* harmony import */ var _trpc_react_ssg__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_trpc_react_ssg__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6102);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(3524);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(2036);
/* harmony import */ var _ui_kit_title__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5490);
/* harmony import */ var _server_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(691);
/* harmony import */ var _server_router_context__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(130);
/* harmony import */ var _ui_kit_image_with_fallback__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(2944);
/* harmony import */ var _client_widgets_comments__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(7801);
/* harmony import */ var _client_entities_comment_api__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(7815);
/* harmony import */ var _client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(2611);
/* harmony import */ var _client_widgets_rating__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(6883);
/* harmony import */ var _ui_kit_loader__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(6547);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__, _server_router__WEBPACK_IMPORTED_MODULE_7__, _server_router_context__WEBPACK_IMPORTED_MODULE_8__, _client_widgets_comments__WEBPACK_IMPORTED_MODULE_10__, _client_widgets_rating__WEBPACK_IMPORTED_MODULE_13__]);
([_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__, _server_router__WEBPACK_IMPORTED_MODULE_7__, _server_router_context__WEBPACK_IMPORTED_MODULE_8__, _client_widgets_comments__WEBPACK_IMPORTED_MODULE_10__, _client_widgets_rating__WEBPACK_IMPORTED_MODULE_13__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);















const DeputiesPage = (props)=>{
    const { deputyId  } = props;
    const { deputy , state  } = _client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__/* .deputyApi.useGetById */ .Di.useGetById({
        id: deputyId
    });
    if (!deputy || state.isLoading) {
        return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__/* .DefaultLayout */ .H, {
            prefferedView: _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__/* .DefaultLayout.View.WithSignUpOffer */ .H.View.WithSignUpOffer,
            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("section", {
                className: "flex flex-grow justify-center items-center w-full",
                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_loader__WEBPACK_IMPORTED_MODULE_14__/* .Loader */ .a, {})
            })
        });
    }
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__/* .DefaultLayout */ .H, {
        prefferedView: _client_shared_layouts_default__WEBPACK_IMPORTED_MODULE_5__/* .DefaultLayout.View.WithSignUpOffer */ .H.View.WithSignUpOffer,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
            className: "grid grid-cols-1 md:grid-cols-[auto,_1fr] grid-rows-[auto,_1fr] w-full pt-10 gap-y-12 gap-x-16",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_6__/* .Title */ .D, {
                    level: "2",
                    className: "col-span-full",
                    children: deputy?.name
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("aside", {
                    className: "md:w-52 md:col-start-1 md:col-end-2 md:block grid-cols-[repeat(2,_auto)] gap-x-10",
                    children: [
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "relative mb-8 w-full h-fit",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_image_with_fallback__WEBPACK_IMPORTED_MODULE_9__/* .ImageWithFallback */ .J, {
                                layout: "responsive",
                                width: "100%",
                                height: "100%",
                                src: _client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__/* .deputyLib.getImageOfDeputy */ .gf.getImageOfDeputy(deputy.id),
                                fallbackSrc: _client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__/* .deputyLib.IMAGE_PLACEHOLDER */ .gf.IMAGE_PLACEHOLDER,
                                alt: `Изображение депутата ${deputy.name}`,
                                className: "w-20 h-auto rounded-lg md:w-full"
                            })
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_rating__WEBPACK_IMPORTED_MODULE_13__/* .Rating */ .i, {
                            target: _client_widgets_rating__WEBPACK_IMPORTED_MODULE_13__/* .Rating.Target.Deputy */ .i.Target.Deputy,
                            targetId: deputy.id
                        })
                    ]
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("article", {
                    className: "md:col-start-2 md:col-end-3 grid gap-6 grid-cols-[repeat(auto-fit,_minmax(min(100%,_400px),_max-content))] h-fit",
                    children: [
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                            className: "p-6 rounded-xl bg-ghost",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_6__/* .Title */ .D, {
                                    level: "3",
                                    className: "mb-3",
                                    children: "Информация о депутате"
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__/* .DeputyDetails */ .NV, {
                                    deputy: deputy
                                })
                            ]
                        }),
                        /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("section", {
                            className: "p-6 rounded-xl bg-ghost",
                            children: [
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_title__WEBPACK_IMPORTED_MODULE_6__/* .Title */ .D, {
                                    level: "3",
                                    className: "mb-3",
                                    children: "Биография"
                                }),
                                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("p", {
                                    className: "leading-6",
                                    children: deputy.bio
                                })
                            ]
                        }),
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                            className: "col-span-full mt-8",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_client_widgets_comments__WEBPACK_IMPORTED_MODULE_10__/* .Comments */ .H, {
                                targetId: deputy.id,
                                target: _client_widgets_comments__WEBPACK_IMPORTED_MODULE_10__/* .Comments.Target.Deputy */ .H.Target.Deputy
                            })
                        })
                    ]
                })
            ]
        })
    });
};
const getServerSideProps = async (ctx)=>{
    const prisma = new _prisma_client__WEBPACK_IMPORTED_MODULE_4__.PrismaClient();
    const id = ctx.params?.id;
    if (!id) {
        return {
            redirect: {
                destination: "/404",
                permanent: false
            }
        };
    }
    const deputy = await prisma?.deputy.findFirst({
        where: {
            id
        }
    });
    if (!deputy) {
        return {
            redirect: {
                destination: "/404",
                permanent: false
            }
        };
    }
    const ssg = (0,_trpc_react_ssg__WEBPACK_IMPORTED_MODULE_1__.createSSGHelpers)({
        ctx: await (0,_server_router_context__WEBPACK_IMPORTED_MODULE_8__/* .createContext */ .kr)(ctx),
        router: _server_router__WEBPACK_IMPORTED_MODULE_7__/* .appRouter */ .q,
        transformer: _common_utils__WEBPACK_IMPORTED_MODULE_3__/* .transformer */ .l4
    });
    await Promise.all([
        // eslint-disable-next-line @typescript-eslint/ban-ts-comment
        // @ts-ignore
        ssg.prefetchQuery("auth.getUser", {}),
        _client_entities_deputy__WEBPACK_IMPORTED_MODULE_12__/* .deputyApi.useGetById.prefetch */ .Di.useGetById.prefetch(ssg, {
            id
        }),
        ssg.prefetchQuery("deputy.getMyVote", {
            deputy_id: id
        }),
        ssg.prefetchQuery("deputy.getRatingDetails", {
            deputy_id: id
        }),
        ssg.prefetchQuery("deputy.getRating", {
            deputy_id: id
        }),
        _client_entities_comment_api__WEBPACK_IMPORTED_MODULE_11__.useGetCommentsOfDeputy.prefetch(ssg, {
            deputy_id: id
        }), 
    ]);
    return {
        props: {
            deputyId: id,
            trpcState: ssg.dehydrate()
        }
    };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DeputiesPage);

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
var __webpack_exports__ = __webpack_require__.X(0, [554,46,363,563,190,36,295,316,374], () => (__webpack_exec__(2877)));
module.exports = __webpack_exports__;

})();