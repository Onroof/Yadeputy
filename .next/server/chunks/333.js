"use strict";
exports.id = 333;
exports.ids = [333];
exports.modules = {

/***/ 5558:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "X": () => (/* binding */ Checkbox)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6689);
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);


const Checkbox = (props)=>{
    const { name , label , className  } = props;
    const [isChecked, setIsChecked] = react__WEBPACK_IMPORTED_MODULE_1___default().useState(false);
    return /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("label", {
        className: "cursor-pointer flex items-center" + " " + className,
        children: [
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("input", {
                name: name,
                className: "hidden",
                type: "checkbox",
                checked: isChecked,
                onChange: (event)=>setIsChecked(event.target.checked)
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                className: "w-5 h-5 shrink-0 rounded-s bg-ghost flex items-center justify-center",
                children: isChecked && /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("div", {
                    className: "w-2 h-2 rounded-s bg-primary"
                })
            }),
            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                className: "ml-2",
                children: label
            })
        ]
    });
};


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

/***/ 6333:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignUpForm": () => (/* binding */ SignUpForm),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6190);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(363);
/* harmony import */ var next_link__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_link__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var react_hook_form__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5641);
/* harmony import */ var _shared_enums__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(848);
/* harmony import */ var _ui_kit_button__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(7236);
/* harmony import */ var _ui_kit_checkbox__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5558);
/* harmony import */ var _ui_kit_input__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(438);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__, react_hook_form__WEBPACK_IMPORTED_MODULE_4__, _ui_kit_input__WEBPACK_IMPORTED_MODULE_8__]);
([_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__, react_hook_form__WEBPACK_IMPORTED_MODULE_4__, _ui_kit_input__WEBPACK_IMPORTED_MODULE_8__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);









const SignUpForm = ()=>{
    const setAuthUser = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__/* .useCurrentUser */ .xJ)((state)=>state.setAuthUser);
    const { signUp  } = _client_entities_current_user__WEBPACK_IMPORTED_MODULE_1__/* .currentUserApi.useSignUp */ .s$.useSignUp();
    const methods = (0,react_hook_form__WEBPACK_IMPORTED_MODULE_4__.useForm)({
        mode: "onChange"
    });
    const { handleSubmit  } = methods;
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_3__.useRouter)();
    const onSubmit = async (formData)=>{
        const user = await signUp({
            ...formData,
            kind: _shared_enums__WEBPACK_IMPORTED_MODULE_5__/* .UserKind.User */ .V.User
        });
        setAuthUser(user);
        await router.push("/");
        router.reload();
    };
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(react_hook_form__WEBPACK_IMPORTED_MODULE_4__.FormProvider, {
        ...methods,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("form", {
            onSubmit: handleSubmit(onSubmit),
            className: "flex flex-col col-start-1 col-end-2 self-center max-w-[440px] md:min-w-[440px]",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_input__WEBPACK_IMPORTED_MODULE_8__/* .Input */ .I, {
                    className: "mb-6 w-full",
                    name: "email",
                    type: "email",
                    label: "Email",
                    placeholder: "Ваш email"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_input__WEBPACK_IMPORTED_MODULE_8__/* .Input */ .I, {
                    className: "mb-6 w-full",
                    name: "password",
                    type: "password",
                    label: "Пароль",
                    placeholder: "Придумайте пароль"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_input__WEBPACK_IMPORTED_MODULE_8__/* .Input */ .I, {
                    className: "mb-6 w-full",
                    name: "repeat-password",
                    type: "password",
                    label: "Повторите пароль",
                    placeholder: "Повторите пароль"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_checkbox__WEBPACK_IMPORTED_MODULE_7__/* .Checkbox */ .X, {
                    name: "remember-me",
                    label: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                        children: [
                            "Я согласен с",
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                    className: "underline",
                                    children: "условиями использования данных"
                                })
                            }),
                            " ",
                            "и",
                            " ",
                            /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                                href: "/",
                                children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                    className: "underline",
                                    children: "политикой обработки данных"
                                })
                            })
                        ]
                    }),
                    className: "mb-6"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_button__WEBPACK_IMPORTED_MODULE_6__/* .Button */ .z, {
                    type: "submit",
                    className: "mb-5",
                    children: "Зарегистрироваться"
                }),
                /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("span", {
                    children: [
                        "Уже с нами?",
                        " ",
                        /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx((next_link__WEBPACK_IMPORTED_MODULE_2___default()), {
                            href: "/auth/sign-in",
                            children: /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx("span", {
                                className: "underline cursor-pointer",
                                children: "Войдите в аккаунт"
                            })
                        })
                    ]
                })
            ]
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SignUpForm);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;