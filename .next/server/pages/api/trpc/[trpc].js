"use strict";
(() => {
var exports = {};
exports.id = 829;
exports.ids = [829];
exports.modules = {

/***/ 3524:
/***/ ((module) => {

module.exports = require("@prisma/client");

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

/***/ 9926:
/***/ ((module) => {

module.exports = import("zod");;

/***/ }),

/***/ 7310:
/***/ ((module) => {

module.exports = require("url");

/***/ }),

/***/ 747:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "m": () => (/* reexport */ Sex),
  "V": () => (/* reexport */ user_kind/* UserKind */.V)
});

// EXTERNAL MODULE: ./src/common/enums/user-kind.ts
var user_kind = __webpack_require__(68);
;// CONCATENATED MODULE: ./src/common/enums/sex.ts
var Sex;
(function(Sex) {
    Sex[Sex["Male"] = 0] = "Male";
    Sex[Sex["Female"] = 1] = "Female";
})(Sex || (Sex = {}));

;// CONCATENATED MODULE: ./src/common/enums/index.ts




/***/ }),

/***/ 68:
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

/***/ 2458:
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

/***/ 3379:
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

;// CONCATENATED MODULE: external "superjson"
const external_superjson_namespaceObject = require("superjson");
var external_superjson_default = /*#__PURE__*/__webpack_require__.n(external_superjson_namespaceObject);
;// CONCATENATED MODULE: ./src/common/utils/transformer.ts

const transformer = (external_superjson_default());

;// CONCATENATED MODULE: ./src/common/utils/index.ts





/***/ }),

/***/ 1188:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _trpc_server_adapters_next__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(2625);
/* harmony import */ var _server_db_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4258);
/* harmony import */ var _server_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6121);
/* harmony import */ var _server_router_context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6947);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_server_db_client__WEBPACK_IMPORTED_MODULE_1__, _server_router__WEBPACK_IMPORTED_MODULE_2__, _server_router_context__WEBPACK_IMPORTED_MODULE_3__]);
([_server_db_client__WEBPACK_IMPORTED_MODULE_1__, _server_router__WEBPACK_IMPORTED_MODULE_2__, _server_router_context__WEBPACK_IMPORTED_MODULE_3__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);
// src/pages/api/trpc/[trpc].ts




// export API handler
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ((0,_trpc_server_adapters_next__WEBPACK_IMPORTED_MODULE_0__.createNextApiHandler)({
    router: _server_router__WEBPACK_IMPORTED_MODULE_2__/* .appRouter */ .q,
    createContext: _server_router_context__WEBPACK_IMPORTED_MODULE_3__/* .createContext */ .kr,
    batching: {
        enabled: true
    },
    teardown: ()=>_server_db_client__WEBPACK_IMPORTED_MODULE_1__/* .prisma.$disconnect */ ._.$disconnect(),
    onError ({ error  }) {
        console.error("Error appeared:", error);
        if (error.code === "INTERNAL_SERVER_ERROR") {
        // send to bug reporting
        }
    }
}));

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 4258:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "_": () => (/* binding */ prisma)
/* harmony export */ });
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(3524);
/* harmony import */ var _prisma_client__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_prisma_client__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8859);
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

/***/ 4429:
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

/***/ 3543:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "a": () => (/* binding */ assemblyRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(6947);
/* harmony import */ var _common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4359);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(5378);
/* harmony import */ var _mappers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4429);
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

/***/ 6283:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "p": () => (/* binding */ bootstrapAuthModule)
/* harmony export */ });
/* harmony import */ var _common_services_env_config_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8969);
/* harmony import */ var _repositories__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(416);
/* harmony import */ var _services_auth__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(268);
/* harmony import */ var _services_hasher_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(4049);
/* harmony import */ var _services_session_tokens_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(654);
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

/***/ 416:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "C": () => (/* reexport */ TokensRepository),
  "m": () => (/* reexport */ UsersRepository)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 3 modules
var utils = __webpack_require__(3379);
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
var mappers = __webpack_require__(956);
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

/***/ 2287:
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
/* harmony import */ var _common_enums__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(747);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(2458);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6947);
/* harmony import */ var _common_mappers__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(956);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(5378);
/* harmony import */ var _users_mappers_user_mapper__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(4701);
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

/***/ 268:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "e": () => (/* reexport */ AuthService)
});

// EXTERNAL MODULE: ./src/server/modules/common/mappers/index.ts + 2 modules
var mappers = __webpack_require__(956);
// EXTERNAL MODULE: ./src/common/enums/user-kind.ts
var user_kind = __webpack_require__(68);
// EXTERNAL MODULE: ./src/common/utils/index.ts + 3 modules
var utils = __webpack_require__(3379);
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
var user_mapper = __webpack_require__(4701);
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

/***/ 4049:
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

/***/ 654:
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

/***/ 4359:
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

/***/ 956:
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
var user_kind = __webpack_require__(68);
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
var enums = __webpack_require__(747);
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

/***/ 8969:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "P": () => (/* binding */ EnvConfigService)
/* harmony export */ });
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(8859);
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

