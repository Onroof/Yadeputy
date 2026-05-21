"use strict";
exports.id = 86;
exports.ids = [86];
exports.modules = {

/***/ 4086:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SignInForm": () => (/* binding */ SignInForm),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(997);
/* harmony import */ var react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1853);
/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hook_form__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5641);
/* harmony import */ var _ui_kit_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(7236);
/* harmony import */ var _ui_kit_input__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(438);
/* harmony import */ var _client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6190);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([react_hook_form__WEBPACK_IMPORTED_MODULE_2__, _ui_kit_input__WEBPACK_IMPORTED_MODULE_4__, _client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__]);
([react_hook_form__WEBPACK_IMPORTED_MODULE_2__, _ui_kit_input__WEBPACK_IMPORTED_MODULE_4__, _client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);






const SignInForm = ()=>{
    const setAuthUser = (0,_client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__/* .useCurrentUser */ .xJ)((state)=>state.setAuthUser);
    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_1__.useRouter)();
    const methods = (0,react_hook_form__WEBPACK_IMPORTED_MODULE_2__.useForm)({
        mode: "onChange"
    });
    const { handleSubmit  } = methods;
    const { signIn  } = _client_entities_current_user__WEBPACK_IMPORTED_MODULE_5__/* .currentUserApi.useSignIn */ .s$.useSignIn();
    const onSubmit = async (formData)=>{
        try {
            const data = await signIn(formData);
            setAuthUser(data);
            router.reload();
        } catch  {
            console.error("Could not sign in");
        }
    };
    return /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(react_hook_form__WEBPACK_IMPORTED_MODULE_2__.FormProvider, {
        ...methods,
        children: /*#__PURE__*/ (0,react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxs)("form", {
            onSubmit: handleSubmit(onSubmit),
            className: " max-w-[440px] md:min-w-[440px] self-center col-start-1 col-end-2 ",
            children: [
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_input__WEBPACK_IMPORTED_MODULE_4__/* .Input */ .I, {
                    className: "w-full mb-6",
                    name: "email",
                    type: "email",
                    label: "Email",
                    placeholder: "Ваш email"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_input__WEBPACK_IMPORTED_MODULE_4__/* .Input */ .I, {
                    className: "w-full mb-6",
                    name: "password",
                    type: "password",
                    label: "Пароль",
                    placeholder: "Ваш пароль"
                }),
                /*#__PURE__*/ react_jsx_runtime__WEBPACK_IMPORTED_MODULE_0__.jsx(_ui_kit_button__WEBPACK_IMPORTED_MODULE_3__/* .Button */ .z, {
                    type: "submit",
                    children: "Войти"
                })
            ]
        })
    });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SignInForm);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ })

};
;