/***/ 4792:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Q": () => (/* binding */ assertAuthorized)
/* harmony export */ });
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6368);
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_server__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _jwt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(902);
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

/***/ 5378:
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
/* harmony import */ var _assign_authorized__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(4792);
/* harmony import */ var _jwt__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(902);
/* harmony import */ var _password__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(7699);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_assign_authorized__WEBPACK_IMPORTED_MODULE_0__, _jwt__WEBPACK_IMPORTED_MODULE_1__, _password__WEBPACK_IMPORTED_MODULE_2__]);
([_assign_authorized__WEBPACK_IMPORTED_MODULE_0__, _jwt__WEBPACK_IMPORTED_MODULE_1__, _password__WEBPACK_IMPORTED_MODULE_2__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);




__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 902:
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
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8859);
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

/***/ 7699:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "G": () => (/* binding */ verifyPassword),
/* harmony export */   "h": () => (/* binding */ encodePassword)
/* harmony export */ });
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(7096);
/* harmony import */ var bcrypt__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(bcrypt__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _env_server_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(8859);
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

/***/ 6156:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "J": () => (/* binding */ bootstrapDeputiesModule)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 3 modules
var utils = __webpack_require__(3379);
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

/***/ 5230:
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

/***/ 4550:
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

/***/ 6291:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "V": () => (/* binding */ deputiesRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2458);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6947);
/* harmony import */ var _common_mappers_assemblies_mapper__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(4359);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(5378);
/* harmony import */ var _mappers__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4550);
/* harmony import */ var _mappers_comments__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(5230);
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

/***/ 301:
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {


// EXPORTS
__webpack_require__.d(__webpack_exports__, {
  "U": () => (/* binding */ bootstrapUsersModule)
});

// EXTERNAL MODULE: ./src/common/utils/index.ts + 3 modules
var utils = __webpack_require__(3379);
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

/***/ 4701:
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
var mappers = __webpack_require__(956);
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

/***/ 5557:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ userRouter)
/* harmony export */ });
/* harmony import */ var zod__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(9926);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2458);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(3379);
/* harmony import */ var _router_context__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6947);
/* harmony import */ var _mappers_user_mapper__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(4701);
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

/***/ 6947:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "kr": () => (/* binding */ createContext),
/* harmony export */   "p7": () => (/* binding */ createRouter)
/* harmony export */ });
/* unused harmony export createContextInner */
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6368);
/* harmony import */ var _trpc_server__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_trpc_server__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _db_client__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(4258);
/* harmony import */ var _modules_auth_bootstrap__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(6283);
/* harmony import */ var _modules_deputies_bootstrap__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(6156);
/* harmony import */ var _modules_users_bootstrap__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(301);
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

/***/ 6121:
/***/ ((module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "q": () => (/* binding */ appRouter)
/* harmony export */ });
/* harmony import */ var _context__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6947);
/* harmony import */ var _common_routes__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(2458);
/* harmony import */ var _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(2287);
/* harmony import */ var _common_utils__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(3379);
/* harmony import */ var _modules_users_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(5557);
/* harmony import */ var _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(6291);
/* harmony import */ var _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(3543);
var __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_context__WEBPACK_IMPORTED_MODULE_0__, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__, _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__]);
([_context__WEBPACK_IMPORTED_MODULE_0__, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__, _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__] = __webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__);







const appRouter = (0,_context__WEBPACK_IMPORTED_MODULE_0__/* .createRouter */ .p7)().transformer(_common_utils__WEBPACK_IMPORTED_MODULE_3__/* .transformer */ .l4).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Auth.root */ .Z.Auth.root, _modules_auth_router__WEBPACK_IMPORTED_MODULE_2__/* .authRouter */ .m).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.User.root */ .Z.User.root, _modules_users_router__WEBPACK_IMPORTED_MODULE_4__/* .userRouter */ .O).merge(_common_routes__WEBPACK_IMPORTED_MODULE_1__/* .Routes.Deputy.root */ .Z.Deputy.root, _modules_deputies_router__WEBPACK_IMPORTED_MODULE_5__/* .deputiesRouter */ .V).merge("assembly.", _modules_assemblies_router__WEBPACK_IMPORTED_MODULE_6__/* .assemblyRouter */ .a);

__webpack_async_result__();
} catch(e) { __webpack_async_result__(e); } });

/***/ }),

/***/ 1705:
/***/ ((__webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ env),
/* harmony export */   "o": () => (/* binding */ formatErrors)
/* harmony export */ });
/* harmony import */ var _schema_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6131);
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

/***/ 6131:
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

/***/ 8859:
/***/ ((__webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.a(__webpack_module__, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "O": () => (/* binding */ env)
/* harmony export */ });
/* harmony import */ var _schema_mjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(6131);
/* harmony import */ var _client_mjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(1705);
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

// load runtime
var __webpack_require__ = require("../../../webpack-api-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, [625], () => (__webpack_exec__(1188)));
module.exports = __webpack_exports__;

})();