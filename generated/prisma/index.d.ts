
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model InterviewSession
 * 
 */
export type InterviewSession = $Result.DefaultSelection<Prisma.$InterviewSessionPayload>
/**
 * Model Question
 * 
 */
export type Question = $Result.DefaultSelection<Prisma.$QuestionPayload>
/**
 * Model Answer
 * 
 */
export type Answer = $Result.DefaultSelection<Prisma.$AnswerPayload>
/**
 * Model AnswerEvaluation
 * 
 */
export type AnswerEvaluation = $Result.DefaultSelection<Prisma.$AnswerEvaluationPayload>
/**
 * Model SessionEvaluation
 * 
 */
export type SessionEvaluation = $Result.DefaultSelection<Prisma.$SessionEvaluationPayload>
/**
 * Model Role
 * 
 */
export type Role = $Result.DefaultSelection<Prisma.$RolePayload>

/**
 * Enums
 */
export namespace $Enums {
  export const ExperienceLevel: {
  JUNIOR: 'JUNIOR',
  MID: 'MID',
  SENIOR: 'SENIOR'
};

export type ExperienceLevel = (typeof ExperienceLevel)[keyof typeof ExperienceLevel]


export const Verdict: {
  POOR: 'POOR',
  AVERAGE: 'AVERAGE',
  GOOD: 'GOOD',
  EXCELLENT: 'EXCELLENT'
};

export type Verdict = (typeof Verdict)[keyof typeof Verdict]

}

export type ExperienceLevel = $Enums.ExperienceLevel

export const ExperienceLevel: typeof $Enums.ExperienceLevel

export type Verdict = $Enums.Verdict

export const Verdict: typeof $Enums.Verdict

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient({
 *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
 * })
 * // Fetch zero or more InterviewSessions
 * const interviewSessions = await prisma.interviewSession.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient({
   *   adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL })
   * })
   * // Fetch zero or more InterviewSessions
   * const interviewSessions = await prisma.interviewSession.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/orm/prisma-client/queries/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.interviewSession`: Exposes CRUD operations for the **InterviewSession** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more InterviewSessions
    * const interviewSessions = await prisma.interviewSession.findMany()
    * ```
    */
  get interviewSession(): Prisma.InterviewSessionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.question`: Exposes CRUD operations for the **Question** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Questions
    * const questions = await prisma.question.findMany()
    * ```
    */
  get question(): Prisma.QuestionDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.answer`: Exposes CRUD operations for the **Answer** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Answers
    * const answers = await prisma.answer.findMany()
    * ```
    */
  get answer(): Prisma.AnswerDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.answerEvaluation`: Exposes CRUD operations for the **AnswerEvaluation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more AnswerEvaluations
    * const answerEvaluations = await prisma.answerEvaluation.findMany()
    * ```
    */
  get answerEvaluation(): Prisma.AnswerEvaluationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sessionEvaluation`: Exposes CRUD operations for the **SessionEvaluation** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SessionEvaluations
    * const sessionEvaluations = await prisma.sessionEvaluation.findMany()
    * ```
    */
  get sessionEvaluation(): Prisma.SessionEvaluationDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.role`: Exposes CRUD operations for the **Role** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Roles
    * const roles = await prisma.role.findMany()
    * ```
    */
  get role(): Prisma.RoleDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.6.0
   * Query Engine version: 75cbdc1eb7150937890ad5465d861175c6624711
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    InterviewSession: 'InterviewSession',
    Question: 'Question',
    Answer: 'Answer',
    AnswerEvaluation: 'AnswerEvaluation',
    SessionEvaluation: 'SessionEvaluation',
    Role: 'Role'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "interviewSession" | "question" | "answer" | "answerEvaluation" | "sessionEvaluation" | "role"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      InterviewSession: {
        payload: Prisma.$InterviewSessionPayload<ExtArgs>
        fields: Prisma.InterviewSessionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.InterviewSessionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.InterviewSessionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          findFirst: {
            args: Prisma.InterviewSessionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.InterviewSessionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          findMany: {
            args: Prisma.InterviewSessionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>[]
          }
          create: {
            args: Prisma.InterviewSessionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          createMany: {
            args: Prisma.InterviewSessionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.InterviewSessionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>[]
          }
          delete: {
            args: Prisma.InterviewSessionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          update: {
            args: Prisma.InterviewSessionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          deleteMany: {
            args: Prisma.InterviewSessionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.InterviewSessionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.InterviewSessionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>[]
          }
          upsert: {
            args: Prisma.InterviewSessionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$InterviewSessionPayload>
          }
          aggregate: {
            args: Prisma.InterviewSessionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateInterviewSession>
          }
          groupBy: {
            args: Prisma.InterviewSessionGroupByArgs<ExtArgs>
            result: $Utils.Optional<InterviewSessionGroupByOutputType>[]
          }
          count: {
            args: Prisma.InterviewSessionCountArgs<ExtArgs>
            result: $Utils.Optional<InterviewSessionCountAggregateOutputType> | number
          }
        }
      }
      Question: {
        payload: Prisma.$QuestionPayload<ExtArgs>
        fields: Prisma.QuestionFieldRefs
        operations: {
          findUnique: {
            args: Prisma.QuestionFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.QuestionFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          findFirst: {
            args: Prisma.QuestionFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.QuestionFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          findMany: {
            args: Prisma.QuestionFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>[]
          }
          create: {
            args: Prisma.QuestionCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          createMany: {
            args: Prisma.QuestionCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.QuestionCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>[]
          }
          delete: {
            args: Prisma.QuestionDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          update: {
            args: Prisma.QuestionUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          deleteMany: {
            args: Prisma.QuestionDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.QuestionUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.QuestionUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>[]
          }
          upsert: {
            args: Prisma.QuestionUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$QuestionPayload>
          }
          aggregate: {
            args: Prisma.QuestionAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateQuestion>
          }
          groupBy: {
            args: Prisma.QuestionGroupByArgs<ExtArgs>
            result: $Utils.Optional<QuestionGroupByOutputType>[]
          }
          count: {
            args: Prisma.QuestionCountArgs<ExtArgs>
            result: $Utils.Optional<QuestionCountAggregateOutputType> | number
          }
        }
      }
      Answer: {
        payload: Prisma.$AnswerPayload<ExtArgs>
        fields: Prisma.AnswerFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnswerFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnswerFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          findFirst: {
            args: Prisma.AnswerFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnswerFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          findMany: {
            args: Prisma.AnswerFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>[]
          }
          create: {
            args: Prisma.AnswerCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          createMany: {
            args: Prisma.AnswerCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnswerCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>[]
          }
          delete: {
            args: Prisma.AnswerDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          update: {
            args: Prisma.AnswerUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          deleteMany: {
            args: Prisma.AnswerDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnswerUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnswerUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>[]
          }
          upsert: {
            args: Prisma.AnswerUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerPayload>
          }
          aggregate: {
            args: Prisma.AnswerAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnswer>
          }
          groupBy: {
            args: Prisma.AnswerGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnswerGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnswerCountArgs<ExtArgs>
            result: $Utils.Optional<AnswerCountAggregateOutputType> | number
          }
        }
      }
      AnswerEvaluation: {
        payload: Prisma.$AnswerEvaluationPayload<ExtArgs>
        fields: Prisma.AnswerEvaluationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AnswerEvaluationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AnswerEvaluationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          findFirst: {
            args: Prisma.AnswerEvaluationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AnswerEvaluationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          findMany: {
            args: Prisma.AnswerEvaluationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>[]
          }
          create: {
            args: Prisma.AnswerEvaluationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          createMany: {
            args: Prisma.AnswerEvaluationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AnswerEvaluationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>[]
          }
          delete: {
            args: Prisma.AnswerEvaluationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          update: {
            args: Prisma.AnswerEvaluationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          deleteMany: {
            args: Prisma.AnswerEvaluationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AnswerEvaluationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.AnswerEvaluationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>[]
          }
          upsert: {
            args: Prisma.AnswerEvaluationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AnswerEvaluationPayload>
          }
          aggregate: {
            args: Prisma.AnswerEvaluationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAnswerEvaluation>
          }
          groupBy: {
            args: Prisma.AnswerEvaluationGroupByArgs<ExtArgs>
            result: $Utils.Optional<AnswerEvaluationGroupByOutputType>[]
          }
          count: {
            args: Prisma.AnswerEvaluationCountArgs<ExtArgs>
            result: $Utils.Optional<AnswerEvaluationCountAggregateOutputType> | number
          }
        }
      }
      SessionEvaluation: {
        payload: Prisma.$SessionEvaluationPayload<ExtArgs>
        fields: Prisma.SessionEvaluationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SessionEvaluationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SessionEvaluationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          findFirst: {
            args: Prisma.SessionEvaluationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SessionEvaluationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          findMany: {
            args: Prisma.SessionEvaluationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>[]
          }
          create: {
            args: Prisma.SessionEvaluationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          createMany: {
            args: Prisma.SessionEvaluationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SessionEvaluationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>[]
          }
          delete: {
            args: Prisma.SessionEvaluationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          update: {
            args: Prisma.SessionEvaluationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          deleteMany: {
            args: Prisma.SessionEvaluationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SessionEvaluationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.SessionEvaluationUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>[]
          }
          upsert: {
            args: Prisma.SessionEvaluationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SessionEvaluationPayload>
          }
          aggregate: {
            args: Prisma.SessionEvaluationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSessionEvaluation>
          }
          groupBy: {
            args: Prisma.SessionEvaluationGroupByArgs<ExtArgs>
            result: $Utils.Optional<SessionEvaluationGroupByOutputType>[]
          }
          count: {
            args: Prisma.SessionEvaluationCountArgs<ExtArgs>
            result: $Utils.Optional<SessionEvaluationCountAggregateOutputType> | number
          }
        }
      }
      Role: {
        payload: Prisma.$RolePayload<ExtArgs>
        fields: Prisma.RoleFieldRefs
        operations: {
          findUnique: {
            args: Prisma.RoleFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.RoleFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findFirst: {
            args: Prisma.RoleFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.RoleFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          findMany: {
            args: Prisma.RoleFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          create: {
            args: Prisma.RoleCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          createMany: {
            args: Prisma.RoleCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.RoleCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          delete: {
            args: Prisma.RoleDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          update: {
            args: Prisma.RoleUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          deleteMany: {
            args: Prisma.RoleDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.RoleUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.RoleUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>[]
          }
          upsert: {
            args: Prisma.RoleUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$RolePayload>
          }
          aggregate: {
            args: Prisma.RoleAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateRole>
          }
          groupBy: {
            args: Prisma.RoleGroupByArgs<ExtArgs>
            result: $Utils.Optional<RoleGroupByOutputType>[]
          }
          count: {
            args: Prisma.RoleCountArgs<ExtArgs>
            result: $Utils.Optional<RoleCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    interviewSession?: InterviewSessionOmit
    question?: QuestionOmit
    answer?: AnswerOmit
    answerEvaluation?: AnswerEvaluationOmit
    sessionEvaluation?: SessionEvaluationOmit
    role?: RoleOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type InterviewSessionCountOutputType
   */

  export type InterviewSessionCountOutputType = {
    answers: number
  }

  export type InterviewSessionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    answers?: boolean | InterviewSessionCountOutputTypeCountAnswersArgs
  }

  // Custom InputTypes
  /**
   * InterviewSessionCountOutputType without action
   */
  export type InterviewSessionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSessionCountOutputType
     */
    select?: InterviewSessionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * InterviewSessionCountOutputType without action
   */
  export type InterviewSessionCountOutputTypeCountAnswersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerWhereInput
  }


  /**
   * Count Type QuestionCountOutputType
   */

  export type QuestionCountOutputType = {
    answers: number
    followUps: number
    followUpOf: number
  }

  export type QuestionCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    answers?: boolean | QuestionCountOutputTypeCountAnswersArgs
    followUps?: boolean | QuestionCountOutputTypeCountFollowUpsArgs
    followUpOf?: boolean | QuestionCountOutputTypeCountFollowUpOfArgs
  }

  // Custom InputTypes
  /**
   * QuestionCountOutputType without action
   */
  export type QuestionCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the QuestionCountOutputType
     */
    select?: QuestionCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * QuestionCountOutputType without action
   */
  export type QuestionCountOutputTypeCountAnswersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerWhereInput
  }

  /**
   * QuestionCountOutputType without action
   */
  export type QuestionCountOutputTypeCountFollowUpsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QuestionWhereInput
  }

  /**
   * QuestionCountOutputType without action
   */
  export type QuestionCountOutputTypeCountFollowUpOfArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QuestionWhereInput
  }


  /**
   * Count Type RoleCountOutputType
   */

  export type RoleCountOutputType = {
    sessions: number
    questions: number
  }

  export type RoleCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | RoleCountOutputTypeCountSessionsArgs
    questions?: boolean | RoleCountOutputTypeCountQuestionsArgs
  }

  // Custom InputTypes
  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RoleCountOutputType
     */
    select?: RoleCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountSessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewSessionWhereInput
  }

  /**
   * RoleCountOutputType without action
   */
  export type RoleCountOutputTypeCountQuestionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QuestionWhereInput
  }


  /**
   * Models
   */

  /**
   * Model InterviewSession
   */

  export type AggregateInterviewSession = {
    _count: InterviewSessionCountAggregateOutputType | null
    _avg: InterviewSessionAvgAggregateOutputType | null
    _sum: InterviewSessionSumAggregateOutputType | null
    _min: InterviewSessionMinAggregateOutputType | null
    _max: InterviewSessionMaxAggregateOutputType | null
  }

  export type InterviewSessionAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type InterviewSessionSumAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type InterviewSessionMinAggregateOutputType = {
    id: number | null
    candidateName: string | null
    roleId: number | null
    level: $Enums.ExperienceLevel | null
    meetingLink: string | null
    startedAt: Date | null
    endedAt: Date | null
    createdAt: Date | null
  }

  export type InterviewSessionMaxAggregateOutputType = {
    id: number | null
    candidateName: string | null
    roleId: number | null
    level: $Enums.ExperienceLevel | null
    meetingLink: string | null
    startedAt: Date | null
    endedAt: Date | null
    createdAt: Date | null
  }

  export type InterviewSessionCountAggregateOutputType = {
    id: number
    candidateName: number
    roleId: number
    level: number
    meetingLink: number
    startedAt: number
    endedAt: number
    createdAt: number
    _all: number
  }


  export type InterviewSessionAvgAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type InterviewSessionSumAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type InterviewSessionMinAggregateInputType = {
    id?: true
    candidateName?: true
    roleId?: true
    level?: true
    meetingLink?: true
    startedAt?: true
    endedAt?: true
    createdAt?: true
  }

  export type InterviewSessionMaxAggregateInputType = {
    id?: true
    candidateName?: true
    roleId?: true
    level?: true
    meetingLink?: true
    startedAt?: true
    endedAt?: true
    createdAt?: true
  }

  export type InterviewSessionCountAggregateInputType = {
    id?: true
    candidateName?: true
    roleId?: true
    level?: true
    meetingLink?: true
    startedAt?: true
    endedAt?: true
    createdAt?: true
    _all?: true
  }

  export type InterviewSessionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewSession to aggregate.
     */
    where?: InterviewSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewSessions to fetch.
     */
    orderBy?: InterviewSessionOrderByWithRelationInput | InterviewSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: InterviewSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned InterviewSessions
    **/
    _count?: true | InterviewSessionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: InterviewSessionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: InterviewSessionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: InterviewSessionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: InterviewSessionMaxAggregateInputType
  }

  export type GetInterviewSessionAggregateType<T extends InterviewSessionAggregateArgs> = {
        [P in keyof T & keyof AggregateInterviewSession]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateInterviewSession[P]>
      : GetScalarType<T[P], AggregateInterviewSession[P]>
  }




  export type InterviewSessionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: InterviewSessionWhereInput
    orderBy?: InterviewSessionOrderByWithAggregationInput | InterviewSessionOrderByWithAggregationInput[]
    by: InterviewSessionScalarFieldEnum[] | InterviewSessionScalarFieldEnum
    having?: InterviewSessionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: InterviewSessionCountAggregateInputType | true
    _avg?: InterviewSessionAvgAggregateInputType
    _sum?: InterviewSessionSumAggregateInputType
    _min?: InterviewSessionMinAggregateInputType
    _max?: InterviewSessionMaxAggregateInputType
  }

  export type InterviewSessionGroupByOutputType = {
    id: number
    candidateName: string
    roleId: number
    level: $Enums.ExperienceLevel
    meetingLink: string | null
    startedAt: Date
    endedAt: Date | null
    createdAt: Date
    _count: InterviewSessionCountAggregateOutputType | null
    _avg: InterviewSessionAvgAggregateOutputType | null
    _sum: InterviewSessionSumAggregateOutputType | null
    _min: InterviewSessionMinAggregateOutputType | null
    _max: InterviewSessionMaxAggregateOutputType | null
  }

  type GetInterviewSessionGroupByPayload<T extends InterviewSessionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<InterviewSessionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof InterviewSessionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InterviewSessionGroupByOutputType[P]>
            : GetScalarType<T[P], InterviewSessionGroupByOutputType[P]>
        }
      >
    >


  export type InterviewSessionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidateName?: boolean
    roleId?: boolean
    level?: boolean
    meetingLink?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
    answers?: boolean | InterviewSession$answersArgs<ExtArgs>
    finalEvaluation?: boolean | InterviewSession$finalEvaluationArgs<ExtArgs>
    _count?: boolean | InterviewSessionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewSession"]>

  export type InterviewSessionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidateName?: boolean
    roleId?: boolean
    level?: boolean
    meetingLink?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewSession"]>

  export type InterviewSessionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    candidateName?: boolean
    roleId?: boolean
    level?: boolean
    meetingLink?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["interviewSession"]>

  export type InterviewSessionSelectScalar = {
    id?: boolean
    candidateName?: boolean
    roleId?: boolean
    level?: boolean
    meetingLink?: boolean
    startedAt?: boolean
    endedAt?: boolean
    createdAt?: boolean
  }

  export type InterviewSessionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "candidateName" | "roleId" | "level" | "meetingLink" | "startedAt" | "endedAt" | "createdAt", ExtArgs["result"]["interviewSession"]>
  export type InterviewSessionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
    answers?: boolean | InterviewSession$answersArgs<ExtArgs>
    finalEvaluation?: boolean | InterviewSession$finalEvaluationArgs<ExtArgs>
    _count?: boolean | InterviewSessionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type InterviewSessionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type InterviewSessionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }

  export type $InterviewSessionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "InterviewSession"
    objects: {
      role: Prisma.$RolePayload<ExtArgs>
      answers: Prisma.$AnswerPayload<ExtArgs>[]
      finalEvaluation: Prisma.$SessionEvaluationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      candidateName: string
      roleId: number
      level: $Enums.ExperienceLevel
      meetingLink: string | null
      startedAt: Date
      endedAt: Date | null
      createdAt: Date
    }, ExtArgs["result"]["interviewSession"]>
    composites: {}
  }

  type InterviewSessionGetPayload<S extends boolean | null | undefined | InterviewSessionDefaultArgs> = $Result.GetResult<Prisma.$InterviewSessionPayload, S>

  type InterviewSessionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<InterviewSessionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: InterviewSessionCountAggregateInputType | true
    }

  export interface InterviewSessionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['InterviewSession'], meta: { name: 'InterviewSession' } }
    /**
     * Find zero or one InterviewSession that matches the filter.
     * @param {InterviewSessionFindUniqueArgs} args - Arguments to find a InterviewSession
     * @example
     * // Get one InterviewSession
     * const interviewSession = await prisma.interviewSession.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InterviewSessionFindUniqueArgs>(args: SelectSubset<T, InterviewSessionFindUniqueArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one InterviewSession that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InterviewSessionFindUniqueOrThrowArgs} args - Arguments to find a InterviewSession
     * @example
     * // Get one InterviewSession
     * const interviewSession = await prisma.interviewSession.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InterviewSessionFindUniqueOrThrowArgs>(args: SelectSubset<T, InterviewSessionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewSession that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionFindFirstArgs} args - Arguments to find a InterviewSession
     * @example
     * // Get one InterviewSession
     * const interviewSession = await prisma.interviewSession.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InterviewSessionFindFirstArgs>(args?: SelectSubset<T, InterviewSessionFindFirstArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first InterviewSession that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionFindFirstOrThrowArgs} args - Arguments to find a InterviewSession
     * @example
     * // Get one InterviewSession
     * const interviewSession = await prisma.interviewSession.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InterviewSessionFindFirstOrThrowArgs>(args?: SelectSubset<T, InterviewSessionFindFirstOrThrowArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more InterviewSessions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all InterviewSessions
     * const interviewSessions = await prisma.interviewSession.findMany()
     * 
     * // Get first 10 InterviewSessions
     * const interviewSessions = await prisma.interviewSession.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const interviewSessionWithIdOnly = await prisma.interviewSession.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends InterviewSessionFindManyArgs>(args?: SelectSubset<T, InterviewSessionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a InterviewSession.
     * @param {InterviewSessionCreateArgs} args - Arguments to create a InterviewSession.
     * @example
     * // Create one InterviewSession
     * const InterviewSession = await prisma.interviewSession.create({
     *   data: {
     *     // ... data to create a InterviewSession
     *   }
     * })
     * 
     */
    create<T extends InterviewSessionCreateArgs>(args: SelectSubset<T, InterviewSessionCreateArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many InterviewSessions.
     * @param {InterviewSessionCreateManyArgs} args - Arguments to create many InterviewSessions.
     * @example
     * // Create many InterviewSessions
     * const interviewSession = await prisma.interviewSession.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends InterviewSessionCreateManyArgs>(args?: SelectSubset<T, InterviewSessionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many InterviewSessions and returns the data saved in the database.
     * @param {InterviewSessionCreateManyAndReturnArgs} args - Arguments to create many InterviewSessions.
     * @example
     * // Create many InterviewSessions
     * const interviewSession = await prisma.interviewSession.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many InterviewSessions and only return the `id`
     * const interviewSessionWithIdOnly = await prisma.interviewSession.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends InterviewSessionCreateManyAndReturnArgs>(args?: SelectSubset<T, InterviewSessionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a InterviewSession.
     * @param {InterviewSessionDeleteArgs} args - Arguments to delete one InterviewSession.
     * @example
     * // Delete one InterviewSession
     * const InterviewSession = await prisma.interviewSession.delete({
     *   where: {
     *     // ... filter to delete one InterviewSession
     *   }
     * })
     * 
     */
    delete<T extends InterviewSessionDeleteArgs>(args: SelectSubset<T, InterviewSessionDeleteArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one InterviewSession.
     * @param {InterviewSessionUpdateArgs} args - Arguments to update one InterviewSession.
     * @example
     * // Update one InterviewSession
     * const interviewSession = await prisma.interviewSession.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends InterviewSessionUpdateArgs>(args: SelectSubset<T, InterviewSessionUpdateArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more InterviewSessions.
     * @param {InterviewSessionDeleteManyArgs} args - Arguments to filter InterviewSessions to delete.
     * @example
     * // Delete a few InterviewSessions
     * const { count } = await prisma.interviewSession.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends InterviewSessionDeleteManyArgs>(args?: SelectSubset<T, InterviewSessionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many InterviewSessions
     * const interviewSession = await prisma.interviewSession.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends InterviewSessionUpdateManyArgs>(args: SelectSubset<T, InterviewSessionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more InterviewSessions and returns the data updated in the database.
     * @param {InterviewSessionUpdateManyAndReturnArgs} args - Arguments to update many InterviewSessions.
     * @example
     * // Update many InterviewSessions
     * const interviewSession = await prisma.interviewSession.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more InterviewSessions and only return the `id`
     * const interviewSessionWithIdOnly = await prisma.interviewSession.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends InterviewSessionUpdateManyAndReturnArgs>(args: SelectSubset<T, InterviewSessionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one InterviewSession.
     * @param {InterviewSessionUpsertArgs} args - Arguments to update or create a InterviewSession.
     * @example
     * // Update or create a InterviewSession
     * const interviewSession = await prisma.interviewSession.upsert({
     *   create: {
     *     // ... data to create a InterviewSession
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the InterviewSession we want to update
     *   }
     * })
     */
    upsert<T extends InterviewSessionUpsertArgs>(args: SelectSubset<T, InterviewSessionUpsertArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of InterviewSessions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionCountArgs} args - Arguments to filter InterviewSessions to count.
     * @example
     * // Count the number of InterviewSessions
     * const count = await prisma.interviewSession.count({
     *   where: {
     *     // ... the filter for the InterviewSessions we want to count
     *   }
     * })
    **/
    count<T extends InterviewSessionCountArgs>(
      args?: Subset<T, InterviewSessionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], InterviewSessionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a InterviewSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends InterviewSessionAggregateArgs>(args: Subset<T, InterviewSessionAggregateArgs>): Prisma.PrismaPromise<GetInterviewSessionAggregateType<T>>

    /**
     * Group by InterviewSession.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InterviewSessionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends InterviewSessionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InterviewSessionGroupByArgs['orderBy'] }
        : { orderBy?: InterviewSessionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, InterviewSessionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInterviewSessionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the InterviewSession model
   */
  readonly fields: InterviewSessionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for InterviewSession.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InterviewSessionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    answers<T extends InterviewSession$answersArgs<ExtArgs> = {}>(args?: Subset<T, InterviewSession$answersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    finalEvaluation<T extends InterviewSession$finalEvaluationArgs<ExtArgs> = {}>(args?: Subset<T, InterviewSession$finalEvaluationArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the InterviewSession model
   */
  interface InterviewSessionFieldRefs {
    readonly id: FieldRef<"InterviewSession", 'Int'>
    readonly candidateName: FieldRef<"InterviewSession", 'String'>
    readonly roleId: FieldRef<"InterviewSession", 'Int'>
    readonly level: FieldRef<"InterviewSession", 'ExperienceLevel'>
    readonly meetingLink: FieldRef<"InterviewSession", 'String'>
    readonly startedAt: FieldRef<"InterviewSession", 'DateTime'>
    readonly endedAt: FieldRef<"InterviewSession", 'DateTime'>
    readonly createdAt: FieldRef<"InterviewSession", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * InterviewSession findUnique
   */
  export type InterviewSessionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewSession to fetch.
     */
    where: InterviewSessionWhereUniqueInput
  }

  /**
   * InterviewSession findUniqueOrThrow
   */
  export type InterviewSessionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewSession to fetch.
     */
    where: InterviewSessionWhereUniqueInput
  }

  /**
   * InterviewSession findFirst
   */
  export type InterviewSessionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewSession to fetch.
     */
    where?: InterviewSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewSessions to fetch.
     */
    orderBy?: InterviewSessionOrderByWithRelationInput | InterviewSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewSessions.
     */
    cursor?: InterviewSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewSessions.
     */
    distinct?: InterviewSessionScalarFieldEnum | InterviewSessionScalarFieldEnum[]
  }

  /**
   * InterviewSession findFirstOrThrow
   */
  export type InterviewSessionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewSession to fetch.
     */
    where?: InterviewSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewSessions to fetch.
     */
    orderBy?: InterviewSessionOrderByWithRelationInput | InterviewSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for InterviewSessions.
     */
    cursor?: InterviewSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewSessions.
     */
    distinct?: InterviewSessionScalarFieldEnum | InterviewSessionScalarFieldEnum[]
  }

  /**
   * InterviewSession findMany
   */
  export type InterviewSessionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter, which InterviewSessions to fetch.
     */
    where?: InterviewSessionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of InterviewSessions to fetch.
     */
    orderBy?: InterviewSessionOrderByWithRelationInput | InterviewSessionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing InterviewSessions.
     */
    cursor?: InterviewSessionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` InterviewSessions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` InterviewSessions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of InterviewSessions.
     */
    distinct?: InterviewSessionScalarFieldEnum | InterviewSessionScalarFieldEnum[]
  }

  /**
   * InterviewSession create
   */
  export type InterviewSessionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * The data needed to create a InterviewSession.
     */
    data: XOR<InterviewSessionCreateInput, InterviewSessionUncheckedCreateInput>
  }

  /**
   * InterviewSession createMany
   */
  export type InterviewSessionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many InterviewSessions.
     */
    data: InterviewSessionCreateManyInput | InterviewSessionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * InterviewSession createManyAndReturn
   */
  export type InterviewSessionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * The data used to create many InterviewSessions.
     */
    data: InterviewSessionCreateManyInput | InterviewSessionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewSession update
   */
  export type InterviewSessionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * The data needed to update a InterviewSession.
     */
    data: XOR<InterviewSessionUpdateInput, InterviewSessionUncheckedUpdateInput>
    /**
     * Choose, which InterviewSession to update.
     */
    where: InterviewSessionWhereUniqueInput
  }

  /**
   * InterviewSession updateMany
   */
  export type InterviewSessionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update InterviewSessions.
     */
    data: XOR<InterviewSessionUpdateManyMutationInput, InterviewSessionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewSessions to update
     */
    where?: InterviewSessionWhereInput
    /**
     * Limit how many InterviewSessions to update.
     */
    limit?: number
  }

  /**
   * InterviewSession updateManyAndReturn
   */
  export type InterviewSessionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * The data used to update InterviewSessions.
     */
    data: XOR<InterviewSessionUpdateManyMutationInput, InterviewSessionUncheckedUpdateManyInput>
    /**
     * Filter which InterviewSessions to update
     */
    where?: InterviewSessionWhereInput
    /**
     * Limit how many InterviewSessions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * InterviewSession upsert
   */
  export type InterviewSessionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * The filter to search for the InterviewSession to update in case it exists.
     */
    where: InterviewSessionWhereUniqueInput
    /**
     * In case the InterviewSession found by the `where` argument doesn't exist, create a new InterviewSession with this data.
     */
    create: XOR<InterviewSessionCreateInput, InterviewSessionUncheckedCreateInput>
    /**
     * In case the InterviewSession was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InterviewSessionUpdateInput, InterviewSessionUncheckedUpdateInput>
  }

  /**
   * InterviewSession delete
   */
  export type InterviewSessionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    /**
     * Filter which InterviewSession to delete.
     */
    where: InterviewSessionWhereUniqueInput
  }

  /**
   * InterviewSession deleteMany
   */
  export type InterviewSessionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which InterviewSessions to delete
     */
    where?: InterviewSessionWhereInput
    /**
     * Limit how many InterviewSessions to delete.
     */
    limit?: number
  }

  /**
   * InterviewSession.answers
   */
  export type InterviewSession$answersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    where?: AnswerWhereInput
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    cursor?: AnswerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnswerScalarFieldEnum | AnswerScalarFieldEnum[]
  }

  /**
   * InterviewSession.finalEvaluation
   */
  export type InterviewSession$finalEvaluationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    where?: SessionEvaluationWhereInput
  }

  /**
   * InterviewSession without action
   */
  export type InterviewSessionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
  }


  /**
   * Model Question
   */

  export type AggregateQuestion = {
    _count: QuestionCountAggregateOutputType | null
    _avg: QuestionAvgAggregateOutputType | null
    _sum: QuestionSumAggregateOutputType | null
    _min: QuestionMinAggregateOutputType | null
    _max: QuestionMaxAggregateOutputType | null
  }

  export type QuestionAvgAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type QuestionSumAggregateOutputType = {
    id: number | null
    roleId: number | null
  }

  export type QuestionMinAggregateOutputType = {
    id: number | null
    roleId: number | null
    level: $Enums.ExperienceLevel | null
    text: string | null
    createdAt: Date | null
  }

  export type QuestionMaxAggregateOutputType = {
    id: number | null
    roleId: number | null
    level: $Enums.ExperienceLevel | null
    text: string | null
    createdAt: Date | null
  }

  export type QuestionCountAggregateOutputType = {
    id: number
    roleId: number
    level: number
    text: number
    createdAt: number
    _all: number
  }


  export type QuestionAvgAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type QuestionSumAggregateInputType = {
    id?: true
    roleId?: true
  }

  export type QuestionMinAggregateInputType = {
    id?: true
    roleId?: true
    level?: true
    text?: true
    createdAt?: true
  }

  export type QuestionMaxAggregateInputType = {
    id?: true
    roleId?: true
    level?: true
    text?: true
    createdAt?: true
  }

  export type QuestionCountAggregateInputType = {
    id?: true
    roleId?: true
    level?: true
    text?: true
    createdAt?: true
    _all?: true
  }

  export type QuestionAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Question to aggregate.
     */
    where?: QuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Questions to fetch.
     */
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: QuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Questions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Questions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Questions
    **/
    _count?: true | QuestionCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: QuestionAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: QuestionSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: QuestionMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: QuestionMaxAggregateInputType
  }

  export type GetQuestionAggregateType<T extends QuestionAggregateArgs> = {
        [P in keyof T & keyof AggregateQuestion]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateQuestion[P]>
      : GetScalarType<T[P], AggregateQuestion[P]>
  }




  export type QuestionGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: QuestionWhereInput
    orderBy?: QuestionOrderByWithAggregationInput | QuestionOrderByWithAggregationInput[]
    by: QuestionScalarFieldEnum[] | QuestionScalarFieldEnum
    having?: QuestionScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: QuestionCountAggregateInputType | true
    _avg?: QuestionAvgAggregateInputType
    _sum?: QuestionSumAggregateInputType
    _min?: QuestionMinAggregateInputType
    _max?: QuestionMaxAggregateInputType
  }

  export type QuestionGroupByOutputType = {
    id: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt: Date
    _count: QuestionCountAggregateOutputType | null
    _avg: QuestionAvgAggregateOutputType | null
    _sum: QuestionSumAggregateOutputType | null
    _min: QuestionMinAggregateOutputType | null
    _max: QuestionMaxAggregateOutputType | null
  }

  type GetQuestionGroupByPayload<T extends QuestionGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<QuestionGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof QuestionGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], QuestionGroupByOutputType[P]>
            : GetScalarType<T[P], QuestionGroupByOutputType[P]>
        }
      >
    >


  export type QuestionSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roleId?: boolean
    level?: boolean
    text?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
    answers?: boolean | Question$answersArgs<ExtArgs>
    followUps?: boolean | Question$followUpsArgs<ExtArgs>
    followUpOf?: boolean | Question$followUpOfArgs<ExtArgs>
    _count?: boolean | QuestionCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["question"]>

  export type QuestionSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roleId?: boolean
    level?: boolean
    text?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["question"]>

  export type QuestionSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    roleId?: boolean
    level?: boolean
    text?: boolean
    createdAt?: boolean
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["question"]>

  export type QuestionSelectScalar = {
    id?: boolean
    roleId?: boolean
    level?: boolean
    text?: boolean
    createdAt?: boolean
  }

  export type QuestionOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "roleId" | "level" | "text" | "createdAt", ExtArgs["result"]["question"]>
  export type QuestionInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
    answers?: boolean | Question$answersArgs<ExtArgs>
    followUps?: boolean | Question$followUpsArgs<ExtArgs>
    followUpOf?: boolean | Question$followUpOfArgs<ExtArgs>
    _count?: boolean | QuestionCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type QuestionIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }
  export type QuestionIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    role?: boolean | RoleDefaultArgs<ExtArgs>
  }

  export type $QuestionPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Question"
    objects: {
      role: Prisma.$RolePayload<ExtArgs>
      answers: Prisma.$AnswerPayload<ExtArgs>[]
      followUps: Prisma.$QuestionPayload<ExtArgs>[]
      followUpOf: Prisma.$QuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      roleId: number
      level: $Enums.ExperienceLevel
      text: string
      createdAt: Date
    }, ExtArgs["result"]["question"]>
    composites: {}
  }

  type QuestionGetPayload<S extends boolean | null | undefined | QuestionDefaultArgs> = $Result.GetResult<Prisma.$QuestionPayload, S>

  type QuestionCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<QuestionFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: QuestionCountAggregateInputType | true
    }

  export interface QuestionDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Question'], meta: { name: 'Question' } }
    /**
     * Find zero or one Question that matches the filter.
     * @param {QuestionFindUniqueArgs} args - Arguments to find a Question
     * @example
     * // Get one Question
     * const question = await prisma.question.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends QuestionFindUniqueArgs>(args: SelectSubset<T, QuestionFindUniqueArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Question that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {QuestionFindUniqueOrThrowArgs} args - Arguments to find a Question
     * @example
     * // Get one Question
     * const question = await prisma.question.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends QuestionFindUniqueOrThrowArgs>(args: SelectSubset<T, QuestionFindUniqueOrThrowArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Question that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionFindFirstArgs} args - Arguments to find a Question
     * @example
     * // Get one Question
     * const question = await prisma.question.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends QuestionFindFirstArgs>(args?: SelectSubset<T, QuestionFindFirstArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Question that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionFindFirstOrThrowArgs} args - Arguments to find a Question
     * @example
     * // Get one Question
     * const question = await prisma.question.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends QuestionFindFirstOrThrowArgs>(args?: SelectSubset<T, QuestionFindFirstOrThrowArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Questions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Questions
     * const questions = await prisma.question.findMany()
     * 
     * // Get first 10 Questions
     * const questions = await prisma.question.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const questionWithIdOnly = await prisma.question.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends QuestionFindManyArgs>(args?: SelectSubset<T, QuestionFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Question.
     * @param {QuestionCreateArgs} args - Arguments to create a Question.
     * @example
     * // Create one Question
     * const Question = await prisma.question.create({
     *   data: {
     *     // ... data to create a Question
     *   }
     * })
     * 
     */
    create<T extends QuestionCreateArgs>(args: SelectSubset<T, QuestionCreateArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Questions.
     * @param {QuestionCreateManyArgs} args - Arguments to create many Questions.
     * @example
     * // Create many Questions
     * const question = await prisma.question.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends QuestionCreateManyArgs>(args?: SelectSubset<T, QuestionCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Questions and returns the data saved in the database.
     * @param {QuestionCreateManyAndReturnArgs} args - Arguments to create many Questions.
     * @example
     * // Create many Questions
     * const question = await prisma.question.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Questions and only return the `id`
     * const questionWithIdOnly = await prisma.question.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends QuestionCreateManyAndReturnArgs>(args?: SelectSubset<T, QuestionCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Question.
     * @param {QuestionDeleteArgs} args - Arguments to delete one Question.
     * @example
     * // Delete one Question
     * const Question = await prisma.question.delete({
     *   where: {
     *     // ... filter to delete one Question
     *   }
     * })
     * 
     */
    delete<T extends QuestionDeleteArgs>(args: SelectSubset<T, QuestionDeleteArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Question.
     * @param {QuestionUpdateArgs} args - Arguments to update one Question.
     * @example
     * // Update one Question
     * const question = await prisma.question.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends QuestionUpdateArgs>(args: SelectSubset<T, QuestionUpdateArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Questions.
     * @param {QuestionDeleteManyArgs} args - Arguments to filter Questions to delete.
     * @example
     * // Delete a few Questions
     * const { count } = await prisma.question.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends QuestionDeleteManyArgs>(args?: SelectSubset<T, QuestionDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Questions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Questions
     * const question = await prisma.question.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends QuestionUpdateManyArgs>(args: SelectSubset<T, QuestionUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Questions and returns the data updated in the database.
     * @param {QuestionUpdateManyAndReturnArgs} args - Arguments to update many Questions.
     * @example
     * // Update many Questions
     * const question = await prisma.question.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Questions and only return the `id`
     * const questionWithIdOnly = await prisma.question.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends QuestionUpdateManyAndReturnArgs>(args: SelectSubset<T, QuestionUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Question.
     * @param {QuestionUpsertArgs} args - Arguments to update or create a Question.
     * @example
     * // Update or create a Question
     * const question = await prisma.question.upsert({
     *   create: {
     *     // ... data to create a Question
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Question we want to update
     *   }
     * })
     */
    upsert<T extends QuestionUpsertArgs>(args: SelectSubset<T, QuestionUpsertArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Questions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionCountArgs} args - Arguments to filter Questions to count.
     * @example
     * // Count the number of Questions
     * const count = await prisma.question.count({
     *   where: {
     *     // ... the filter for the Questions we want to count
     *   }
     * })
    **/
    count<T extends QuestionCountArgs>(
      args?: Subset<T, QuestionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], QuestionCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Question.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends QuestionAggregateArgs>(args: Subset<T, QuestionAggregateArgs>): Prisma.PrismaPromise<GetQuestionAggregateType<T>>

    /**
     * Group by Question.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {QuestionGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends QuestionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: QuestionGroupByArgs['orderBy'] }
        : { orderBy?: QuestionGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, QuestionGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetQuestionGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Question model
   */
  readonly fields: QuestionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Question.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__QuestionClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    role<T extends RoleDefaultArgs<ExtArgs> = {}>(args?: Subset<T, RoleDefaultArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    answers<T extends Question$answersArgs<ExtArgs> = {}>(args?: Subset<T, Question$answersArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    followUps<T extends Question$followUpsArgs<ExtArgs> = {}>(args?: Subset<T, Question$followUpsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    followUpOf<T extends Question$followUpOfArgs<ExtArgs> = {}>(args?: Subset<T, Question$followUpOfArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Question model
   */
  interface QuestionFieldRefs {
    readonly id: FieldRef<"Question", 'Int'>
    readonly roleId: FieldRef<"Question", 'Int'>
    readonly level: FieldRef<"Question", 'ExperienceLevel'>
    readonly text: FieldRef<"Question", 'String'>
    readonly createdAt: FieldRef<"Question", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Question findUnique
   */
  export type QuestionFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter, which Question to fetch.
     */
    where: QuestionWhereUniqueInput
  }

  /**
   * Question findUniqueOrThrow
   */
  export type QuestionFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter, which Question to fetch.
     */
    where: QuestionWhereUniqueInput
  }

  /**
   * Question findFirst
   */
  export type QuestionFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter, which Question to fetch.
     */
    where?: QuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Questions to fetch.
     */
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Questions.
     */
    cursor?: QuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Questions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Questions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Questions.
     */
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Question findFirstOrThrow
   */
  export type QuestionFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter, which Question to fetch.
     */
    where?: QuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Questions to fetch.
     */
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Questions.
     */
    cursor?: QuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Questions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Questions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Questions.
     */
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Question findMany
   */
  export type QuestionFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter, which Questions to fetch.
     */
    where?: QuestionWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Questions to fetch.
     */
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Questions.
     */
    cursor?: QuestionWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Questions from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Questions.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Questions.
     */
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Question create
   */
  export type QuestionCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * The data needed to create a Question.
     */
    data: XOR<QuestionCreateInput, QuestionUncheckedCreateInput>
  }

  /**
   * Question createMany
   */
  export type QuestionCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Questions.
     */
    data: QuestionCreateManyInput | QuestionCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Question createManyAndReturn
   */
  export type QuestionCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * The data used to create many Questions.
     */
    data: QuestionCreateManyInput | QuestionCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Question update
   */
  export type QuestionUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * The data needed to update a Question.
     */
    data: XOR<QuestionUpdateInput, QuestionUncheckedUpdateInput>
    /**
     * Choose, which Question to update.
     */
    where: QuestionWhereUniqueInput
  }

  /**
   * Question updateMany
   */
  export type QuestionUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Questions.
     */
    data: XOR<QuestionUpdateManyMutationInput, QuestionUncheckedUpdateManyInput>
    /**
     * Filter which Questions to update
     */
    where?: QuestionWhereInput
    /**
     * Limit how many Questions to update.
     */
    limit?: number
  }

  /**
   * Question updateManyAndReturn
   */
  export type QuestionUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * The data used to update Questions.
     */
    data: XOR<QuestionUpdateManyMutationInput, QuestionUncheckedUpdateManyInput>
    /**
     * Filter which Questions to update
     */
    where?: QuestionWhereInput
    /**
     * Limit how many Questions to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Question upsert
   */
  export type QuestionUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * The filter to search for the Question to update in case it exists.
     */
    where: QuestionWhereUniqueInput
    /**
     * In case the Question found by the `where` argument doesn't exist, create a new Question with this data.
     */
    create: XOR<QuestionCreateInput, QuestionUncheckedCreateInput>
    /**
     * In case the Question was found with the provided `where` argument, update it with this data.
     */
    update: XOR<QuestionUpdateInput, QuestionUncheckedUpdateInput>
  }

  /**
   * Question delete
   */
  export type QuestionDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    /**
     * Filter which Question to delete.
     */
    where: QuestionWhereUniqueInput
  }

  /**
   * Question deleteMany
   */
  export type QuestionDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Questions to delete
     */
    where?: QuestionWhereInput
    /**
     * Limit how many Questions to delete.
     */
    limit?: number
  }

  /**
   * Question.answers
   */
  export type Question$answersArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    where?: AnswerWhereInput
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    cursor?: AnswerWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AnswerScalarFieldEnum | AnswerScalarFieldEnum[]
  }

  /**
   * Question.followUps
   */
  export type Question$followUpsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    where?: QuestionWhereInput
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    cursor?: QuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Question.followUpOf
   */
  export type Question$followUpOfArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    where?: QuestionWhereInput
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    cursor?: QuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Question without action
   */
  export type QuestionDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
  }


  /**
   * Model Answer
   */

  export type AggregateAnswer = {
    _count: AnswerCountAggregateOutputType | null
    _avg: AnswerAvgAggregateOutputType | null
    _sum: AnswerSumAggregateOutputType | null
    _min: AnswerMinAggregateOutputType | null
    _max: AnswerMaxAggregateOutputType | null
  }

  export type AnswerAvgAggregateOutputType = {
    id: number | null
    sessionId: number | null
    questionId: number | null
  }

  export type AnswerSumAggregateOutputType = {
    id: number | null
    sessionId: number | null
    questionId: number | null
  }

  export type AnswerMinAggregateOutputType = {
    id: number | null
    sessionId: number | null
    questionId: number | null
    transcript: string | null
    createdAt: Date | null
  }

  export type AnswerMaxAggregateOutputType = {
    id: number | null
    sessionId: number | null
    questionId: number | null
    transcript: string | null
    createdAt: Date | null
  }

  export type AnswerCountAggregateOutputType = {
    id: number
    sessionId: number
    questionId: number
    transcript: number
    createdAt: number
    _all: number
  }


  export type AnswerAvgAggregateInputType = {
    id?: true
    sessionId?: true
    questionId?: true
  }

  export type AnswerSumAggregateInputType = {
    id?: true
    sessionId?: true
    questionId?: true
  }

  export type AnswerMinAggregateInputType = {
    id?: true
    sessionId?: true
    questionId?: true
    transcript?: true
    createdAt?: true
  }

  export type AnswerMaxAggregateInputType = {
    id?: true
    sessionId?: true
    questionId?: true
    transcript?: true
    createdAt?: true
  }

  export type AnswerCountAggregateInputType = {
    id?: true
    sessionId?: true
    questionId?: true
    transcript?: true
    createdAt?: true
    _all?: true
  }

  export type AnswerAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Answer to aggregate.
     */
    where?: AnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Answers to fetch.
     */
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Answers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Answers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Answers
    **/
    _count?: true | AnswerCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnswerAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnswerSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnswerMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnswerMaxAggregateInputType
  }

  export type GetAnswerAggregateType<T extends AnswerAggregateArgs> = {
        [P in keyof T & keyof AggregateAnswer]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnswer[P]>
      : GetScalarType<T[P], AggregateAnswer[P]>
  }




  export type AnswerGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerWhereInput
    orderBy?: AnswerOrderByWithAggregationInput | AnswerOrderByWithAggregationInput[]
    by: AnswerScalarFieldEnum[] | AnswerScalarFieldEnum
    having?: AnswerScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnswerCountAggregateInputType | true
    _avg?: AnswerAvgAggregateInputType
    _sum?: AnswerSumAggregateInputType
    _min?: AnswerMinAggregateInputType
    _max?: AnswerMaxAggregateInputType
  }

  export type AnswerGroupByOutputType = {
    id: number
    sessionId: number
    questionId: number
    transcript: string
    createdAt: Date
    _count: AnswerCountAggregateOutputType | null
    _avg: AnswerAvgAggregateOutputType | null
    _sum: AnswerSumAggregateOutputType | null
    _min: AnswerMinAggregateOutputType | null
    _max: AnswerMaxAggregateOutputType | null
  }

  type GetAnswerGroupByPayload<T extends AnswerGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnswerGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnswerGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnswerGroupByOutputType[P]>
            : GetScalarType<T[P], AnswerGroupByOutputType[P]>
        }
      >
    >


  export type AnswerSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    questionId?: boolean
    transcript?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
    aiEvaluation?: boolean | Answer$aiEvaluationArgs<ExtArgs>
  }, ExtArgs["result"]["answer"]>

  export type AnswerSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    questionId?: boolean
    transcript?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answer"]>

  export type AnswerSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    questionId?: boolean
    transcript?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answer"]>

  export type AnswerSelectScalar = {
    id?: boolean
    sessionId?: boolean
    questionId?: boolean
    transcript?: boolean
    createdAt?: boolean
  }

  export type AnswerOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionId" | "questionId" | "transcript" | "createdAt", ExtArgs["result"]["answer"]>
  export type AnswerInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
    aiEvaluation?: boolean | Answer$aiEvaluationArgs<ExtArgs>
  }
  export type AnswerIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
  }
  export type AnswerIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
    question?: boolean | QuestionDefaultArgs<ExtArgs>
  }

  export type $AnswerPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Answer"
    objects: {
      session: Prisma.$InterviewSessionPayload<ExtArgs>
      question: Prisma.$QuestionPayload<ExtArgs>
      aiEvaluation: Prisma.$AnswerEvaluationPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      sessionId: number
      questionId: number
      transcript: string
      createdAt: Date
    }, ExtArgs["result"]["answer"]>
    composites: {}
  }

  type AnswerGetPayload<S extends boolean | null | undefined | AnswerDefaultArgs> = $Result.GetResult<Prisma.$AnswerPayload, S>

  type AnswerCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnswerFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnswerCountAggregateInputType | true
    }

  export interface AnswerDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Answer'], meta: { name: 'Answer' } }
    /**
     * Find zero or one Answer that matches the filter.
     * @param {AnswerFindUniqueArgs} args - Arguments to find a Answer
     * @example
     * // Get one Answer
     * const answer = await prisma.answer.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnswerFindUniqueArgs>(args: SelectSubset<T, AnswerFindUniqueArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Answer that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnswerFindUniqueOrThrowArgs} args - Arguments to find a Answer
     * @example
     * // Get one Answer
     * const answer = await prisma.answer.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnswerFindUniqueOrThrowArgs>(args: SelectSubset<T, AnswerFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Answer that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerFindFirstArgs} args - Arguments to find a Answer
     * @example
     * // Get one Answer
     * const answer = await prisma.answer.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnswerFindFirstArgs>(args?: SelectSubset<T, AnswerFindFirstArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Answer that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerFindFirstOrThrowArgs} args - Arguments to find a Answer
     * @example
     * // Get one Answer
     * const answer = await prisma.answer.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnswerFindFirstOrThrowArgs>(args?: SelectSubset<T, AnswerFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Answers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Answers
     * const answers = await prisma.answer.findMany()
     * 
     * // Get first 10 Answers
     * const answers = await prisma.answer.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const answerWithIdOnly = await prisma.answer.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnswerFindManyArgs>(args?: SelectSubset<T, AnswerFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Answer.
     * @param {AnswerCreateArgs} args - Arguments to create a Answer.
     * @example
     * // Create one Answer
     * const Answer = await prisma.answer.create({
     *   data: {
     *     // ... data to create a Answer
     *   }
     * })
     * 
     */
    create<T extends AnswerCreateArgs>(args: SelectSubset<T, AnswerCreateArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Answers.
     * @param {AnswerCreateManyArgs} args - Arguments to create many Answers.
     * @example
     * // Create many Answers
     * const answer = await prisma.answer.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnswerCreateManyArgs>(args?: SelectSubset<T, AnswerCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Answers and returns the data saved in the database.
     * @param {AnswerCreateManyAndReturnArgs} args - Arguments to create many Answers.
     * @example
     * // Create many Answers
     * const answer = await prisma.answer.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Answers and only return the `id`
     * const answerWithIdOnly = await prisma.answer.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnswerCreateManyAndReturnArgs>(args?: SelectSubset<T, AnswerCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Answer.
     * @param {AnswerDeleteArgs} args - Arguments to delete one Answer.
     * @example
     * // Delete one Answer
     * const Answer = await prisma.answer.delete({
     *   where: {
     *     // ... filter to delete one Answer
     *   }
     * })
     * 
     */
    delete<T extends AnswerDeleteArgs>(args: SelectSubset<T, AnswerDeleteArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Answer.
     * @param {AnswerUpdateArgs} args - Arguments to update one Answer.
     * @example
     * // Update one Answer
     * const answer = await prisma.answer.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnswerUpdateArgs>(args: SelectSubset<T, AnswerUpdateArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Answers.
     * @param {AnswerDeleteManyArgs} args - Arguments to filter Answers to delete.
     * @example
     * // Delete a few Answers
     * const { count } = await prisma.answer.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnswerDeleteManyArgs>(args?: SelectSubset<T, AnswerDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Answers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Answers
     * const answer = await prisma.answer.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnswerUpdateManyArgs>(args: SelectSubset<T, AnswerUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Answers and returns the data updated in the database.
     * @param {AnswerUpdateManyAndReturnArgs} args - Arguments to update many Answers.
     * @example
     * // Update many Answers
     * const answer = await prisma.answer.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Answers and only return the `id`
     * const answerWithIdOnly = await prisma.answer.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnswerUpdateManyAndReturnArgs>(args: SelectSubset<T, AnswerUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Answer.
     * @param {AnswerUpsertArgs} args - Arguments to update or create a Answer.
     * @example
     * // Update or create a Answer
     * const answer = await prisma.answer.upsert({
     *   create: {
     *     // ... data to create a Answer
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Answer we want to update
     *   }
     * })
     */
    upsert<T extends AnswerUpsertArgs>(args: SelectSubset<T, AnswerUpsertArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Answers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerCountArgs} args - Arguments to filter Answers to count.
     * @example
     * // Count the number of Answers
     * const count = await prisma.answer.count({
     *   where: {
     *     // ... the filter for the Answers we want to count
     *   }
     * })
    **/
    count<T extends AnswerCountArgs>(
      args?: Subset<T, AnswerCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnswerCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Answer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnswerAggregateArgs>(args: Subset<T, AnswerAggregateArgs>): Prisma.PrismaPromise<GetAnswerAggregateType<T>>

    /**
     * Group by Answer.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnswerGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnswerGroupByArgs['orderBy'] }
        : { orderBy?: AnswerGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnswerGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnswerGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Answer model
   */
  readonly fields: AnswerFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Answer.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnswerClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    session<T extends InterviewSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewSessionDefaultArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    question<T extends QuestionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, QuestionDefaultArgs<ExtArgs>>): Prisma__QuestionClient<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    aiEvaluation<T extends Answer$aiEvaluationArgs<ExtArgs> = {}>(args?: Subset<T, Answer$aiEvaluationArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Answer model
   */
  interface AnswerFieldRefs {
    readonly id: FieldRef<"Answer", 'Int'>
    readonly sessionId: FieldRef<"Answer", 'Int'>
    readonly questionId: FieldRef<"Answer", 'Int'>
    readonly transcript: FieldRef<"Answer", 'String'>
    readonly createdAt: FieldRef<"Answer", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Answer findUnique
   */
  export type AnswerFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter, which Answer to fetch.
     */
    where: AnswerWhereUniqueInput
  }

  /**
   * Answer findUniqueOrThrow
   */
  export type AnswerFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter, which Answer to fetch.
     */
    where: AnswerWhereUniqueInput
  }

  /**
   * Answer findFirst
   */
  export type AnswerFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter, which Answer to fetch.
     */
    where?: AnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Answers to fetch.
     */
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Answers.
     */
    cursor?: AnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Answers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Answers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Answers.
     */
    distinct?: AnswerScalarFieldEnum | AnswerScalarFieldEnum[]
  }

  /**
   * Answer findFirstOrThrow
   */
  export type AnswerFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter, which Answer to fetch.
     */
    where?: AnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Answers to fetch.
     */
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Answers.
     */
    cursor?: AnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Answers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Answers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Answers.
     */
    distinct?: AnswerScalarFieldEnum | AnswerScalarFieldEnum[]
  }

  /**
   * Answer findMany
   */
  export type AnswerFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter, which Answers to fetch.
     */
    where?: AnswerWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Answers to fetch.
     */
    orderBy?: AnswerOrderByWithRelationInput | AnswerOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Answers.
     */
    cursor?: AnswerWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Answers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Answers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Answers.
     */
    distinct?: AnswerScalarFieldEnum | AnswerScalarFieldEnum[]
  }

  /**
   * Answer create
   */
  export type AnswerCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * The data needed to create a Answer.
     */
    data: XOR<AnswerCreateInput, AnswerUncheckedCreateInput>
  }

  /**
   * Answer createMany
   */
  export type AnswerCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Answers.
     */
    data: AnswerCreateManyInput | AnswerCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Answer createManyAndReturn
   */
  export type AnswerCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * The data used to create many Answers.
     */
    data: AnswerCreateManyInput | AnswerCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Answer update
   */
  export type AnswerUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * The data needed to update a Answer.
     */
    data: XOR<AnswerUpdateInput, AnswerUncheckedUpdateInput>
    /**
     * Choose, which Answer to update.
     */
    where: AnswerWhereUniqueInput
  }

  /**
   * Answer updateMany
   */
  export type AnswerUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Answers.
     */
    data: XOR<AnswerUpdateManyMutationInput, AnswerUncheckedUpdateManyInput>
    /**
     * Filter which Answers to update
     */
    where?: AnswerWhereInput
    /**
     * Limit how many Answers to update.
     */
    limit?: number
  }

  /**
   * Answer updateManyAndReturn
   */
  export type AnswerUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * The data used to update Answers.
     */
    data: XOR<AnswerUpdateManyMutationInput, AnswerUncheckedUpdateManyInput>
    /**
     * Filter which Answers to update
     */
    where?: AnswerWhereInput
    /**
     * Limit how many Answers to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * Answer upsert
   */
  export type AnswerUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * The filter to search for the Answer to update in case it exists.
     */
    where: AnswerWhereUniqueInput
    /**
     * In case the Answer found by the `where` argument doesn't exist, create a new Answer with this data.
     */
    create: XOR<AnswerCreateInput, AnswerUncheckedCreateInput>
    /**
     * In case the Answer was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnswerUpdateInput, AnswerUncheckedUpdateInput>
  }

  /**
   * Answer delete
   */
  export type AnswerDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
    /**
     * Filter which Answer to delete.
     */
    where: AnswerWhereUniqueInput
  }

  /**
   * Answer deleteMany
   */
  export type AnswerDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Answers to delete
     */
    where?: AnswerWhereInput
    /**
     * Limit how many Answers to delete.
     */
    limit?: number
  }

  /**
   * Answer.aiEvaluation
   */
  export type Answer$aiEvaluationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    where?: AnswerEvaluationWhereInput
  }

  /**
   * Answer without action
   */
  export type AnswerDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Answer
     */
    select?: AnswerSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Answer
     */
    omit?: AnswerOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerInclude<ExtArgs> | null
  }


  /**
   * Model AnswerEvaluation
   */

  export type AggregateAnswerEvaluation = {
    _count: AnswerEvaluationCountAggregateOutputType | null
    _avg: AnswerEvaluationAvgAggregateOutputType | null
    _sum: AnswerEvaluationSumAggregateOutputType | null
    _min: AnswerEvaluationMinAggregateOutputType | null
    _max: AnswerEvaluationMaxAggregateOutputType | null
  }

  export type AnswerEvaluationAvgAggregateOutputType = {
    id: number | null
    answerId: number | null
    score: number | null
    understanding: number | null
    correctness: number | null
    depth: number | null
    clarity: number | null
    structure: number | null
    practicalThinking: number | null
  }

  export type AnswerEvaluationSumAggregateOutputType = {
    id: number | null
    answerId: number | null
    score: number | null
    understanding: number | null
    correctness: number | null
    depth: number | null
    clarity: number | null
    structure: number | null
    practicalThinking: number | null
  }

  export type AnswerEvaluationMinAggregateOutputType = {
    id: number | null
    answerId: number | null
    score: number | null
    verdict: $Enums.Verdict | null
    summary: string | null
    understanding: number | null
    correctness: number | null
    depth: number | null
    clarity: number | null
    structure: number | null
    practicalThinking: number | null
    createdAt: Date | null
  }

  export type AnswerEvaluationMaxAggregateOutputType = {
    id: number | null
    answerId: number | null
    score: number | null
    verdict: $Enums.Verdict | null
    summary: string | null
    understanding: number | null
    correctness: number | null
    depth: number | null
    clarity: number | null
    structure: number | null
    practicalThinking: number | null
    createdAt: Date | null
  }

  export type AnswerEvaluationCountAggregateOutputType = {
    id: number
    answerId: number
    score: number
    verdict: number
    summary: number
    strengths: number
    weaknesses: number
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse: number
    createdAt: number
    _all: number
  }


  export type AnswerEvaluationAvgAggregateInputType = {
    id?: true
    answerId?: true
    score?: true
    understanding?: true
    correctness?: true
    depth?: true
    clarity?: true
    structure?: true
    practicalThinking?: true
  }

  export type AnswerEvaluationSumAggregateInputType = {
    id?: true
    answerId?: true
    score?: true
    understanding?: true
    correctness?: true
    depth?: true
    clarity?: true
    structure?: true
    practicalThinking?: true
  }

  export type AnswerEvaluationMinAggregateInputType = {
    id?: true
    answerId?: true
    score?: true
    verdict?: true
    summary?: true
    understanding?: true
    correctness?: true
    depth?: true
    clarity?: true
    structure?: true
    practicalThinking?: true
    createdAt?: true
  }

  export type AnswerEvaluationMaxAggregateInputType = {
    id?: true
    answerId?: true
    score?: true
    verdict?: true
    summary?: true
    understanding?: true
    correctness?: true
    depth?: true
    clarity?: true
    structure?: true
    practicalThinking?: true
    createdAt?: true
  }

  export type AnswerEvaluationCountAggregateInputType = {
    id?: true
    answerId?: true
    score?: true
    verdict?: true
    summary?: true
    strengths?: true
    weaknesses?: true
    understanding?: true
    correctness?: true
    depth?: true
    clarity?: true
    structure?: true
    practicalThinking?: true
    rawResponse?: true
    createdAt?: true
    _all?: true
  }

  export type AnswerEvaluationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerEvaluation to aggregate.
     */
    where?: AnswerEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerEvaluations to fetch.
     */
    orderBy?: AnswerEvaluationOrderByWithRelationInput | AnswerEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AnswerEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned AnswerEvaluations
    **/
    _count?: true | AnswerEvaluationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AnswerEvaluationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AnswerEvaluationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AnswerEvaluationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AnswerEvaluationMaxAggregateInputType
  }

  export type GetAnswerEvaluationAggregateType<T extends AnswerEvaluationAggregateArgs> = {
        [P in keyof T & keyof AggregateAnswerEvaluation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAnswerEvaluation[P]>
      : GetScalarType<T[P], AggregateAnswerEvaluation[P]>
  }




  export type AnswerEvaluationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AnswerEvaluationWhereInput
    orderBy?: AnswerEvaluationOrderByWithAggregationInput | AnswerEvaluationOrderByWithAggregationInput[]
    by: AnswerEvaluationScalarFieldEnum[] | AnswerEvaluationScalarFieldEnum
    having?: AnswerEvaluationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AnswerEvaluationCountAggregateInputType | true
    _avg?: AnswerEvaluationAvgAggregateInputType
    _sum?: AnswerEvaluationSumAggregateInputType
    _min?: AnswerEvaluationMinAggregateInputType
    _max?: AnswerEvaluationMaxAggregateInputType
  }

  export type AnswerEvaluationGroupByOutputType = {
    id: number
    answerId: number
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonValue
    weaknesses: JsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse: JsonValue | null
    createdAt: Date
    _count: AnswerEvaluationCountAggregateOutputType | null
    _avg: AnswerEvaluationAvgAggregateOutputType | null
    _sum: AnswerEvaluationSumAggregateOutputType | null
    _min: AnswerEvaluationMinAggregateOutputType | null
    _max: AnswerEvaluationMaxAggregateOutputType | null
  }

  type GetAnswerEvaluationGroupByPayload<T extends AnswerEvaluationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AnswerEvaluationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AnswerEvaluationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AnswerEvaluationGroupByOutputType[P]>
            : GetScalarType<T[P], AnswerEvaluationGroupByOutputType[P]>
        }
      >
    >


  export type AnswerEvaluationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    answerId?: boolean
    score?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    understanding?: boolean
    correctness?: boolean
    depth?: boolean
    clarity?: boolean
    structure?: boolean
    practicalThinking?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerEvaluation"]>

  export type AnswerEvaluationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    answerId?: boolean
    score?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    understanding?: boolean
    correctness?: boolean
    depth?: boolean
    clarity?: boolean
    structure?: boolean
    practicalThinking?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerEvaluation"]>

  export type AnswerEvaluationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    answerId?: boolean
    score?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    understanding?: boolean
    correctness?: boolean
    depth?: boolean
    clarity?: boolean
    structure?: boolean
    practicalThinking?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["answerEvaluation"]>

  export type AnswerEvaluationSelectScalar = {
    id?: boolean
    answerId?: boolean
    score?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    understanding?: boolean
    correctness?: boolean
    depth?: boolean
    clarity?: boolean
    structure?: boolean
    practicalThinking?: boolean
    rawResponse?: boolean
    createdAt?: boolean
  }

  export type AnswerEvaluationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "answerId" | "score" | "verdict" | "summary" | "strengths" | "weaknesses" | "understanding" | "correctness" | "depth" | "clarity" | "structure" | "practicalThinking" | "rawResponse" | "createdAt", ExtArgs["result"]["answerEvaluation"]>
  export type AnswerEvaluationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }
  export type AnswerEvaluationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }
  export type AnswerEvaluationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    answer?: boolean | AnswerDefaultArgs<ExtArgs>
  }

  export type $AnswerEvaluationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "AnswerEvaluation"
    objects: {
      answer: Prisma.$AnswerPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      answerId: number
      score: number
      verdict: $Enums.Verdict
      summary: string
      strengths: Prisma.JsonValue
      weaknesses: Prisma.JsonValue
      understanding: number
      correctness: number
      depth: number
      clarity: number
      structure: number
      practicalThinking: number
      rawResponse: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["answerEvaluation"]>
    composites: {}
  }

  type AnswerEvaluationGetPayload<S extends boolean | null | undefined | AnswerEvaluationDefaultArgs> = $Result.GetResult<Prisma.$AnswerEvaluationPayload, S>

  type AnswerEvaluationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<AnswerEvaluationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AnswerEvaluationCountAggregateInputType | true
    }

  export interface AnswerEvaluationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnswerEvaluation'], meta: { name: 'AnswerEvaluation' } }
    /**
     * Find zero or one AnswerEvaluation that matches the filter.
     * @param {AnswerEvaluationFindUniqueArgs} args - Arguments to find a AnswerEvaluation
     * @example
     * // Get one AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnswerEvaluationFindUniqueArgs>(args: SelectSubset<T, AnswerEvaluationFindUniqueArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one AnswerEvaluation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnswerEvaluationFindUniqueOrThrowArgs} args - Arguments to find a AnswerEvaluation
     * @example
     * // Get one AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnswerEvaluationFindUniqueOrThrowArgs>(args: SelectSubset<T, AnswerEvaluationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerEvaluation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationFindFirstArgs} args - Arguments to find a AnswerEvaluation
     * @example
     * // Get one AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnswerEvaluationFindFirstArgs>(args?: SelectSubset<T, AnswerEvaluationFindFirstArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first AnswerEvaluation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationFindFirstOrThrowArgs} args - Arguments to find a AnswerEvaluation
     * @example
     * // Get one AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnswerEvaluationFindFirstOrThrowArgs>(args?: SelectSubset<T, AnswerEvaluationFindFirstOrThrowArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more AnswerEvaluations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all AnswerEvaluations
     * const answerEvaluations = await prisma.answerEvaluation.findMany()
     * 
     * // Get first 10 AnswerEvaluations
     * const answerEvaluations = await prisma.answerEvaluation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const answerEvaluationWithIdOnly = await prisma.answerEvaluation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AnswerEvaluationFindManyArgs>(args?: SelectSubset<T, AnswerEvaluationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a AnswerEvaluation.
     * @param {AnswerEvaluationCreateArgs} args - Arguments to create a AnswerEvaluation.
     * @example
     * // Create one AnswerEvaluation
     * const AnswerEvaluation = await prisma.answerEvaluation.create({
     *   data: {
     *     // ... data to create a AnswerEvaluation
     *   }
     * })
     * 
     */
    create<T extends AnswerEvaluationCreateArgs>(args: SelectSubset<T, AnswerEvaluationCreateArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many AnswerEvaluations.
     * @param {AnswerEvaluationCreateManyArgs} args - Arguments to create many AnswerEvaluations.
     * @example
     * // Create many AnswerEvaluations
     * const answerEvaluation = await prisma.answerEvaluation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AnswerEvaluationCreateManyArgs>(args?: SelectSubset<T, AnswerEvaluationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many AnswerEvaluations and returns the data saved in the database.
     * @param {AnswerEvaluationCreateManyAndReturnArgs} args - Arguments to create many AnswerEvaluations.
     * @example
     * // Create many AnswerEvaluations
     * const answerEvaluation = await prisma.answerEvaluation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many AnswerEvaluations and only return the `id`
     * const answerEvaluationWithIdOnly = await prisma.answerEvaluation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AnswerEvaluationCreateManyAndReturnArgs>(args?: SelectSubset<T, AnswerEvaluationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a AnswerEvaluation.
     * @param {AnswerEvaluationDeleteArgs} args - Arguments to delete one AnswerEvaluation.
     * @example
     * // Delete one AnswerEvaluation
     * const AnswerEvaluation = await prisma.answerEvaluation.delete({
     *   where: {
     *     // ... filter to delete one AnswerEvaluation
     *   }
     * })
     * 
     */
    delete<T extends AnswerEvaluationDeleteArgs>(args: SelectSubset<T, AnswerEvaluationDeleteArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one AnswerEvaluation.
     * @param {AnswerEvaluationUpdateArgs} args - Arguments to update one AnswerEvaluation.
     * @example
     * // Update one AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AnswerEvaluationUpdateArgs>(args: SelectSubset<T, AnswerEvaluationUpdateArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more AnswerEvaluations.
     * @param {AnswerEvaluationDeleteManyArgs} args - Arguments to filter AnswerEvaluations to delete.
     * @example
     * // Delete a few AnswerEvaluations
     * const { count } = await prisma.answerEvaluation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AnswerEvaluationDeleteManyArgs>(args?: SelectSubset<T, AnswerEvaluationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many AnswerEvaluations
     * const answerEvaluation = await prisma.answerEvaluation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AnswerEvaluationUpdateManyArgs>(args: SelectSubset<T, AnswerEvaluationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more AnswerEvaluations and returns the data updated in the database.
     * @param {AnswerEvaluationUpdateManyAndReturnArgs} args - Arguments to update many AnswerEvaluations.
     * @example
     * // Update many AnswerEvaluations
     * const answerEvaluation = await prisma.answerEvaluation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more AnswerEvaluations and only return the `id`
     * const answerEvaluationWithIdOnly = await prisma.answerEvaluation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends AnswerEvaluationUpdateManyAndReturnArgs>(args: SelectSubset<T, AnswerEvaluationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one AnswerEvaluation.
     * @param {AnswerEvaluationUpsertArgs} args - Arguments to update or create a AnswerEvaluation.
     * @example
     * // Update or create a AnswerEvaluation
     * const answerEvaluation = await prisma.answerEvaluation.upsert({
     *   create: {
     *     // ... data to create a AnswerEvaluation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the AnswerEvaluation we want to update
     *   }
     * })
     */
    upsert<T extends AnswerEvaluationUpsertArgs>(args: SelectSubset<T, AnswerEvaluationUpsertArgs<ExtArgs>>): Prisma__AnswerEvaluationClient<$Result.GetResult<Prisma.$AnswerEvaluationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of AnswerEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationCountArgs} args - Arguments to filter AnswerEvaluations to count.
     * @example
     * // Count the number of AnswerEvaluations
     * const count = await prisma.answerEvaluation.count({
     *   where: {
     *     // ... the filter for the AnswerEvaluations we want to count
     *   }
     * })
    **/
    count<T extends AnswerEvaluationCountArgs>(
      args?: Subset<T, AnswerEvaluationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AnswerEvaluationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a AnswerEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AnswerEvaluationAggregateArgs>(args: Subset<T, AnswerEvaluationAggregateArgs>): Prisma.PrismaPromise<GetAnswerEvaluationAggregateType<T>>

    /**
     * Group by AnswerEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnswerEvaluationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AnswerEvaluationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AnswerEvaluationGroupByArgs['orderBy'] }
        : { orderBy?: AnswerEvaluationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AnswerEvaluationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnswerEvaluationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the AnswerEvaluation model
   */
  readonly fields: AnswerEvaluationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for AnswerEvaluation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AnswerEvaluationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    answer<T extends AnswerDefaultArgs<ExtArgs> = {}>(args?: Subset<T, AnswerDefaultArgs<ExtArgs>>): Prisma__AnswerClient<$Result.GetResult<Prisma.$AnswerPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the AnswerEvaluation model
   */
  interface AnswerEvaluationFieldRefs {
    readonly id: FieldRef<"AnswerEvaluation", 'Int'>
    readonly answerId: FieldRef<"AnswerEvaluation", 'Int'>
    readonly score: FieldRef<"AnswerEvaluation", 'Float'>
    readonly verdict: FieldRef<"AnswerEvaluation", 'Verdict'>
    readonly summary: FieldRef<"AnswerEvaluation", 'String'>
    readonly strengths: FieldRef<"AnswerEvaluation", 'Json'>
    readonly weaknesses: FieldRef<"AnswerEvaluation", 'Json'>
    readonly understanding: FieldRef<"AnswerEvaluation", 'Int'>
    readonly correctness: FieldRef<"AnswerEvaluation", 'Int'>
    readonly depth: FieldRef<"AnswerEvaluation", 'Int'>
    readonly clarity: FieldRef<"AnswerEvaluation", 'Int'>
    readonly structure: FieldRef<"AnswerEvaluation", 'Int'>
    readonly practicalThinking: FieldRef<"AnswerEvaluation", 'Int'>
    readonly rawResponse: FieldRef<"AnswerEvaluation", 'Json'>
    readonly createdAt: FieldRef<"AnswerEvaluation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * AnswerEvaluation findUnique
   */
  export type AnswerEvaluationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which AnswerEvaluation to fetch.
     */
    where: AnswerEvaluationWhereUniqueInput
  }

  /**
   * AnswerEvaluation findUniqueOrThrow
   */
  export type AnswerEvaluationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which AnswerEvaluation to fetch.
     */
    where: AnswerEvaluationWhereUniqueInput
  }

  /**
   * AnswerEvaluation findFirst
   */
  export type AnswerEvaluationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which AnswerEvaluation to fetch.
     */
    where?: AnswerEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerEvaluations to fetch.
     */
    orderBy?: AnswerEvaluationOrderByWithRelationInput | AnswerEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerEvaluations.
     */
    cursor?: AnswerEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerEvaluations.
     */
    distinct?: AnswerEvaluationScalarFieldEnum | AnswerEvaluationScalarFieldEnum[]
  }

  /**
   * AnswerEvaluation findFirstOrThrow
   */
  export type AnswerEvaluationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which AnswerEvaluation to fetch.
     */
    where?: AnswerEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerEvaluations to fetch.
     */
    orderBy?: AnswerEvaluationOrderByWithRelationInput | AnswerEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for AnswerEvaluations.
     */
    cursor?: AnswerEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerEvaluations.
     */
    distinct?: AnswerEvaluationScalarFieldEnum | AnswerEvaluationScalarFieldEnum[]
  }

  /**
   * AnswerEvaluation findMany
   */
  export type AnswerEvaluationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which AnswerEvaluations to fetch.
     */
    where?: AnswerEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of AnswerEvaluations to fetch.
     */
    orderBy?: AnswerEvaluationOrderByWithRelationInput | AnswerEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing AnswerEvaluations.
     */
    cursor?: AnswerEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` AnswerEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` AnswerEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of AnswerEvaluations.
     */
    distinct?: AnswerEvaluationScalarFieldEnum | AnswerEvaluationScalarFieldEnum[]
  }

  /**
   * AnswerEvaluation create
   */
  export type AnswerEvaluationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to create a AnswerEvaluation.
     */
    data: XOR<AnswerEvaluationCreateInput, AnswerEvaluationUncheckedCreateInput>
  }

  /**
   * AnswerEvaluation createMany
   */
  export type AnswerEvaluationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many AnswerEvaluations.
     */
    data: AnswerEvaluationCreateManyInput | AnswerEvaluationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * AnswerEvaluation createManyAndReturn
   */
  export type AnswerEvaluationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * The data used to create many AnswerEvaluations.
     */
    data: AnswerEvaluationCreateManyInput | AnswerEvaluationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnswerEvaluation update
   */
  export type AnswerEvaluationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to update a AnswerEvaluation.
     */
    data: XOR<AnswerEvaluationUpdateInput, AnswerEvaluationUncheckedUpdateInput>
    /**
     * Choose, which AnswerEvaluation to update.
     */
    where: AnswerEvaluationWhereUniqueInput
  }

  /**
   * AnswerEvaluation updateMany
   */
  export type AnswerEvaluationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update AnswerEvaluations.
     */
    data: XOR<AnswerEvaluationUpdateManyMutationInput, AnswerEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which AnswerEvaluations to update
     */
    where?: AnswerEvaluationWhereInput
    /**
     * Limit how many AnswerEvaluations to update.
     */
    limit?: number
  }

  /**
   * AnswerEvaluation updateManyAndReturn
   */
  export type AnswerEvaluationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * The data used to update AnswerEvaluations.
     */
    data: XOR<AnswerEvaluationUpdateManyMutationInput, AnswerEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which AnswerEvaluations to update
     */
    where?: AnswerEvaluationWhereInput
    /**
     * Limit how many AnswerEvaluations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * AnswerEvaluation upsert
   */
  export type AnswerEvaluationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * The filter to search for the AnswerEvaluation to update in case it exists.
     */
    where: AnswerEvaluationWhereUniqueInput
    /**
     * In case the AnswerEvaluation found by the `where` argument doesn't exist, create a new AnswerEvaluation with this data.
     */
    create: XOR<AnswerEvaluationCreateInput, AnswerEvaluationUncheckedCreateInput>
    /**
     * In case the AnswerEvaluation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AnswerEvaluationUpdateInput, AnswerEvaluationUncheckedUpdateInput>
  }

  /**
   * AnswerEvaluation delete
   */
  export type AnswerEvaluationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
    /**
     * Filter which AnswerEvaluation to delete.
     */
    where: AnswerEvaluationWhereUniqueInput
  }

  /**
   * AnswerEvaluation deleteMany
   */
  export type AnswerEvaluationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which AnswerEvaluations to delete
     */
    where?: AnswerEvaluationWhereInput
    /**
     * Limit how many AnswerEvaluations to delete.
     */
    limit?: number
  }

  /**
   * AnswerEvaluation without action
   */
  export type AnswerEvaluationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnswerEvaluation
     */
    select?: AnswerEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the AnswerEvaluation
     */
    omit?: AnswerEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AnswerEvaluationInclude<ExtArgs> | null
  }


  /**
   * Model SessionEvaluation
   */

  export type AggregateSessionEvaluation = {
    _count: SessionEvaluationCountAggregateOutputType | null
    _avg: SessionEvaluationAvgAggregateOutputType | null
    _sum: SessionEvaluationSumAggregateOutputType | null
    _min: SessionEvaluationMinAggregateOutputType | null
    _max: SessionEvaluationMaxAggregateOutputType | null
  }

  export type SessionEvaluationAvgAggregateOutputType = {
    id: number | null
    sessionId: number | null
    overallScore: number | null
    avgUnderstanding: number | null
    avgCorrectness: number | null
    avgDepth: number | null
    avgClarity: number | null
    avgStructure: number | null
    avgPracticalThinking: number | null
  }

  export type SessionEvaluationSumAggregateOutputType = {
    id: number | null
    sessionId: number | null
    overallScore: number | null
    avgUnderstanding: number | null
    avgCorrectness: number | null
    avgDepth: number | null
    avgClarity: number | null
    avgStructure: number | null
    avgPracticalThinking: number | null
  }

  export type SessionEvaluationMinAggregateOutputType = {
    id: number | null
    sessionId: number | null
    overallScore: number | null
    verdict: $Enums.Verdict | null
    summary: string | null
    avgUnderstanding: number | null
    avgCorrectness: number | null
    avgDepth: number | null
    avgClarity: number | null
    avgStructure: number | null
    avgPracticalThinking: number | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type SessionEvaluationMaxAggregateOutputType = {
    id: number | null
    sessionId: number | null
    overallScore: number | null
    verdict: $Enums.Verdict | null
    summary: string | null
    avgUnderstanding: number | null
    avgCorrectness: number | null
    avgDepth: number | null
    avgClarity: number | null
    avgStructure: number | null
    avgPracticalThinking: number | null
    recommendation: string | null
    createdAt: Date | null
  }

  export type SessionEvaluationCountAggregateOutputType = {
    id: number
    sessionId: number
    overallScore: number
    verdict: number
    summary: number
    strengths: number
    weaknesses: number
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation: number
    rawResponse: number
    createdAt: number
    _all: number
  }


  export type SessionEvaluationAvgAggregateInputType = {
    id?: true
    sessionId?: true
    overallScore?: true
    avgUnderstanding?: true
    avgCorrectness?: true
    avgDepth?: true
    avgClarity?: true
    avgStructure?: true
    avgPracticalThinking?: true
  }

  export type SessionEvaluationSumAggregateInputType = {
    id?: true
    sessionId?: true
    overallScore?: true
    avgUnderstanding?: true
    avgCorrectness?: true
    avgDepth?: true
    avgClarity?: true
    avgStructure?: true
    avgPracticalThinking?: true
  }

  export type SessionEvaluationMinAggregateInputType = {
    id?: true
    sessionId?: true
    overallScore?: true
    verdict?: true
    summary?: true
    avgUnderstanding?: true
    avgCorrectness?: true
    avgDepth?: true
    avgClarity?: true
    avgStructure?: true
    avgPracticalThinking?: true
    recommendation?: true
    createdAt?: true
  }

  export type SessionEvaluationMaxAggregateInputType = {
    id?: true
    sessionId?: true
    overallScore?: true
    verdict?: true
    summary?: true
    avgUnderstanding?: true
    avgCorrectness?: true
    avgDepth?: true
    avgClarity?: true
    avgStructure?: true
    avgPracticalThinking?: true
    recommendation?: true
    createdAt?: true
  }

  export type SessionEvaluationCountAggregateInputType = {
    id?: true
    sessionId?: true
    overallScore?: true
    verdict?: true
    summary?: true
    strengths?: true
    weaknesses?: true
    avgUnderstanding?: true
    avgCorrectness?: true
    avgDepth?: true
    avgClarity?: true
    avgStructure?: true
    avgPracticalThinking?: true
    recommendation?: true
    rawResponse?: true
    createdAt?: true
    _all?: true
  }

  export type SessionEvaluationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionEvaluation to aggregate.
     */
    where?: SessionEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionEvaluations to fetch.
     */
    orderBy?: SessionEvaluationOrderByWithRelationInput | SessionEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SessionEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SessionEvaluations
    **/
    _count?: true | SessionEvaluationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SessionEvaluationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SessionEvaluationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SessionEvaluationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SessionEvaluationMaxAggregateInputType
  }

  export type GetSessionEvaluationAggregateType<T extends SessionEvaluationAggregateArgs> = {
        [P in keyof T & keyof AggregateSessionEvaluation]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSessionEvaluation[P]>
      : GetScalarType<T[P], AggregateSessionEvaluation[P]>
  }




  export type SessionEvaluationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SessionEvaluationWhereInput
    orderBy?: SessionEvaluationOrderByWithAggregationInput | SessionEvaluationOrderByWithAggregationInput[]
    by: SessionEvaluationScalarFieldEnum[] | SessionEvaluationScalarFieldEnum
    having?: SessionEvaluationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SessionEvaluationCountAggregateInputType | true
    _avg?: SessionEvaluationAvgAggregateInputType
    _sum?: SessionEvaluationSumAggregateInputType
    _min?: SessionEvaluationMinAggregateInputType
    _max?: SessionEvaluationMaxAggregateInputType
  }

  export type SessionEvaluationGroupByOutputType = {
    id: number
    sessionId: number
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonValue
    weaknesses: JsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation: string | null
    rawResponse: JsonValue | null
    createdAt: Date
    _count: SessionEvaluationCountAggregateOutputType | null
    _avg: SessionEvaluationAvgAggregateOutputType | null
    _sum: SessionEvaluationSumAggregateOutputType | null
    _min: SessionEvaluationMinAggregateOutputType | null
    _max: SessionEvaluationMaxAggregateOutputType | null
  }

  type GetSessionEvaluationGroupByPayload<T extends SessionEvaluationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SessionEvaluationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SessionEvaluationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SessionEvaluationGroupByOutputType[P]>
            : GetScalarType<T[P], SessionEvaluationGroupByOutputType[P]>
        }
      >
    >


  export type SessionEvaluationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    overallScore?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    avgUnderstanding?: boolean
    avgCorrectness?: boolean
    avgDepth?: boolean
    avgClarity?: boolean
    avgStructure?: boolean
    avgPracticalThinking?: boolean
    recommendation?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionEvaluation"]>

  export type SessionEvaluationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    overallScore?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    avgUnderstanding?: boolean
    avgCorrectness?: boolean
    avgDepth?: boolean
    avgClarity?: boolean
    avgStructure?: boolean
    avgPracticalThinking?: boolean
    recommendation?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionEvaluation"]>

  export type SessionEvaluationSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    sessionId?: boolean
    overallScore?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    avgUnderstanding?: boolean
    avgCorrectness?: boolean
    avgDepth?: boolean
    avgClarity?: boolean
    avgStructure?: boolean
    avgPracticalThinking?: boolean
    recommendation?: boolean
    rawResponse?: boolean
    createdAt?: boolean
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sessionEvaluation"]>

  export type SessionEvaluationSelectScalar = {
    id?: boolean
    sessionId?: boolean
    overallScore?: boolean
    verdict?: boolean
    summary?: boolean
    strengths?: boolean
    weaknesses?: boolean
    avgUnderstanding?: boolean
    avgCorrectness?: boolean
    avgDepth?: boolean
    avgClarity?: boolean
    avgStructure?: boolean
    avgPracticalThinking?: boolean
    recommendation?: boolean
    rawResponse?: boolean
    createdAt?: boolean
  }

  export type SessionEvaluationOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "sessionId" | "overallScore" | "verdict" | "summary" | "strengths" | "weaknesses" | "avgUnderstanding" | "avgCorrectness" | "avgDepth" | "avgClarity" | "avgStructure" | "avgPracticalThinking" | "recommendation" | "rawResponse" | "createdAt", ExtArgs["result"]["sessionEvaluation"]>
  export type SessionEvaluationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }
  export type SessionEvaluationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }
  export type SessionEvaluationIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    session?: boolean | InterviewSessionDefaultArgs<ExtArgs>
  }

  export type $SessionEvaluationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SessionEvaluation"
    objects: {
      session: Prisma.$InterviewSessionPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      sessionId: number
      overallScore: number
      verdict: $Enums.Verdict
      summary: string
      strengths: Prisma.JsonValue
      weaknesses: Prisma.JsonValue
      avgUnderstanding: number
      avgCorrectness: number
      avgDepth: number
      avgClarity: number
      avgStructure: number
      avgPracticalThinking: number
      recommendation: string | null
      rawResponse: Prisma.JsonValue | null
      createdAt: Date
    }, ExtArgs["result"]["sessionEvaluation"]>
    composites: {}
  }

  type SessionEvaluationGetPayload<S extends boolean | null | undefined | SessionEvaluationDefaultArgs> = $Result.GetResult<Prisma.$SessionEvaluationPayload, S>

  type SessionEvaluationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<SessionEvaluationFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SessionEvaluationCountAggregateInputType | true
    }

  export interface SessionEvaluationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SessionEvaluation'], meta: { name: 'SessionEvaluation' } }
    /**
     * Find zero or one SessionEvaluation that matches the filter.
     * @param {SessionEvaluationFindUniqueArgs} args - Arguments to find a SessionEvaluation
     * @example
     * // Get one SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SessionEvaluationFindUniqueArgs>(args: SelectSubset<T, SessionEvaluationFindUniqueArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one SessionEvaluation that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {SessionEvaluationFindUniqueOrThrowArgs} args - Arguments to find a SessionEvaluation
     * @example
     * // Get one SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SessionEvaluationFindUniqueOrThrowArgs>(args: SelectSubset<T, SessionEvaluationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SessionEvaluation that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationFindFirstArgs} args - Arguments to find a SessionEvaluation
     * @example
     * // Get one SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SessionEvaluationFindFirstArgs>(args?: SelectSubset<T, SessionEvaluationFindFirstArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first SessionEvaluation that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationFindFirstOrThrowArgs} args - Arguments to find a SessionEvaluation
     * @example
     * // Get one SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SessionEvaluationFindFirstOrThrowArgs>(args?: SelectSubset<T, SessionEvaluationFindFirstOrThrowArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more SessionEvaluations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SessionEvaluations
     * const sessionEvaluations = await prisma.sessionEvaluation.findMany()
     * 
     * // Get first 10 SessionEvaluations
     * const sessionEvaluations = await prisma.sessionEvaluation.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const sessionEvaluationWithIdOnly = await prisma.sessionEvaluation.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SessionEvaluationFindManyArgs>(args?: SelectSubset<T, SessionEvaluationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a SessionEvaluation.
     * @param {SessionEvaluationCreateArgs} args - Arguments to create a SessionEvaluation.
     * @example
     * // Create one SessionEvaluation
     * const SessionEvaluation = await prisma.sessionEvaluation.create({
     *   data: {
     *     // ... data to create a SessionEvaluation
     *   }
     * })
     * 
     */
    create<T extends SessionEvaluationCreateArgs>(args: SelectSubset<T, SessionEvaluationCreateArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many SessionEvaluations.
     * @param {SessionEvaluationCreateManyArgs} args - Arguments to create many SessionEvaluations.
     * @example
     * // Create many SessionEvaluations
     * const sessionEvaluation = await prisma.sessionEvaluation.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SessionEvaluationCreateManyArgs>(args?: SelectSubset<T, SessionEvaluationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SessionEvaluations and returns the data saved in the database.
     * @param {SessionEvaluationCreateManyAndReturnArgs} args - Arguments to create many SessionEvaluations.
     * @example
     * // Create many SessionEvaluations
     * const sessionEvaluation = await prisma.sessionEvaluation.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SessionEvaluations and only return the `id`
     * const sessionEvaluationWithIdOnly = await prisma.sessionEvaluation.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SessionEvaluationCreateManyAndReturnArgs>(args?: SelectSubset<T, SessionEvaluationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a SessionEvaluation.
     * @param {SessionEvaluationDeleteArgs} args - Arguments to delete one SessionEvaluation.
     * @example
     * // Delete one SessionEvaluation
     * const SessionEvaluation = await prisma.sessionEvaluation.delete({
     *   where: {
     *     // ... filter to delete one SessionEvaluation
     *   }
     * })
     * 
     */
    delete<T extends SessionEvaluationDeleteArgs>(args: SelectSubset<T, SessionEvaluationDeleteArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one SessionEvaluation.
     * @param {SessionEvaluationUpdateArgs} args - Arguments to update one SessionEvaluation.
     * @example
     * // Update one SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SessionEvaluationUpdateArgs>(args: SelectSubset<T, SessionEvaluationUpdateArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more SessionEvaluations.
     * @param {SessionEvaluationDeleteManyArgs} args - Arguments to filter SessionEvaluations to delete.
     * @example
     * // Delete a few SessionEvaluations
     * const { count } = await prisma.sessionEvaluation.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SessionEvaluationDeleteManyArgs>(args?: SelectSubset<T, SessionEvaluationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SessionEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SessionEvaluations
     * const sessionEvaluation = await prisma.sessionEvaluation.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SessionEvaluationUpdateManyArgs>(args: SelectSubset<T, SessionEvaluationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SessionEvaluations and returns the data updated in the database.
     * @param {SessionEvaluationUpdateManyAndReturnArgs} args - Arguments to update many SessionEvaluations.
     * @example
     * // Update many SessionEvaluations
     * const sessionEvaluation = await prisma.sessionEvaluation.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more SessionEvaluations and only return the `id`
     * const sessionEvaluationWithIdOnly = await prisma.sessionEvaluation.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends SessionEvaluationUpdateManyAndReturnArgs>(args: SelectSubset<T, SessionEvaluationUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one SessionEvaluation.
     * @param {SessionEvaluationUpsertArgs} args - Arguments to update or create a SessionEvaluation.
     * @example
     * // Update or create a SessionEvaluation
     * const sessionEvaluation = await prisma.sessionEvaluation.upsert({
     *   create: {
     *     // ... data to create a SessionEvaluation
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SessionEvaluation we want to update
     *   }
     * })
     */
    upsert<T extends SessionEvaluationUpsertArgs>(args: SelectSubset<T, SessionEvaluationUpsertArgs<ExtArgs>>): Prisma__SessionEvaluationClient<$Result.GetResult<Prisma.$SessionEvaluationPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of SessionEvaluations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationCountArgs} args - Arguments to filter SessionEvaluations to count.
     * @example
     * // Count the number of SessionEvaluations
     * const count = await prisma.sessionEvaluation.count({
     *   where: {
     *     // ... the filter for the SessionEvaluations we want to count
     *   }
     * })
    **/
    count<T extends SessionEvaluationCountArgs>(
      args?: Subset<T, SessionEvaluationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SessionEvaluationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SessionEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SessionEvaluationAggregateArgs>(args: Subset<T, SessionEvaluationAggregateArgs>): Prisma.PrismaPromise<GetSessionEvaluationAggregateType<T>>

    /**
     * Group by SessionEvaluation.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SessionEvaluationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SessionEvaluationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SessionEvaluationGroupByArgs['orderBy'] }
        : { orderBy?: SessionEvaluationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SessionEvaluationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSessionEvaluationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SessionEvaluation model
   */
  readonly fields: SessionEvaluationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SessionEvaluation.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SessionEvaluationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    session<T extends InterviewSessionDefaultArgs<ExtArgs> = {}>(args?: Subset<T, InterviewSessionDefaultArgs<ExtArgs>>): Prisma__InterviewSessionClient<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SessionEvaluation model
   */
  interface SessionEvaluationFieldRefs {
    readonly id: FieldRef<"SessionEvaluation", 'Int'>
    readonly sessionId: FieldRef<"SessionEvaluation", 'Int'>
    readonly overallScore: FieldRef<"SessionEvaluation", 'Float'>
    readonly verdict: FieldRef<"SessionEvaluation", 'Verdict'>
    readonly summary: FieldRef<"SessionEvaluation", 'String'>
    readonly strengths: FieldRef<"SessionEvaluation", 'Json'>
    readonly weaknesses: FieldRef<"SessionEvaluation", 'Json'>
    readonly avgUnderstanding: FieldRef<"SessionEvaluation", 'Float'>
    readonly avgCorrectness: FieldRef<"SessionEvaluation", 'Float'>
    readonly avgDepth: FieldRef<"SessionEvaluation", 'Float'>
    readonly avgClarity: FieldRef<"SessionEvaluation", 'Float'>
    readonly avgStructure: FieldRef<"SessionEvaluation", 'Float'>
    readonly avgPracticalThinking: FieldRef<"SessionEvaluation", 'Float'>
    readonly recommendation: FieldRef<"SessionEvaluation", 'String'>
    readonly rawResponse: FieldRef<"SessionEvaluation", 'Json'>
    readonly createdAt: FieldRef<"SessionEvaluation", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SessionEvaluation findUnique
   */
  export type SessionEvaluationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SessionEvaluation to fetch.
     */
    where: SessionEvaluationWhereUniqueInput
  }

  /**
   * SessionEvaluation findUniqueOrThrow
   */
  export type SessionEvaluationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SessionEvaluation to fetch.
     */
    where: SessionEvaluationWhereUniqueInput
  }

  /**
   * SessionEvaluation findFirst
   */
  export type SessionEvaluationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SessionEvaluation to fetch.
     */
    where?: SessionEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionEvaluations to fetch.
     */
    orderBy?: SessionEvaluationOrderByWithRelationInput | SessionEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionEvaluations.
     */
    cursor?: SessionEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionEvaluations.
     */
    distinct?: SessionEvaluationScalarFieldEnum | SessionEvaluationScalarFieldEnum[]
  }

  /**
   * SessionEvaluation findFirstOrThrow
   */
  export type SessionEvaluationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SessionEvaluation to fetch.
     */
    where?: SessionEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionEvaluations to fetch.
     */
    orderBy?: SessionEvaluationOrderByWithRelationInput | SessionEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SessionEvaluations.
     */
    cursor?: SessionEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionEvaluations.
     */
    distinct?: SessionEvaluationScalarFieldEnum | SessionEvaluationScalarFieldEnum[]
  }

  /**
   * SessionEvaluation findMany
   */
  export type SessionEvaluationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter, which SessionEvaluations to fetch.
     */
    where?: SessionEvaluationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SessionEvaluations to fetch.
     */
    orderBy?: SessionEvaluationOrderByWithRelationInput | SessionEvaluationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SessionEvaluations.
     */
    cursor?: SessionEvaluationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SessionEvaluations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SessionEvaluations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SessionEvaluations.
     */
    distinct?: SessionEvaluationScalarFieldEnum | SessionEvaluationScalarFieldEnum[]
  }

  /**
   * SessionEvaluation create
   */
  export type SessionEvaluationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to create a SessionEvaluation.
     */
    data: XOR<SessionEvaluationCreateInput, SessionEvaluationUncheckedCreateInput>
  }

  /**
   * SessionEvaluation createMany
   */
  export type SessionEvaluationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SessionEvaluations.
     */
    data: SessionEvaluationCreateManyInput | SessionEvaluationCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * SessionEvaluation createManyAndReturn
   */
  export type SessionEvaluationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * The data used to create many SessionEvaluations.
     */
    data: SessionEvaluationCreateManyInput | SessionEvaluationCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * SessionEvaluation update
   */
  export type SessionEvaluationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * The data needed to update a SessionEvaluation.
     */
    data: XOR<SessionEvaluationUpdateInput, SessionEvaluationUncheckedUpdateInput>
    /**
     * Choose, which SessionEvaluation to update.
     */
    where: SessionEvaluationWhereUniqueInput
  }

  /**
   * SessionEvaluation updateMany
   */
  export type SessionEvaluationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SessionEvaluations.
     */
    data: XOR<SessionEvaluationUpdateManyMutationInput, SessionEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which SessionEvaluations to update
     */
    where?: SessionEvaluationWhereInput
    /**
     * Limit how many SessionEvaluations to update.
     */
    limit?: number
  }

  /**
   * SessionEvaluation updateManyAndReturn
   */
  export type SessionEvaluationUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * The data used to update SessionEvaluations.
     */
    data: XOR<SessionEvaluationUpdateManyMutationInput, SessionEvaluationUncheckedUpdateManyInput>
    /**
     * Filter which SessionEvaluations to update
     */
    where?: SessionEvaluationWhereInput
    /**
     * Limit how many SessionEvaluations to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * SessionEvaluation upsert
   */
  export type SessionEvaluationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * The filter to search for the SessionEvaluation to update in case it exists.
     */
    where: SessionEvaluationWhereUniqueInput
    /**
     * In case the SessionEvaluation found by the `where` argument doesn't exist, create a new SessionEvaluation with this data.
     */
    create: XOR<SessionEvaluationCreateInput, SessionEvaluationUncheckedCreateInput>
    /**
     * In case the SessionEvaluation was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SessionEvaluationUpdateInput, SessionEvaluationUncheckedUpdateInput>
  }

  /**
   * SessionEvaluation delete
   */
  export type SessionEvaluationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
    /**
     * Filter which SessionEvaluation to delete.
     */
    where: SessionEvaluationWhereUniqueInput
  }

  /**
   * SessionEvaluation deleteMany
   */
  export type SessionEvaluationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SessionEvaluations to delete
     */
    where?: SessionEvaluationWhereInput
    /**
     * Limit how many SessionEvaluations to delete.
     */
    limit?: number
  }

  /**
   * SessionEvaluation without action
   */
  export type SessionEvaluationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SessionEvaluation
     */
    select?: SessionEvaluationSelect<ExtArgs> | null
    /**
     * Omit specific fields from the SessionEvaluation
     */
    omit?: SessionEvaluationOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: SessionEvaluationInclude<ExtArgs> | null
  }


  /**
   * Model Role
   */

  export type AggregateRole = {
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  export type RoleAvgAggregateOutputType = {
    id: number | null
  }

  export type RoleSumAggregateOutputType = {
    id: number | null
  }

  export type RoleMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
  }

  export type RoleMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
  }

  export type RoleCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    _all: number
  }


  export type RoleAvgAggregateInputType = {
    id?: true
  }

  export type RoleSumAggregateInputType = {
    id?: true
  }

  export type RoleMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
  }

  export type RoleMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
  }

  export type RoleCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    _all?: true
  }

  export type RoleAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Role to aggregate.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Roles
    **/
    _count?: true | RoleCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: RoleAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: RoleSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: RoleMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: RoleMaxAggregateInputType
  }

  export type GetRoleAggregateType<T extends RoleAggregateArgs> = {
        [P in keyof T & keyof AggregateRole]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRole[P]>
      : GetScalarType<T[P], AggregateRole[P]>
  }




  export type RoleGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: RoleWhereInput
    orderBy?: RoleOrderByWithAggregationInput | RoleOrderByWithAggregationInput[]
    by: RoleScalarFieldEnum[] | RoleScalarFieldEnum
    having?: RoleScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: RoleCountAggregateInputType | true
    _avg?: RoleAvgAggregateInputType
    _sum?: RoleSumAggregateInputType
    _min?: RoleMinAggregateInputType
    _max?: RoleMaxAggregateInputType
  }

  export type RoleGroupByOutputType = {
    id: number
    name: string
    createdAt: Date
    _count: RoleCountAggregateOutputType | null
    _avg: RoleAvgAggregateOutputType | null
    _sum: RoleSumAggregateOutputType | null
    _min: RoleMinAggregateOutputType | null
    _max: RoleMaxAggregateOutputType | null
  }

  type GetRoleGroupByPayload<T extends RoleGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<RoleGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof RoleGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RoleGroupByOutputType[P]>
            : GetScalarType<T[P], RoleGroupByOutputType[P]>
        }
      >
    >


  export type RoleSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
    sessions?: boolean | Role$sessionsArgs<ExtArgs>
    questions?: boolean | Role$questionsArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["role"]>

  export type RoleSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["role"]>

  export type RoleSelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }

  export type RoleOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id" | "name" | "createdAt", ExtArgs["result"]["role"]>
  export type RoleInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sessions?: boolean | Role$sessionsArgs<ExtArgs>
    questions?: boolean | Role$questionsArgs<ExtArgs>
    _count?: boolean | RoleCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type RoleIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type RoleIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $RolePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Role"
    objects: {
      sessions: Prisma.$InterviewSessionPayload<ExtArgs>[]
      questions: Prisma.$QuestionPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      createdAt: Date
    }, ExtArgs["result"]["role"]>
    composites: {}
  }

  type RoleGetPayload<S extends boolean | null | undefined | RoleDefaultArgs> = $Result.GetResult<Prisma.$RolePayload, S>

  type RoleCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<RoleFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: RoleCountAggregateInputType | true
    }

  export interface RoleDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Role'], meta: { name: 'Role' } }
    /**
     * Find zero or one Role that matches the filter.
     * @param {RoleFindUniqueArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RoleFindUniqueArgs>(args: SelectSubset<T, RoleFindUniqueArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Role that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RoleFindUniqueOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RoleFindUniqueOrThrowArgs>(args: SelectSubset<T, RoleFindUniqueOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RoleFindFirstArgs>(args?: SelectSubset<T, RoleFindFirstArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Role that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindFirstOrThrowArgs} args - Arguments to find a Role
     * @example
     * // Get one Role
     * const role = await prisma.role.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RoleFindFirstOrThrowArgs>(args?: SelectSubset<T, RoleFindFirstOrThrowArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Roles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Roles
     * const roles = await prisma.role.findMany()
     * 
     * // Get first 10 Roles
     * const roles = await prisma.role.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const roleWithIdOnly = await prisma.role.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends RoleFindManyArgs>(args?: SelectSubset<T, RoleFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Role.
     * @param {RoleCreateArgs} args - Arguments to create a Role.
     * @example
     * // Create one Role
     * const Role = await prisma.role.create({
     *   data: {
     *     // ... data to create a Role
     *   }
     * })
     * 
     */
    create<T extends RoleCreateArgs>(args: SelectSubset<T, RoleCreateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Roles.
     * @param {RoleCreateManyArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends RoleCreateManyArgs>(args?: SelectSubset<T, RoleCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Roles and returns the data saved in the database.
     * @param {RoleCreateManyAndReturnArgs} args - Arguments to create many Roles.
     * @example
     * // Create many Roles
     * const role = await prisma.role.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends RoleCreateManyAndReturnArgs>(args?: SelectSubset<T, RoleCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Role.
     * @param {RoleDeleteArgs} args - Arguments to delete one Role.
     * @example
     * // Delete one Role
     * const Role = await prisma.role.delete({
     *   where: {
     *     // ... filter to delete one Role
     *   }
     * })
     * 
     */
    delete<T extends RoleDeleteArgs>(args: SelectSubset<T, RoleDeleteArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Role.
     * @param {RoleUpdateArgs} args - Arguments to update one Role.
     * @example
     * // Update one Role
     * const role = await prisma.role.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends RoleUpdateArgs>(args: SelectSubset<T, RoleUpdateArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Roles.
     * @param {RoleDeleteManyArgs} args - Arguments to filter Roles to delete.
     * @example
     * // Delete a few Roles
     * const { count } = await prisma.role.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends RoleDeleteManyArgs>(args?: SelectSubset<T, RoleDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends RoleUpdateManyArgs>(args: SelectSubset<T, RoleUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Roles and returns the data updated in the database.
     * @param {RoleUpdateManyAndReturnArgs} args - Arguments to update many Roles.
     * @example
     * // Update many Roles
     * const role = await prisma.role.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Roles and only return the `id`
     * const roleWithIdOnly = await prisma.role.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends RoleUpdateManyAndReturnArgs>(args: SelectSubset<T, RoleUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Role.
     * @param {RoleUpsertArgs} args - Arguments to update or create a Role.
     * @example
     * // Update or create a Role
     * const role = await prisma.role.upsert({
     *   create: {
     *     // ... data to create a Role
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Role we want to update
     *   }
     * })
     */
    upsert<T extends RoleUpsertArgs>(args: SelectSubset<T, RoleUpsertArgs<ExtArgs>>): Prisma__RoleClient<$Result.GetResult<Prisma.$RolePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Roles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleCountArgs} args - Arguments to filter Roles to count.
     * @example
     * // Count the number of Roles
     * const count = await prisma.role.count({
     *   where: {
     *     // ... the filter for the Roles we want to count
     *   }
     * })
    **/
    count<T extends RoleCountArgs>(
      args?: Subset<T, RoleCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], RoleCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends RoleAggregateArgs>(args: Subset<T, RoleAggregateArgs>): Prisma.PrismaPromise<GetRoleAggregateType<T>>

    /**
     * Group by Role.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RoleGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends RoleGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RoleGroupByArgs['orderBy'] }
        : { orderBy?: RoleGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, RoleGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetRoleGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Role model
   */
  readonly fields: RoleFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Role.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RoleClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sessions<T extends Role$sessionsArgs<ExtArgs> = {}>(args?: Subset<T, Role$sessionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$InterviewSessionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    questions<T extends Role$questionsArgs<ExtArgs> = {}>(args?: Subset<T, Role$questionsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$QuestionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Role model
   */
  interface RoleFieldRefs {
    readonly id: FieldRef<"Role", 'Int'>
    readonly name: FieldRef<"Role", 'String'>
    readonly createdAt: FieldRef<"Role", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Role findUnique
   */
  export type RoleFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findUniqueOrThrow
   */
  export type RoleFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role findFirst
   */
  export type RoleFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findFirstOrThrow
   */
  export type RoleFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Role to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role findMany
   */
  export type RoleFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter, which Roles to fetch.
     */
    where?: RoleWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Roles to fetch.
     */
    orderBy?: RoleOrderByWithRelationInput | RoleOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Roles.
     */
    cursor?: RoleWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Roles from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Roles.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Roles.
     */
    distinct?: RoleScalarFieldEnum | RoleScalarFieldEnum[]
  }

  /**
   * Role create
   */
  export type RoleCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to create a Role.
     */
    data: XOR<RoleCreateInput, RoleUncheckedCreateInput>
  }

  /**
   * Role createMany
   */
  export type RoleCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role createManyAndReturn
   */
  export type RoleCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to create many Roles.
     */
    data: RoleCreateManyInput | RoleCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * Role update
   */
  export type RoleUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The data needed to update a Role.
     */
    data: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
    /**
     * Choose, which Role to update.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role updateMany
   */
  export type RoleUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role updateManyAndReturn
   */
  export type RoleUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * The data used to update Roles.
     */
    data: XOR<RoleUpdateManyMutationInput, RoleUncheckedUpdateManyInput>
    /**
     * Filter which Roles to update
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to update.
     */
    limit?: number
  }

  /**
   * Role upsert
   */
  export type RoleUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * The filter to search for the Role to update in case it exists.
     */
    where: RoleWhereUniqueInput
    /**
     * In case the Role found by the `where` argument doesn't exist, create a new Role with this data.
     */
    create: XOR<RoleCreateInput, RoleUncheckedCreateInput>
    /**
     * In case the Role was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RoleUpdateInput, RoleUncheckedUpdateInput>
  }

  /**
   * Role delete
   */
  export type RoleDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
    /**
     * Filter which Role to delete.
     */
    where: RoleWhereUniqueInput
  }

  /**
   * Role deleteMany
   */
  export type RoleDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Roles to delete
     */
    where?: RoleWhereInput
    /**
     * Limit how many Roles to delete.
     */
    limit?: number
  }

  /**
   * Role.sessions
   */
  export type Role$sessionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the InterviewSession
     */
    select?: InterviewSessionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the InterviewSession
     */
    omit?: InterviewSessionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InterviewSessionInclude<ExtArgs> | null
    where?: InterviewSessionWhereInput
    orderBy?: InterviewSessionOrderByWithRelationInput | InterviewSessionOrderByWithRelationInput[]
    cursor?: InterviewSessionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: InterviewSessionScalarFieldEnum | InterviewSessionScalarFieldEnum[]
  }

  /**
   * Role.questions
   */
  export type Role$questionsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Question
     */
    select?: QuestionSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Question
     */
    omit?: QuestionOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: QuestionInclude<ExtArgs> | null
    where?: QuestionWhereInput
    orderBy?: QuestionOrderByWithRelationInput | QuestionOrderByWithRelationInput[]
    cursor?: QuestionWhereUniqueInput
    take?: number
    skip?: number
    distinct?: QuestionScalarFieldEnum | QuestionScalarFieldEnum[]
  }

  /**
   * Role without action
   */
  export type RoleDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Role
     */
    select?: RoleSelect<ExtArgs> | null
    /**
     * Omit specific fields from the Role
     */
    omit?: RoleOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RoleInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const InterviewSessionScalarFieldEnum: {
    id: 'id',
    candidateName: 'candidateName',
    roleId: 'roleId',
    level: 'level',
    meetingLink: 'meetingLink',
    startedAt: 'startedAt',
    endedAt: 'endedAt',
    createdAt: 'createdAt'
  };

  export type InterviewSessionScalarFieldEnum = (typeof InterviewSessionScalarFieldEnum)[keyof typeof InterviewSessionScalarFieldEnum]


  export const QuestionScalarFieldEnum: {
    id: 'id',
    roleId: 'roleId',
    level: 'level',
    text: 'text',
    createdAt: 'createdAt'
  };

  export type QuestionScalarFieldEnum = (typeof QuestionScalarFieldEnum)[keyof typeof QuestionScalarFieldEnum]


  export const AnswerScalarFieldEnum: {
    id: 'id',
    sessionId: 'sessionId',
    questionId: 'questionId',
    transcript: 'transcript',
    createdAt: 'createdAt'
  };

  export type AnswerScalarFieldEnum = (typeof AnswerScalarFieldEnum)[keyof typeof AnswerScalarFieldEnum]


  export const AnswerEvaluationScalarFieldEnum: {
    id: 'id',
    answerId: 'answerId',
    score: 'score',
    verdict: 'verdict',
    summary: 'summary',
    strengths: 'strengths',
    weaknesses: 'weaknesses',
    understanding: 'understanding',
    correctness: 'correctness',
    depth: 'depth',
    clarity: 'clarity',
    structure: 'structure',
    practicalThinking: 'practicalThinking',
    rawResponse: 'rawResponse',
    createdAt: 'createdAt'
  };

  export type AnswerEvaluationScalarFieldEnum = (typeof AnswerEvaluationScalarFieldEnum)[keyof typeof AnswerEvaluationScalarFieldEnum]


  export const SessionEvaluationScalarFieldEnum: {
    id: 'id',
    sessionId: 'sessionId',
    overallScore: 'overallScore',
    verdict: 'verdict',
    summary: 'summary',
    strengths: 'strengths',
    weaknesses: 'weaknesses',
    avgUnderstanding: 'avgUnderstanding',
    avgCorrectness: 'avgCorrectness',
    avgDepth: 'avgDepth',
    avgClarity: 'avgClarity',
    avgStructure: 'avgStructure',
    avgPracticalThinking: 'avgPracticalThinking',
    recommendation: 'recommendation',
    rawResponse: 'rawResponse',
    createdAt: 'createdAt'
  };

  export type SessionEvaluationScalarFieldEnum = (typeof SessionEvaluationScalarFieldEnum)[keyof typeof SessionEvaluationScalarFieldEnum]


  export const RoleScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt'
  };

  export type RoleScalarFieldEnum = (typeof RoleScalarFieldEnum)[keyof typeof RoleScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const JsonNullValueInput: {
    JsonNull: typeof JsonNull
  };

  export type JsonNullValueInput = (typeof JsonNullValueInput)[keyof typeof JsonNullValueInput]


  export const NullableJsonNullValueInput: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull
  };

  export type NullableJsonNullValueInput = (typeof NullableJsonNullValueInput)[keyof typeof NullableJsonNullValueInput]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  export const JsonNullValueFilter: {
    DbNull: typeof DbNull,
    JsonNull: typeof JsonNull,
    AnyNull: typeof AnyNull
  };

  export type JsonNullValueFilter = (typeof JsonNullValueFilter)[keyof typeof JsonNullValueFilter]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'ExperienceLevel'
   */
  export type EnumExperienceLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExperienceLevel'>
    


  /**
   * Reference to a field of type 'ExperienceLevel[]'
   */
  export type ListEnumExperienceLevelFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'ExperienceLevel[]'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    


  /**
   * Reference to a field of type 'Verdict'
   */
  export type EnumVerdictFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Verdict'>
    


  /**
   * Reference to a field of type 'Verdict[]'
   */
  export type ListEnumVerdictFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Verdict[]'>
    


  /**
   * Reference to a field of type 'Json'
   */
  export type JsonFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Json'>
    


  /**
   * Reference to a field of type 'QueryMode'
   */
  export type EnumQueryModeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'QueryMode'>
    
  /**
   * Deep Input Types
   */


  export type InterviewSessionWhereInput = {
    AND?: InterviewSessionWhereInput | InterviewSessionWhereInput[]
    OR?: InterviewSessionWhereInput[]
    NOT?: InterviewSessionWhereInput | InterviewSessionWhereInput[]
    id?: IntFilter<"InterviewSession"> | number
    candidateName?: StringFilter<"InterviewSession"> | string
    roleId?: IntFilter<"InterviewSession"> | number
    level?: EnumExperienceLevelFilter<"InterviewSession"> | $Enums.ExperienceLevel
    meetingLink?: StringNullableFilter<"InterviewSession"> | string | null
    startedAt?: DateTimeFilter<"InterviewSession"> | Date | string
    endedAt?: DateTimeNullableFilter<"InterviewSession"> | Date | string | null
    createdAt?: DateTimeFilter<"InterviewSession"> | Date | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    answers?: AnswerListRelationFilter
    finalEvaluation?: XOR<SessionEvaluationNullableScalarRelationFilter, SessionEvaluationWhereInput> | null
  }

  export type InterviewSessionOrderByWithRelationInput = {
    id?: SortOrder
    candidateName?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    meetingLink?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    role?: RoleOrderByWithRelationInput
    answers?: AnswerOrderByRelationAggregateInput
    finalEvaluation?: SessionEvaluationOrderByWithRelationInput
  }

  export type InterviewSessionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: InterviewSessionWhereInput | InterviewSessionWhereInput[]
    OR?: InterviewSessionWhereInput[]
    NOT?: InterviewSessionWhereInput | InterviewSessionWhereInput[]
    candidateName?: StringFilter<"InterviewSession"> | string
    roleId?: IntFilter<"InterviewSession"> | number
    level?: EnumExperienceLevelFilter<"InterviewSession"> | $Enums.ExperienceLevel
    meetingLink?: StringNullableFilter<"InterviewSession"> | string | null
    startedAt?: DateTimeFilter<"InterviewSession"> | Date | string
    endedAt?: DateTimeNullableFilter<"InterviewSession"> | Date | string | null
    createdAt?: DateTimeFilter<"InterviewSession"> | Date | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    answers?: AnswerListRelationFilter
    finalEvaluation?: XOR<SessionEvaluationNullableScalarRelationFilter, SessionEvaluationWhereInput> | null
  }, "id">

  export type InterviewSessionOrderByWithAggregationInput = {
    id?: SortOrder
    candidateName?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    meetingLink?: SortOrderInput | SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: InterviewSessionCountOrderByAggregateInput
    _avg?: InterviewSessionAvgOrderByAggregateInput
    _max?: InterviewSessionMaxOrderByAggregateInput
    _min?: InterviewSessionMinOrderByAggregateInput
    _sum?: InterviewSessionSumOrderByAggregateInput
  }

  export type InterviewSessionScalarWhereWithAggregatesInput = {
    AND?: InterviewSessionScalarWhereWithAggregatesInput | InterviewSessionScalarWhereWithAggregatesInput[]
    OR?: InterviewSessionScalarWhereWithAggregatesInput[]
    NOT?: InterviewSessionScalarWhereWithAggregatesInput | InterviewSessionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"InterviewSession"> | number
    candidateName?: StringWithAggregatesFilter<"InterviewSession"> | string
    roleId?: IntWithAggregatesFilter<"InterviewSession"> | number
    level?: EnumExperienceLevelWithAggregatesFilter<"InterviewSession"> | $Enums.ExperienceLevel
    meetingLink?: StringNullableWithAggregatesFilter<"InterviewSession"> | string | null
    startedAt?: DateTimeWithAggregatesFilter<"InterviewSession"> | Date | string
    endedAt?: DateTimeNullableWithAggregatesFilter<"InterviewSession"> | Date | string | null
    createdAt?: DateTimeWithAggregatesFilter<"InterviewSession"> | Date | string
  }

  export type QuestionWhereInput = {
    AND?: QuestionWhereInput | QuestionWhereInput[]
    OR?: QuestionWhereInput[]
    NOT?: QuestionWhereInput | QuestionWhereInput[]
    id?: IntFilter<"Question"> | number
    roleId?: IntFilter<"Question"> | number
    level?: EnumExperienceLevelFilter<"Question"> | $Enums.ExperienceLevel
    text?: StringFilter<"Question"> | string
    createdAt?: DateTimeFilter<"Question"> | Date | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    answers?: AnswerListRelationFilter
    followUps?: QuestionListRelationFilter
    followUpOf?: QuestionListRelationFilter
  }

  export type QuestionOrderByWithRelationInput = {
    id?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    text?: SortOrder
    createdAt?: SortOrder
    role?: RoleOrderByWithRelationInput
    answers?: AnswerOrderByRelationAggregateInput
    followUps?: QuestionOrderByRelationAggregateInput
    followUpOf?: QuestionOrderByRelationAggregateInput
  }

  export type QuestionWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: QuestionWhereInput | QuestionWhereInput[]
    OR?: QuestionWhereInput[]
    NOT?: QuestionWhereInput | QuestionWhereInput[]
    roleId?: IntFilter<"Question"> | number
    level?: EnumExperienceLevelFilter<"Question"> | $Enums.ExperienceLevel
    text?: StringFilter<"Question"> | string
    createdAt?: DateTimeFilter<"Question"> | Date | string
    role?: XOR<RoleScalarRelationFilter, RoleWhereInput>
    answers?: AnswerListRelationFilter
    followUps?: QuestionListRelationFilter
    followUpOf?: QuestionListRelationFilter
  }, "id">

  export type QuestionOrderByWithAggregationInput = {
    id?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    text?: SortOrder
    createdAt?: SortOrder
    _count?: QuestionCountOrderByAggregateInput
    _avg?: QuestionAvgOrderByAggregateInput
    _max?: QuestionMaxOrderByAggregateInput
    _min?: QuestionMinOrderByAggregateInput
    _sum?: QuestionSumOrderByAggregateInput
  }

  export type QuestionScalarWhereWithAggregatesInput = {
    AND?: QuestionScalarWhereWithAggregatesInput | QuestionScalarWhereWithAggregatesInput[]
    OR?: QuestionScalarWhereWithAggregatesInput[]
    NOT?: QuestionScalarWhereWithAggregatesInput | QuestionScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Question"> | number
    roleId?: IntWithAggregatesFilter<"Question"> | number
    level?: EnumExperienceLevelWithAggregatesFilter<"Question"> | $Enums.ExperienceLevel
    text?: StringWithAggregatesFilter<"Question"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Question"> | Date | string
  }

  export type AnswerWhereInput = {
    AND?: AnswerWhereInput | AnswerWhereInput[]
    OR?: AnswerWhereInput[]
    NOT?: AnswerWhereInput | AnswerWhereInput[]
    id?: IntFilter<"Answer"> | number
    sessionId?: IntFilter<"Answer"> | number
    questionId?: IntFilter<"Answer"> | number
    transcript?: StringFilter<"Answer"> | string
    createdAt?: DateTimeFilter<"Answer"> | Date | string
    session?: XOR<InterviewSessionScalarRelationFilter, InterviewSessionWhereInput>
    question?: XOR<QuestionScalarRelationFilter, QuestionWhereInput>
    aiEvaluation?: XOR<AnswerEvaluationNullableScalarRelationFilter, AnswerEvaluationWhereInput> | null
  }

  export type AnswerOrderByWithRelationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
    transcript?: SortOrder
    createdAt?: SortOrder
    session?: InterviewSessionOrderByWithRelationInput
    question?: QuestionOrderByWithRelationInput
    aiEvaluation?: AnswerEvaluationOrderByWithRelationInput
  }

  export type AnswerWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AnswerWhereInput | AnswerWhereInput[]
    OR?: AnswerWhereInput[]
    NOT?: AnswerWhereInput | AnswerWhereInput[]
    sessionId?: IntFilter<"Answer"> | number
    questionId?: IntFilter<"Answer"> | number
    transcript?: StringFilter<"Answer"> | string
    createdAt?: DateTimeFilter<"Answer"> | Date | string
    session?: XOR<InterviewSessionScalarRelationFilter, InterviewSessionWhereInput>
    question?: XOR<QuestionScalarRelationFilter, QuestionWhereInput>
    aiEvaluation?: XOR<AnswerEvaluationNullableScalarRelationFilter, AnswerEvaluationWhereInput> | null
  }, "id">

  export type AnswerOrderByWithAggregationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
    transcript?: SortOrder
    createdAt?: SortOrder
    _count?: AnswerCountOrderByAggregateInput
    _avg?: AnswerAvgOrderByAggregateInput
    _max?: AnswerMaxOrderByAggregateInput
    _min?: AnswerMinOrderByAggregateInput
    _sum?: AnswerSumOrderByAggregateInput
  }

  export type AnswerScalarWhereWithAggregatesInput = {
    AND?: AnswerScalarWhereWithAggregatesInput | AnswerScalarWhereWithAggregatesInput[]
    OR?: AnswerScalarWhereWithAggregatesInput[]
    NOT?: AnswerScalarWhereWithAggregatesInput | AnswerScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Answer"> | number
    sessionId?: IntWithAggregatesFilter<"Answer"> | number
    questionId?: IntWithAggregatesFilter<"Answer"> | number
    transcript?: StringWithAggregatesFilter<"Answer"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Answer"> | Date | string
  }

  export type AnswerEvaluationWhereInput = {
    AND?: AnswerEvaluationWhereInput | AnswerEvaluationWhereInput[]
    OR?: AnswerEvaluationWhereInput[]
    NOT?: AnswerEvaluationWhereInput | AnswerEvaluationWhereInput[]
    id?: IntFilter<"AnswerEvaluation"> | number
    answerId?: IntFilter<"AnswerEvaluation"> | number
    score?: FloatFilter<"AnswerEvaluation"> | number
    verdict?: EnumVerdictFilter<"AnswerEvaluation"> | $Enums.Verdict
    summary?: StringFilter<"AnswerEvaluation"> | string
    strengths?: JsonFilter<"AnswerEvaluation">
    weaknesses?: JsonFilter<"AnswerEvaluation">
    understanding?: IntFilter<"AnswerEvaluation"> | number
    correctness?: IntFilter<"AnswerEvaluation"> | number
    depth?: IntFilter<"AnswerEvaluation"> | number
    clarity?: IntFilter<"AnswerEvaluation"> | number
    structure?: IntFilter<"AnswerEvaluation"> | number
    practicalThinking?: IntFilter<"AnswerEvaluation"> | number
    rawResponse?: JsonNullableFilter<"AnswerEvaluation">
    createdAt?: DateTimeFilter<"AnswerEvaluation"> | Date | string
    answer?: XOR<AnswerScalarRelationFilter, AnswerWhereInput>
  }

  export type AnswerEvaluationOrderByWithRelationInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
    rawResponse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    answer?: AnswerOrderByWithRelationInput
  }

  export type AnswerEvaluationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    answerId?: number
    AND?: AnswerEvaluationWhereInput | AnswerEvaluationWhereInput[]
    OR?: AnswerEvaluationWhereInput[]
    NOT?: AnswerEvaluationWhereInput | AnswerEvaluationWhereInput[]
    score?: FloatFilter<"AnswerEvaluation"> | number
    verdict?: EnumVerdictFilter<"AnswerEvaluation"> | $Enums.Verdict
    summary?: StringFilter<"AnswerEvaluation"> | string
    strengths?: JsonFilter<"AnswerEvaluation">
    weaknesses?: JsonFilter<"AnswerEvaluation">
    understanding?: IntFilter<"AnswerEvaluation"> | number
    correctness?: IntFilter<"AnswerEvaluation"> | number
    depth?: IntFilter<"AnswerEvaluation"> | number
    clarity?: IntFilter<"AnswerEvaluation"> | number
    structure?: IntFilter<"AnswerEvaluation"> | number
    practicalThinking?: IntFilter<"AnswerEvaluation"> | number
    rawResponse?: JsonNullableFilter<"AnswerEvaluation">
    createdAt?: DateTimeFilter<"AnswerEvaluation"> | Date | string
    answer?: XOR<AnswerScalarRelationFilter, AnswerWhereInput>
  }, "id" | "answerId">

  export type AnswerEvaluationOrderByWithAggregationInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
    rawResponse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: AnswerEvaluationCountOrderByAggregateInput
    _avg?: AnswerEvaluationAvgOrderByAggregateInput
    _max?: AnswerEvaluationMaxOrderByAggregateInput
    _min?: AnswerEvaluationMinOrderByAggregateInput
    _sum?: AnswerEvaluationSumOrderByAggregateInput
  }

  export type AnswerEvaluationScalarWhereWithAggregatesInput = {
    AND?: AnswerEvaluationScalarWhereWithAggregatesInput | AnswerEvaluationScalarWhereWithAggregatesInput[]
    OR?: AnswerEvaluationScalarWhereWithAggregatesInput[]
    NOT?: AnswerEvaluationScalarWhereWithAggregatesInput | AnswerEvaluationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    answerId?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    score?: FloatWithAggregatesFilter<"AnswerEvaluation"> | number
    verdict?: EnumVerdictWithAggregatesFilter<"AnswerEvaluation"> | $Enums.Verdict
    summary?: StringWithAggregatesFilter<"AnswerEvaluation"> | string
    strengths?: JsonWithAggregatesFilter<"AnswerEvaluation">
    weaknesses?: JsonWithAggregatesFilter<"AnswerEvaluation">
    understanding?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    correctness?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    depth?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    clarity?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    structure?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    practicalThinking?: IntWithAggregatesFilter<"AnswerEvaluation"> | number
    rawResponse?: JsonNullableWithAggregatesFilter<"AnswerEvaluation">
    createdAt?: DateTimeWithAggregatesFilter<"AnswerEvaluation"> | Date | string
  }

  export type SessionEvaluationWhereInput = {
    AND?: SessionEvaluationWhereInput | SessionEvaluationWhereInput[]
    OR?: SessionEvaluationWhereInput[]
    NOT?: SessionEvaluationWhereInput | SessionEvaluationWhereInput[]
    id?: IntFilter<"SessionEvaluation"> | number
    sessionId?: IntFilter<"SessionEvaluation"> | number
    overallScore?: FloatFilter<"SessionEvaluation"> | number
    verdict?: EnumVerdictFilter<"SessionEvaluation"> | $Enums.Verdict
    summary?: StringFilter<"SessionEvaluation"> | string
    strengths?: JsonFilter<"SessionEvaluation">
    weaknesses?: JsonFilter<"SessionEvaluation">
    avgUnderstanding?: FloatFilter<"SessionEvaluation"> | number
    avgCorrectness?: FloatFilter<"SessionEvaluation"> | number
    avgDepth?: FloatFilter<"SessionEvaluation"> | number
    avgClarity?: FloatFilter<"SessionEvaluation"> | number
    avgStructure?: FloatFilter<"SessionEvaluation"> | number
    avgPracticalThinking?: FloatFilter<"SessionEvaluation"> | number
    recommendation?: StringNullableFilter<"SessionEvaluation"> | string | null
    rawResponse?: JsonNullableFilter<"SessionEvaluation">
    createdAt?: DateTimeFilter<"SessionEvaluation"> | Date | string
    session?: XOR<InterviewSessionScalarRelationFilter, InterviewSessionWhereInput>
  }

  export type SessionEvaluationOrderByWithRelationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
    recommendation?: SortOrderInput | SortOrder
    rawResponse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    session?: InterviewSessionOrderByWithRelationInput
  }

  export type SessionEvaluationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    sessionId?: number
    AND?: SessionEvaluationWhereInput | SessionEvaluationWhereInput[]
    OR?: SessionEvaluationWhereInput[]
    NOT?: SessionEvaluationWhereInput | SessionEvaluationWhereInput[]
    overallScore?: FloatFilter<"SessionEvaluation"> | number
    verdict?: EnumVerdictFilter<"SessionEvaluation"> | $Enums.Verdict
    summary?: StringFilter<"SessionEvaluation"> | string
    strengths?: JsonFilter<"SessionEvaluation">
    weaknesses?: JsonFilter<"SessionEvaluation">
    avgUnderstanding?: FloatFilter<"SessionEvaluation"> | number
    avgCorrectness?: FloatFilter<"SessionEvaluation"> | number
    avgDepth?: FloatFilter<"SessionEvaluation"> | number
    avgClarity?: FloatFilter<"SessionEvaluation"> | number
    avgStructure?: FloatFilter<"SessionEvaluation"> | number
    avgPracticalThinking?: FloatFilter<"SessionEvaluation"> | number
    recommendation?: StringNullableFilter<"SessionEvaluation"> | string | null
    rawResponse?: JsonNullableFilter<"SessionEvaluation">
    createdAt?: DateTimeFilter<"SessionEvaluation"> | Date | string
    session?: XOR<InterviewSessionScalarRelationFilter, InterviewSessionWhereInput>
  }, "id" | "sessionId">

  export type SessionEvaluationOrderByWithAggregationInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
    recommendation?: SortOrderInput | SortOrder
    rawResponse?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: SessionEvaluationCountOrderByAggregateInput
    _avg?: SessionEvaluationAvgOrderByAggregateInput
    _max?: SessionEvaluationMaxOrderByAggregateInput
    _min?: SessionEvaluationMinOrderByAggregateInput
    _sum?: SessionEvaluationSumOrderByAggregateInput
  }

  export type SessionEvaluationScalarWhereWithAggregatesInput = {
    AND?: SessionEvaluationScalarWhereWithAggregatesInput | SessionEvaluationScalarWhereWithAggregatesInput[]
    OR?: SessionEvaluationScalarWhereWithAggregatesInput[]
    NOT?: SessionEvaluationScalarWhereWithAggregatesInput | SessionEvaluationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SessionEvaluation"> | number
    sessionId?: IntWithAggregatesFilter<"SessionEvaluation"> | number
    overallScore?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    verdict?: EnumVerdictWithAggregatesFilter<"SessionEvaluation"> | $Enums.Verdict
    summary?: StringWithAggregatesFilter<"SessionEvaluation"> | string
    strengths?: JsonWithAggregatesFilter<"SessionEvaluation">
    weaknesses?: JsonWithAggregatesFilter<"SessionEvaluation">
    avgUnderstanding?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    avgCorrectness?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    avgDepth?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    avgClarity?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    avgStructure?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    avgPracticalThinking?: FloatWithAggregatesFilter<"SessionEvaluation"> | number
    recommendation?: StringNullableWithAggregatesFilter<"SessionEvaluation"> | string | null
    rawResponse?: JsonNullableWithAggregatesFilter<"SessionEvaluation">
    createdAt?: DateTimeWithAggregatesFilter<"SessionEvaluation"> | Date | string
  }

  export type RoleWhereInput = {
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    id?: IntFilter<"Role"> | number
    name?: StringFilter<"Role"> | string
    createdAt?: DateTimeFilter<"Role"> | Date | string
    sessions?: InterviewSessionListRelationFilter
    questions?: QuestionListRelationFilter
  }

  export type RoleOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    sessions?: InterviewSessionOrderByRelationAggregateInput
    questions?: QuestionOrderByRelationAggregateInput
  }

  export type RoleWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: RoleWhereInput | RoleWhereInput[]
    OR?: RoleWhereInput[]
    NOT?: RoleWhereInput | RoleWhereInput[]
    createdAt?: DateTimeFilter<"Role"> | Date | string
    sessions?: InterviewSessionListRelationFilter
    questions?: QuestionListRelationFilter
  }, "id" | "name">

  export type RoleOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    _count?: RoleCountOrderByAggregateInput
    _avg?: RoleAvgOrderByAggregateInput
    _max?: RoleMaxOrderByAggregateInput
    _min?: RoleMinOrderByAggregateInput
    _sum?: RoleSumOrderByAggregateInput
  }

  export type RoleScalarWhereWithAggregatesInput = {
    AND?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    OR?: RoleScalarWhereWithAggregatesInput[]
    NOT?: RoleScalarWhereWithAggregatesInput | RoleScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Role"> | number
    name?: StringWithAggregatesFilter<"Role"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Role"> | Date | string
  }

  export type InterviewSessionCreateInput = {
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutSessionsInput
    answers?: AnswerCreateNestedManyWithoutSessionInput
    finalEvaluation?: SessionEvaluationCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionUncheckedCreateInput = {
    id?: number
    candidateName: string
    roleId: number
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutSessionInput
    finalEvaluation?: SessionEvaluationUncheckedCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionUpdateInput = {
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutSessionsNestedInput
    answers?: AnswerUpdateManyWithoutSessionNestedInput
    finalEvaluation?: SessionEvaluationUpdateOneWithoutSessionNestedInput
  }

  export type InterviewSessionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutSessionNestedInput
    finalEvaluation?: SessionEvaluationUncheckedUpdateOneWithoutSessionNestedInput
  }

  export type InterviewSessionCreateManyInput = {
    id?: number
    candidateName: string
    roleId: number
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type InterviewSessionUpdateManyMutationInput = {
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewSessionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QuestionCreateInput = {
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutQuestionsInput
    answers?: AnswerCreateNestedManyWithoutQuestionInput
    followUps?: QuestionCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionUncheckedCreateInput = {
    id?: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutQuestionInput
    followUps?: QuestionUncheckedCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionUncheckedCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionUpdateInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutQuestionsNestedInput
    answers?: AnswerUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUncheckedUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUncheckedUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionCreateManyInput = {
    id?: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
  }

  export type QuestionUpdateManyMutationInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QuestionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerCreateInput = {
    transcript: string
    createdAt?: Date | string
    session: InterviewSessionCreateNestedOneWithoutAnswersInput
    question: QuestionCreateNestedOneWithoutAnswersInput
    aiEvaluation?: AnswerEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type AnswerUncheckedCreateInput = {
    id?: number
    sessionId: number
    questionId: number
    transcript: string
    createdAt?: Date | string
    aiEvaluation?: AnswerEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type AnswerUpdateInput = {
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: InterviewSessionUpdateOneRequiredWithoutAnswersNestedInput
    question?: QuestionUpdateOneRequiredWithoutAnswersNestedInput
    aiEvaluation?: AnswerEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    aiEvaluation?: AnswerEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerCreateManyInput = {
    id?: number
    sessionId: number
    questionId: number
    transcript: string
    createdAt?: Date | string
  }

  export type AnswerUpdateManyMutationInput = {
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerEvaluationCreateInput = {
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    answer: AnswerCreateNestedOneWithoutAiEvaluationInput
  }

  export type AnswerEvaluationUncheckedCreateInput = {
    id?: number
    answerId: number
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnswerEvaluationUpdateInput = {
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answer?: AnswerUpdateOneRequiredWithoutAiEvaluationNestedInput
  }

  export type AnswerEvaluationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    answerId?: IntFieldUpdateOperationsInput | number
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerEvaluationCreateManyInput = {
    id?: number
    answerId: number
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnswerEvaluationUpdateManyMutationInput = {
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerEvaluationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    answerId?: IntFieldUpdateOperationsInput | number
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionEvaluationCreateInput = {
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation?: string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
    session: InterviewSessionCreateNestedOneWithoutFinalEvaluationInput
  }

  export type SessionEvaluationUncheckedCreateInput = {
    id?: number
    sessionId: number
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation?: string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SessionEvaluationUpdateInput = {
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: InterviewSessionUpdateOneRequiredWithoutFinalEvaluationNestedInput
  }

  export type SessionEvaluationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionEvaluationCreateManyInput = {
    id?: number
    sessionId: number
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation?: string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SessionEvaluationUpdateManyMutationInput = {
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionEvaluationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleCreateInput = {
    name: string
    createdAt?: Date | string
    sessions?: InterviewSessionCreateNestedManyWithoutRoleInput
    questions?: QuestionCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateInput = {
    id?: number
    name: string
    createdAt?: Date | string
    sessions?: InterviewSessionUncheckedCreateNestedManyWithoutRoleInput
    questions?: QuestionUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: InterviewSessionUpdateManyWithoutRoleNestedInput
    questions?: QuestionUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: InterviewSessionUncheckedUpdateManyWithoutRoleNestedInput
    questions?: QuestionUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type RoleCreateManyInput = {
    id?: number
    name: string
    createdAt?: Date | string
  }

  export type RoleUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type EnumExperienceLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.ExperienceLevel | EnumExperienceLevelFieldRefInput<$PrismaModel>
    in?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumExperienceLevelFilter<$PrismaModel> | $Enums.ExperienceLevel
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type RoleScalarRelationFilter = {
    is?: RoleWhereInput
    isNot?: RoleWhereInput
  }

  export type AnswerListRelationFilter = {
    every?: AnswerWhereInput
    some?: AnswerWhereInput
    none?: AnswerWhereInput
  }

  export type SessionEvaluationNullableScalarRelationFilter = {
    is?: SessionEvaluationWhereInput | null
    isNot?: SessionEvaluationWhereInput | null
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type AnswerOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type InterviewSessionCountOrderByAggregateInput = {
    id?: SortOrder
    candidateName?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    meetingLink?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewSessionAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type InterviewSessionMaxOrderByAggregateInput = {
    id?: SortOrder
    candidateName?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    meetingLink?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewSessionMinOrderByAggregateInput = {
    id?: SortOrder
    candidateName?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    meetingLink?: SortOrder
    startedAt?: SortOrder
    endedAt?: SortOrder
    createdAt?: SortOrder
  }

  export type InterviewSessionSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type EnumExperienceLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ExperienceLevel | EnumExperienceLevelFieldRefInput<$PrismaModel>
    in?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumExperienceLevelWithAggregatesFilter<$PrismaModel> | $Enums.ExperienceLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumExperienceLevelFilter<$PrismaModel>
    _max?: NestedEnumExperienceLevelFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type QuestionListRelationFilter = {
    every?: QuestionWhereInput
    some?: QuestionWhereInput
    none?: QuestionWhereInput
  }

  export type QuestionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type QuestionCountOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    text?: SortOrder
    createdAt?: SortOrder
  }

  export type QuestionAvgOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type QuestionMaxOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    text?: SortOrder
    createdAt?: SortOrder
  }

  export type QuestionMinOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
    level?: SortOrder
    text?: SortOrder
    createdAt?: SortOrder
  }

  export type QuestionSumOrderByAggregateInput = {
    id?: SortOrder
    roleId?: SortOrder
  }

  export type InterviewSessionScalarRelationFilter = {
    is?: InterviewSessionWhereInput
    isNot?: InterviewSessionWhereInput
  }

  export type QuestionScalarRelationFilter = {
    is?: QuestionWhereInput
    isNot?: QuestionWhereInput
  }

  export type AnswerEvaluationNullableScalarRelationFilter = {
    is?: AnswerEvaluationWhereInput | null
    isNot?: AnswerEvaluationWhereInput | null
  }

  export type AnswerCountOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
    transcript?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerAvgOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
  }

  export type AnswerMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
    transcript?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerMinOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
    transcript?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerSumOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    questionId?: SortOrder
  }

  export type FloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type EnumVerdictFilter<$PrismaModel = never> = {
    equals?: $Enums.Verdict | EnumVerdictFieldRefInput<$PrismaModel>
    in?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    notIn?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    not?: NestedEnumVerdictFilter<$PrismaModel> | $Enums.Verdict
  }
  export type JsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonFilterBase<$PrismaModel>>, 'path'>>

  export type JsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }
  export type JsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type AnswerScalarRelationFilter = {
    is?: AnswerWhereInput
    isNot?: AnswerWhereInput
  }

  export type AnswerEvaluationCountOrderByAggregateInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
    rawResponse?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerEvaluationAvgOrderByAggregateInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
  }

  export type AnswerEvaluationMaxOrderByAggregateInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerEvaluationMinOrderByAggregateInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
    createdAt?: SortOrder
  }

  export type AnswerEvaluationSumOrderByAggregateInput = {
    id?: SortOrder
    answerId?: SortOrder
    score?: SortOrder
    understanding?: SortOrder
    correctness?: SortOrder
    depth?: SortOrder
    clarity?: SortOrder
    structure?: SortOrder
    practicalThinking?: SortOrder
  }

  export type FloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type EnumVerdictWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Verdict | EnumVerdictFieldRefInput<$PrismaModel>
    in?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    notIn?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    not?: NestedEnumVerdictWithAggregatesFilter<$PrismaModel> | $Enums.Verdict
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerdictFilter<$PrismaModel>
    _max?: NestedEnumVerdictFilter<$PrismaModel>
  }
  export type JsonWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedJsonFilter<$PrismaModel>
    _max?: NestedJsonFilter<$PrismaModel>
  }
  export type JsonNullableWithAggregatesFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, Exclude<keyof Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>,
        Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<JsonNullableWithAggregatesFilterBase<$PrismaModel>>, 'path'>>

  export type JsonNullableWithAggregatesFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedJsonNullableFilter<$PrismaModel>
    _max?: NestedJsonNullableFilter<$PrismaModel>
  }

  export type SessionEvaluationCountOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    strengths?: SortOrder
    weaknesses?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
    recommendation?: SortOrder
    rawResponse?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionEvaluationAvgOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
  }

  export type SessionEvaluationMaxOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionEvaluationMinOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    verdict?: SortOrder
    summary?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
    recommendation?: SortOrder
    createdAt?: SortOrder
  }

  export type SessionEvaluationSumOrderByAggregateInput = {
    id?: SortOrder
    sessionId?: SortOrder
    overallScore?: SortOrder
    avgUnderstanding?: SortOrder
    avgCorrectness?: SortOrder
    avgDepth?: SortOrder
    avgClarity?: SortOrder
    avgStructure?: SortOrder
    avgPracticalThinking?: SortOrder
  }

  export type InterviewSessionListRelationFilter = {
    every?: InterviewSessionWhereInput
    some?: InterviewSessionWhereInput
    none?: InterviewSessionWhereInput
  }

  export type InterviewSessionOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type RoleCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type RoleAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoleMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type RoleMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type RoleSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type RoleCreateNestedOneWithoutSessionsInput = {
    create?: XOR<RoleCreateWithoutSessionsInput, RoleUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: RoleCreateOrConnectWithoutSessionsInput
    connect?: RoleWhereUniqueInput
  }

  export type AnswerCreateNestedManyWithoutSessionInput = {
    create?: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput> | AnswerCreateWithoutSessionInput[] | AnswerUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutSessionInput | AnswerCreateOrConnectWithoutSessionInput[]
    createMany?: AnswerCreateManySessionInputEnvelope
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
  }

  export type SessionEvaluationCreateNestedOneWithoutSessionInput = {
    create?: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
    connectOrCreate?: SessionEvaluationCreateOrConnectWithoutSessionInput
    connect?: SessionEvaluationWhereUniqueInput
  }

  export type AnswerUncheckedCreateNestedManyWithoutSessionInput = {
    create?: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput> | AnswerCreateWithoutSessionInput[] | AnswerUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutSessionInput | AnswerCreateOrConnectWithoutSessionInput[]
    createMany?: AnswerCreateManySessionInputEnvelope
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
  }

  export type SessionEvaluationUncheckedCreateNestedOneWithoutSessionInput = {
    create?: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
    connectOrCreate?: SessionEvaluationCreateOrConnectWithoutSessionInput
    connect?: SessionEvaluationWhereUniqueInput
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type EnumExperienceLevelFieldUpdateOperationsInput = {
    set?: $Enums.ExperienceLevel
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type RoleUpdateOneRequiredWithoutSessionsNestedInput = {
    create?: XOR<RoleCreateWithoutSessionsInput, RoleUncheckedCreateWithoutSessionsInput>
    connectOrCreate?: RoleCreateOrConnectWithoutSessionsInput
    upsert?: RoleUpsertWithoutSessionsInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutSessionsInput, RoleUpdateWithoutSessionsInput>, RoleUncheckedUpdateWithoutSessionsInput>
  }

  export type AnswerUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput> | AnswerCreateWithoutSessionInput[] | AnswerUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutSessionInput | AnswerCreateOrConnectWithoutSessionInput[]
    upsert?: AnswerUpsertWithWhereUniqueWithoutSessionInput | AnswerUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AnswerCreateManySessionInputEnvelope
    set?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    disconnect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    delete?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    update?: AnswerUpdateWithWhereUniqueWithoutSessionInput | AnswerUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AnswerUpdateManyWithWhereWithoutSessionInput | AnswerUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
  }

  export type SessionEvaluationUpdateOneWithoutSessionNestedInput = {
    create?: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
    connectOrCreate?: SessionEvaluationCreateOrConnectWithoutSessionInput
    upsert?: SessionEvaluationUpsertWithoutSessionInput
    disconnect?: SessionEvaluationWhereInput | boolean
    delete?: SessionEvaluationWhereInput | boolean
    connect?: SessionEvaluationWhereUniqueInput
    update?: XOR<XOR<SessionEvaluationUpdateToOneWithWhereWithoutSessionInput, SessionEvaluationUpdateWithoutSessionInput>, SessionEvaluationUncheckedUpdateWithoutSessionInput>
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type AnswerUncheckedUpdateManyWithoutSessionNestedInput = {
    create?: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput> | AnswerCreateWithoutSessionInput[] | AnswerUncheckedCreateWithoutSessionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutSessionInput | AnswerCreateOrConnectWithoutSessionInput[]
    upsert?: AnswerUpsertWithWhereUniqueWithoutSessionInput | AnswerUpsertWithWhereUniqueWithoutSessionInput[]
    createMany?: AnswerCreateManySessionInputEnvelope
    set?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    disconnect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    delete?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    update?: AnswerUpdateWithWhereUniqueWithoutSessionInput | AnswerUpdateWithWhereUniqueWithoutSessionInput[]
    updateMany?: AnswerUpdateManyWithWhereWithoutSessionInput | AnswerUpdateManyWithWhereWithoutSessionInput[]
    deleteMany?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
  }

  export type SessionEvaluationUncheckedUpdateOneWithoutSessionNestedInput = {
    create?: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
    connectOrCreate?: SessionEvaluationCreateOrConnectWithoutSessionInput
    upsert?: SessionEvaluationUpsertWithoutSessionInput
    disconnect?: SessionEvaluationWhereInput | boolean
    delete?: SessionEvaluationWhereInput | boolean
    connect?: SessionEvaluationWhereUniqueInput
    update?: XOR<XOR<SessionEvaluationUpdateToOneWithWhereWithoutSessionInput, SessionEvaluationUpdateWithoutSessionInput>, SessionEvaluationUncheckedUpdateWithoutSessionInput>
  }

  export type RoleCreateNestedOneWithoutQuestionsInput = {
    create?: XOR<RoleCreateWithoutQuestionsInput, RoleUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: RoleCreateOrConnectWithoutQuestionsInput
    connect?: RoleWhereUniqueInput
  }

  export type AnswerCreateNestedManyWithoutQuestionInput = {
    create?: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput> | AnswerCreateWithoutQuestionInput[] | AnswerUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutQuestionInput | AnswerCreateOrConnectWithoutQuestionInput[]
    createMany?: AnswerCreateManyQuestionInputEnvelope
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
  }

  export type QuestionCreateNestedManyWithoutFollowUpOfInput = {
    create?: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput> | QuestionCreateWithoutFollowUpOfInput[] | QuestionUncheckedCreateWithoutFollowUpOfInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpOfInput | QuestionCreateOrConnectWithoutFollowUpOfInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type QuestionCreateNestedManyWithoutFollowUpsInput = {
    create?: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput> | QuestionCreateWithoutFollowUpsInput[] | QuestionUncheckedCreateWithoutFollowUpsInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpsInput | QuestionCreateOrConnectWithoutFollowUpsInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type AnswerUncheckedCreateNestedManyWithoutQuestionInput = {
    create?: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput> | AnswerCreateWithoutQuestionInput[] | AnswerUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutQuestionInput | AnswerCreateOrConnectWithoutQuestionInput[]
    createMany?: AnswerCreateManyQuestionInputEnvelope
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
  }

  export type QuestionUncheckedCreateNestedManyWithoutFollowUpOfInput = {
    create?: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput> | QuestionCreateWithoutFollowUpOfInput[] | QuestionUncheckedCreateWithoutFollowUpOfInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpOfInput | QuestionCreateOrConnectWithoutFollowUpOfInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type QuestionUncheckedCreateNestedManyWithoutFollowUpsInput = {
    create?: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput> | QuestionCreateWithoutFollowUpsInput[] | QuestionUncheckedCreateWithoutFollowUpsInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpsInput | QuestionCreateOrConnectWithoutFollowUpsInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type RoleUpdateOneRequiredWithoutQuestionsNestedInput = {
    create?: XOR<RoleCreateWithoutQuestionsInput, RoleUncheckedCreateWithoutQuestionsInput>
    connectOrCreate?: RoleCreateOrConnectWithoutQuestionsInput
    upsert?: RoleUpsertWithoutQuestionsInput
    connect?: RoleWhereUniqueInput
    update?: XOR<XOR<RoleUpdateToOneWithWhereWithoutQuestionsInput, RoleUpdateWithoutQuestionsInput>, RoleUncheckedUpdateWithoutQuestionsInput>
  }

  export type AnswerUpdateManyWithoutQuestionNestedInput = {
    create?: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput> | AnswerCreateWithoutQuestionInput[] | AnswerUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutQuestionInput | AnswerCreateOrConnectWithoutQuestionInput[]
    upsert?: AnswerUpsertWithWhereUniqueWithoutQuestionInput | AnswerUpsertWithWhereUniqueWithoutQuestionInput[]
    createMany?: AnswerCreateManyQuestionInputEnvelope
    set?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    disconnect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    delete?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    update?: AnswerUpdateWithWhereUniqueWithoutQuestionInput | AnswerUpdateWithWhereUniqueWithoutQuestionInput[]
    updateMany?: AnswerUpdateManyWithWhereWithoutQuestionInput | AnswerUpdateManyWithWhereWithoutQuestionInput[]
    deleteMany?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
  }

  export type QuestionUpdateManyWithoutFollowUpOfNestedInput = {
    create?: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput> | QuestionCreateWithoutFollowUpOfInput[] | QuestionUncheckedCreateWithoutFollowUpOfInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpOfInput | QuestionCreateOrConnectWithoutFollowUpOfInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutFollowUpOfInput | QuestionUpsertWithWhereUniqueWithoutFollowUpOfInput[]
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutFollowUpOfInput | QuestionUpdateWithWhereUniqueWithoutFollowUpOfInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutFollowUpOfInput | QuestionUpdateManyWithWhereWithoutFollowUpOfInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type QuestionUpdateManyWithoutFollowUpsNestedInput = {
    create?: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput> | QuestionCreateWithoutFollowUpsInput[] | QuestionUncheckedCreateWithoutFollowUpsInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpsInput | QuestionCreateOrConnectWithoutFollowUpsInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutFollowUpsInput | QuestionUpsertWithWhereUniqueWithoutFollowUpsInput[]
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutFollowUpsInput | QuestionUpdateWithWhereUniqueWithoutFollowUpsInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutFollowUpsInput | QuestionUpdateManyWithWhereWithoutFollowUpsInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type AnswerUncheckedUpdateManyWithoutQuestionNestedInput = {
    create?: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput> | AnswerCreateWithoutQuestionInput[] | AnswerUncheckedCreateWithoutQuestionInput[]
    connectOrCreate?: AnswerCreateOrConnectWithoutQuestionInput | AnswerCreateOrConnectWithoutQuestionInput[]
    upsert?: AnswerUpsertWithWhereUniqueWithoutQuestionInput | AnswerUpsertWithWhereUniqueWithoutQuestionInput[]
    createMany?: AnswerCreateManyQuestionInputEnvelope
    set?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    disconnect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    delete?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    connect?: AnswerWhereUniqueInput | AnswerWhereUniqueInput[]
    update?: AnswerUpdateWithWhereUniqueWithoutQuestionInput | AnswerUpdateWithWhereUniqueWithoutQuestionInput[]
    updateMany?: AnswerUpdateManyWithWhereWithoutQuestionInput | AnswerUpdateManyWithWhereWithoutQuestionInput[]
    deleteMany?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
  }

  export type QuestionUncheckedUpdateManyWithoutFollowUpOfNestedInput = {
    create?: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput> | QuestionCreateWithoutFollowUpOfInput[] | QuestionUncheckedCreateWithoutFollowUpOfInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpOfInput | QuestionCreateOrConnectWithoutFollowUpOfInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutFollowUpOfInput | QuestionUpsertWithWhereUniqueWithoutFollowUpOfInput[]
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutFollowUpOfInput | QuestionUpdateWithWhereUniqueWithoutFollowUpOfInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutFollowUpOfInput | QuestionUpdateManyWithWhereWithoutFollowUpOfInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type QuestionUncheckedUpdateManyWithoutFollowUpsNestedInput = {
    create?: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput> | QuestionCreateWithoutFollowUpsInput[] | QuestionUncheckedCreateWithoutFollowUpsInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutFollowUpsInput | QuestionCreateOrConnectWithoutFollowUpsInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutFollowUpsInput | QuestionUpsertWithWhereUniqueWithoutFollowUpsInput[]
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutFollowUpsInput | QuestionUpdateWithWhereUniqueWithoutFollowUpsInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutFollowUpsInput | QuestionUpdateManyWithWhereWithoutFollowUpsInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type InterviewSessionCreateNestedOneWithoutAnswersInput = {
    create?: XOR<InterviewSessionCreateWithoutAnswersInput, InterviewSessionUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutAnswersInput
    connect?: InterviewSessionWhereUniqueInput
  }

  export type QuestionCreateNestedOneWithoutAnswersInput = {
    create?: XOR<QuestionCreateWithoutAnswersInput, QuestionUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: QuestionCreateOrConnectWithoutAnswersInput
    connect?: QuestionWhereUniqueInput
  }

  export type AnswerEvaluationCreateNestedOneWithoutAnswerInput = {
    create?: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: AnswerEvaluationCreateOrConnectWithoutAnswerInput
    connect?: AnswerEvaluationWhereUniqueInput
  }

  export type AnswerEvaluationUncheckedCreateNestedOneWithoutAnswerInput = {
    create?: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: AnswerEvaluationCreateOrConnectWithoutAnswerInput
    connect?: AnswerEvaluationWhereUniqueInput
  }

  export type InterviewSessionUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: XOR<InterviewSessionCreateWithoutAnswersInput, InterviewSessionUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutAnswersInput
    upsert?: InterviewSessionUpsertWithoutAnswersInput
    connect?: InterviewSessionWhereUniqueInput
    update?: XOR<XOR<InterviewSessionUpdateToOneWithWhereWithoutAnswersInput, InterviewSessionUpdateWithoutAnswersInput>, InterviewSessionUncheckedUpdateWithoutAnswersInput>
  }

  export type QuestionUpdateOneRequiredWithoutAnswersNestedInput = {
    create?: XOR<QuestionCreateWithoutAnswersInput, QuestionUncheckedCreateWithoutAnswersInput>
    connectOrCreate?: QuestionCreateOrConnectWithoutAnswersInput
    upsert?: QuestionUpsertWithoutAnswersInput
    connect?: QuestionWhereUniqueInput
    update?: XOR<XOR<QuestionUpdateToOneWithWhereWithoutAnswersInput, QuestionUpdateWithoutAnswersInput>, QuestionUncheckedUpdateWithoutAnswersInput>
  }

  export type AnswerEvaluationUpdateOneWithoutAnswerNestedInput = {
    create?: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: AnswerEvaluationCreateOrConnectWithoutAnswerInput
    upsert?: AnswerEvaluationUpsertWithoutAnswerInput
    disconnect?: AnswerEvaluationWhereInput | boolean
    delete?: AnswerEvaluationWhereInput | boolean
    connect?: AnswerEvaluationWhereUniqueInput
    update?: XOR<XOR<AnswerEvaluationUpdateToOneWithWhereWithoutAnswerInput, AnswerEvaluationUpdateWithoutAnswerInput>, AnswerEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type AnswerEvaluationUncheckedUpdateOneWithoutAnswerNestedInput = {
    create?: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
    connectOrCreate?: AnswerEvaluationCreateOrConnectWithoutAnswerInput
    upsert?: AnswerEvaluationUpsertWithoutAnswerInput
    disconnect?: AnswerEvaluationWhereInput | boolean
    delete?: AnswerEvaluationWhereInput | boolean
    connect?: AnswerEvaluationWhereUniqueInput
    update?: XOR<XOR<AnswerEvaluationUpdateToOneWithWhereWithoutAnswerInput, AnswerEvaluationUpdateWithoutAnswerInput>, AnswerEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type AnswerCreateNestedOneWithoutAiEvaluationInput = {
    create?: XOR<AnswerCreateWithoutAiEvaluationInput, AnswerUncheckedCreateWithoutAiEvaluationInput>
    connectOrCreate?: AnswerCreateOrConnectWithoutAiEvaluationInput
    connect?: AnswerWhereUniqueInput
  }

  export type FloatFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type EnumVerdictFieldUpdateOperationsInput = {
    set?: $Enums.Verdict
  }

  export type AnswerUpdateOneRequiredWithoutAiEvaluationNestedInput = {
    create?: XOR<AnswerCreateWithoutAiEvaluationInput, AnswerUncheckedCreateWithoutAiEvaluationInput>
    connectOrCreate?: AnswerCreateOrConnectWithoutAiEvaluationInput
    upsert?: AnswerUpsertWithoutAiEvaluationInput
    connect?: AnswerWhereUniqueInput
    update?: XOR<XOR<AnswerUpdateToOneWithWhereWithoutAiEvaluationInput, AnswerUpdateWithoutAiEvaluationInput>, AnswerUncheckedUpdateWithoutAiEvaluationInput>
  }

  export type InterviewSessionCreateNestedOneWithoutFinalEvaluationInput = {
    create?: XOR<InterviewSessionCreateWithoutFinalEvaluationInput, InterviewSessionUncheckedCreateWithoutFinalEvaluationInput>
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutFinalEvaluationInput
    connect?: InterviewSessionWhereUniqueInput
  }

  export type InterviewSessionUpdateOneRequiredWithoutFinalEvaluationNestedInput = {
    create?: XOR<InterviewSessionCreateWithoutFinalEvaluationInput, InterviewSessionUncheckedCreateWithoutFinalEvaluationInput>
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutFinalEvaluationInput
    upsert?: InterviewSessionUpsertWithoutFinalEvaluationInput
    connect?: InterviewSessionWhereUniqueInput
    update?: XOR<XOR<InterviewSessionUpdateToOneWithWhereWithoutFinalEvaluationInput, InterviewSessionUpdateWithoutFinalEvaluationInput>, InterviewSessionUncheckedUpdateWithoutFinalEvaluationInput>
  }

  export type InterviewSessionCreateNestedManyWithoutRoleInput = {
    create?: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput> | InterviewSessionCreateWithoutRoleInput[] | InterviewSessionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutRoleInput | InterviewSessionCreateOrConnectWithoutRoleInput[]
    createMany?: InterviewSessionCreateManyRoleInputEnvelope
    connect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
  }

  export type QuestionCreateNestedManyWithoutRoleInput = {
    create?: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput> | QuestionCreateWithoutRoleInput[] | QuestionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutRoleInput | QuestionCreateOrConnectWithoutRoleInput[]
    createMany?: QuestionCreateManyRoleInputEnvelope
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type InterviewSessionUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput> | InterviewSessionCreateWithoutRoleInput[] | InterviewSessionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutRoleInput | InterviewSessionCreateOrConnectWithoutRoleInput[]
    createMany?: InterviewSessionCreateManyRoleInputEnvelope
    connect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
  }

  export type QuestionUncheckedCreateNestedManyWithoutRoleInput = {
    create?: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput> | QuestionCreateWithoutRoleInput[] | QuestionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutRoleInput | QuestionCreateOrConnectWithoutRoleInput[]
    createMany?: QuestionCreateManyRoleInputEnvelope
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
  }

  export type InterviewSessionUpdateManyWithoutRoleNestedInput = {
    create?: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput> | InterviewSessionCreateWithoutRoleInput[] | InterviewSessionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutRoleInput | InterviewSessionCreateOrConnectWithoutRoleInput[]
    upsert?: InterviewSessionUpsertWithWhereUniqueWithoutRoleInput | InterviewSessionUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: InterviewSessionCreateManyRoleInputEnvelope
    set?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    disconnect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    delete?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    connect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    update?: InterviewSessionUpdateWithWhereUniqueWithoutRoleInput | InterviewSessionUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: InterviewSessionUpdateManyWithWhereWithoutRoleInput | InterviewSessionUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: InterviewSessionScalarWhereInput | InterviewSessionScalarWhereInput[]
  }

  export type QuestionUpdateManyWithoutRoleNestedInput = {
    create?: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput> | QuestionCreateWithoutRoleInput[] | QuestionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutRoleInput | QuestionCreateOrConnectWithoutRoleInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutRoleInput | QuestionUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: QuestionCreateManyRoleInputEnvelope
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutRoleInput | QuestionUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutRoleInput | QuestionUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type InterviewSessionUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput> | InterviewSessionCreateWithoutRoleInput[] | InterviewSessionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: InterviewSessionCreateOrConnectWithoutRoleInput | InterviewSessionCreateOrConnectWithoutRoleInput[]
    upsert?: InterviewSessionUpsertWithWhereUniqueWithoutRoleInput | InterviewSessionUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: InterviewSessionCreateManyRoleInputEnvelope
    set?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    disconnect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    delete?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    connect?: InterviewSessionWhereUniqueInput | InterviewSessionWhereUniqueInput[]
    update?: InterviewSessionUpdateWithWhereUniqueWithoutRoleInput | InterviewSessionUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: InterviewSessionUpdateManyWithWhereWithoutRoleInput | InterviewSessionUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: InterviewSessionScalarWhereInput | InterviewSessionScalarWhereInput[]
  }

  export type QuestionUncheckedUpdateManyWithoutRoleNestedInput = {
    create?: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput> | QuestionCreateWithoutRoleInput[] | QuestionUncheckedCreateWithoutRoleInput[]
    connectOrCreate?: QuestionCreateOrConnectWithoutRoleInput | QuestionCreateOrConnectWithoutRoleInput[]
    upsert?: QuestionUpsertWithWhereUniqueWithoutRoleInput | QuestionUpsertWithWhereUniqueWithoutRoleInput[]
    createMany?: QuestionCreateManyRoleInputEnvelope
    set?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    disconnect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    delete?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    connect?: QuestionWhereUniqueInput | QuestionWhereUniqueInput[]
    update?: QuestionUpdateWithWhereUniqueWithoutRoleInput | QuestionUpdateWithWhereUniqueWithoutRoleInput[]
    updateMany?: QuestionUpdateManyWithWhereWithoutRoleInput | QuestionUpdateManyWithWhereWithoutRoleInput[]
    deleteMany?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedEnumExperienceLevelFilter<$PrismaModel = never> = {
    equals?: $Enums.ExperienceLevel | EnumExperienceLevelFieldRefInput<$PrismaModel>
    in?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumExperienceLevelFilter<$PrismaModel> | $Enums.ExperienceLevel
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedEnumExperienceLevelWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.ExperienceLevel | EnumExperienceLevelFieldRefInput<$PrismaModel>
    in?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    notIn?: $Enums.ExperienceLevel[] | ListEnumExperienceLevelFieldRefInput<$PrismaModel>
    not?: NestedEnumExperienceLevelWithAggregatesFilter<$PrismaModel> | $Enums.ExperienceLevel
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumExperienceLevelFilter<$PrismaModel>
    _max?: NestedEnumExperienceLevelFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedEnumVerdictFilter<$PrismaModel = never> = {
    equals?: $Enums.Verdict | EnumVerdictFieldRefInput<$PrismaModel>
    in?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    notIn?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    not?: NestedEnumVerdictFilter<$PrismaModel> | $Enums.Verdict
  }

  export type NestedFloatWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedFloatFilter<$PrismaModel>
    _min?: NestedFloatFilter<$PrismaModel>
    _max?: NestedFloatFilter<$PrismaModel>
  }

  export type NestedEnumVerdictWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.Verdict | EnumVerdictFieldRefInput<$PrismaModel>
    in?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    notIn?: $Enums.Verdict[] | ListEnumVerdictFieldRefInput<$PrismaModel>
    not?: NestedEnumVerdictWithAggregatesFilter<$PrismaModel> | $Enums.Verdict
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedEnumVerdictFilter<$PrismaModel>
    _max?: NestedEnumVerdictFilter<$PrismaModel>
  }
  export type NestedJsonFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }
  export type NestedJsonNullableFilter<$PrismaModel = never> =
    | PatchUndefined<
        Either<Required<NestedJsonNullableFilterBase<$PrismaModel>>, Exclude<keyof Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>,
        Required<NestedJsonNullableFilterBase<$PrismaModel>>
      >
    | OptionalFlat<Omit<Required<NestedJsonNullableFilterBase<$PrismaModel>>, 'path'>>

  export type NestedJsonNullableFilterBase<$PrismaModel = never> = {
    equals?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
    path?: string[]
    mode?: QueryMode | EnumQueryModeFieldRefInput<$PrismaModel>
    string_contains?: string | StringFieldRefInput<$PrismaModel>
    string_starts_with?: string | StringFieldRefInput<$PrismaModel>
    string_ends_with?: string | StringFieldRefInput<$PrismaModel>
    array_starts_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_ends_with?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    array_contains?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | null
    lt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    lte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gt?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    gte?: InputJsonValue | JsonFieldRefInput<$PrismaModel>
    not?: InputJsonValue | JsonFieldRefInput<$PrismaModel> | JsonNullValueFilter
  }

  export type RoleCreateWithoutSessionsInput = {
    name: string
    createdAt?: Date | string
    questions?: QuestionCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateWithoutSessionsInput = {
    id?: number
    name: string
    createdAt?: Date | string
    questions?: QuestionUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleCreateOrConnectWithoutSessionsInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutSessionsInput, RoleUncheckedCreateWithoutSessionsInput>
  }

  export type AnswerCreateWithoutSessionInput = {
    transcript: string
    createdAt?: Date | string
    question: QuestionCreateNestedOneWithoutAnswersInput
    aiEvaluation?: AnswerEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type AnswerUncheckedCreateWithoutSessionInput = {
    id?: number
    questionId: number
    transcript: string
    createdAt?: Date | string
    aiEvaluation?: AnswerEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type AnswerCreateOrConnectWithoutSessionInput = {
    where: AnswerWhereUniqueInput
    create: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput>
  }

  export type AnswerCreateManySessionInputEnvelope = {
    data: AnswerCreateManySessionInput | AnswerCreateManySessionInput[]
    skipDuplicates?: boolean
  }

  export type SessionEvaluationCreateWithoutSessionInput = {
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation?: string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SessionEvaluationUncheckedCreateWithoutSessionInput = {
    id?: number
    overallScore: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    avgUnderstanding: number
    avgCorrectness: number
    avgDepth: number
    avgClarity: number
    avgStructure: number
    avgPracticalThinking: number
    recommendation?: string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type SessionEvaluationCreateOrConnectWithoutSessionInput = {
    where: SessionEvaluationWhereUniqueInput
    create: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
  }

  export type RoleUpsertWithoutSessionsInput = {
    update: XOR<RoleUpdateWithoutSessionsInput, RoleUncheckedUpdateWithoutSessionsInput>
    create: XOR<RoleCreateWithoutSessionsInput, RoleUncheckedCreateWithoutSessionsInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutSessionsInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutSessionsInput, RoleUncheckedUpdateWithoutSessionsInput>
  }

  export type RoleUpdateWithoutSessionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: QuestionUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateWithoutSessionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    questions?: QuestionUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type AnswerUpsertWithWhereUniqueWithoutSessionInput = {
    where: AnswerWhereUniqueInput
    update: XOR<AnswerUpdateWithoutSessionInput, AnswerUncheckedUpdateWithoutSessionInput>
    create: XOR<AnswerCreateWithoutSessionInput, AnswerUncheckedCreateWithoutSessionInput>
  }

  export type AnswerUpdateWithWhereUniqueWithoutSessionInput = {
    where: AnswerWhereUniqueInput
    data: XOR<AnswerUpdateWithoutSessionInput, AnswerUncheckedUpdateWithoutSessionInput>
  }

  export type AnswerUpdateManyWithWhereWithoutSessionInput = {
    where: AnswerScalarWhereInput
    data: XOR<AnswerUpdateManyMutationInput, AnswerUncheckedUpdateManyWithoutSessionInput>
  }

  export type AnswerScalarWhereInput = {
    AND?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
    OR?: AnswerScalarWhereInput[]
    NOT?: AnswerScalarWhereInput | AnswerScalarWhereInput[]
    id?: IntFilter<"Answer"> | number
    sessionId?: IntFilter<"Answer"> | number
    questionId?: IntFilter<"Answer"> | number
    transcript?: StringFilter<"Answer"> | string
    createdAt?: DateTimeFilter<"Answer"> | Date | string
  }

  export type SessionEvaluationUpsertWithoutSessionInput = {
    update: XOR<SessionEvaluationUpdateWithoutSessionInput, SessionEvaluationUncheckedUpdateWithoutSessionInput>
    create: XOR<SessionEvaluationCreateWithoutSessionInput, SessionEvaluationUncheckedCreateWithoutSessionInput>
    where?: SessionEvaluationWhereInput
  }

  export type SessionEvaluationUpdateToOneWithWhereWithoutSessionInput = {
    where?: SessionEvaluationWhereInput
    data: XOR<SessionEvaluationUpdateWithoutSessionInput, SessionEvaluationUncheckedUpdateWithoutSessionInput>
  }

  export type SessionEvaluationUpdateWithoutSessionInput = {
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SessionEvaluationUncheckedUpdateWithoutSessionInput = {
    id?: IntFieldUpdateOperationsInput | number
    overallScore?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    avgUnderstanding?: FloatFieldUpdateOperationsInput | number
    avgCorrectness?: FloatFieldUpdateOperationsInput | number
    avgDepth?: FloatFieldUpdateOperationsInput | number
    avgClarity?: FloatFieldUpdateOperationsInput | number
    avgStructure?: FloatFieldUpdateOperationsInput | number
    avgPracticalThinking?: FloatFieldUpdateOperationsInput | number
    recommendation?: NullableStringFieldUpdateOperationsInput | string | null
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type RoleCreateWithoutQuestionsInput = {
    name: string
    createdAt?: Date | string
    sessions?: InterviewSessionCreateNestedManyWithoutRoleInput
  }

  export type RoleUncheckedCreateWithoutQuestionsInput = {
    id?: number
    name: string
    createdAt?: Date | string
    sessions?: InterviewSessionUncheckedCreateNestedManyWithoutRoleInput
  }

  export type RoleCreateOrConnectWithoutQuestionsInput = {
    where: RoleWhereUniqueInput
    create: XOR<RoleCreateWithoutQuestionsInput, RoleUncheckedCreateWithoutQuestionsInput>
  }

  export type AnswerCreateWithoutQuestionInput = {
    transcript: string
    createdAt?: Date | string
    session: InterviewSessionCreateNestedOneWithoutAnswersInput
    aiEvaluation?: AnswerEvaluationCreateNestedOneWithoutAnswerInput
  }

  export type AnswerUncheckedCreateWithoutQuestionInput = {
    id?: number
    sessionId: number
    transcript: string
    createdAt?: Date | string
    aiEvaluation?: AnswerEvaluationUncheckedCreateNestedOneWithoutAnswerInput
  }

  export type AnswerCreateOrConnectWithoutQuestionInput = {
    where: AnswerWhereUniqueInput
    create: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput>
  }

  export type AnswerCreateManyQuestionInputEnvelope = {
    data: AnswerCreateManyQuestionInput | AnswerCreateManyQuestionInput[]
    skipDuplicates?: boolean
  }

  export type QuestionCreateWithoutFollowUpOfInput = {
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutQuestionsInput
    answers?: AnswerCreateNestedManyWithoutQuestionInput
    followUps?: QuestionCreateNestedManyWithoutFollowUpOfInput
  }

  export type QuestionUncheckedCreateWithoutFollowUpOfInput = {
    id?: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutQuestionInput
    followUps?: QuestionUncheckedCreateNestedManyWithoutFollowUpOfInput
  }

  export type QuestionCreateOrConnectWithoutFollowUpOfInput = {
    where: QuestionWhereUniqueInput
    create: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput>
  }

  export type QuestionCreateWithoutFollowUpsInput = {
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutQuestionsInput
    answers?: AnswerCreateNestedManyWithoutQuestionInput
    followUpOf?: QuestionCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionUncheckedCreateWithoutFollowUpsInput = {
    id?: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutQuestionInput
    followUpOf?: QuestionUncheckedCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionCreateOrConnectWithoutFollowUpsInput = {
    where: QuestionWhereUniqueInput
    create: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput>
  }

  export type RoleUpsertWithoutQuestionsInput = {
    update: XOR<RoleUpdateWithoutQuestionsInput, RoleUncheckedUpdateWithoutQuestionsInput>
    create: XOR<RoleCreateWithoutQuestionsInput, RoleUncheckedCreateWithoutQuestionsInput>
    where?: RoleWhereInput
  }

  export type RoleUpdateToOneWithWhereWithoutQuestionsInput = {
    where?: RoleWhereInput
    data: XOR<RoleUpdateWithoutQuestionsInput, RoleUncheckedUpdateWithoutQuestionsInput>
  }

  export type RoleUpdateWithoutQuestionsInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: InterviewSessionUpdateManyWithoutRoleNestedInput
  }

  export type RoleUncheckedUpdateWithoutQuestionsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    sessions?: InterviewSessionUncheckedUpdateManyWithoutRoleNestedInput
  }

  export type AnswerUpsertWithWhereUniqueWithoutQuestionInput = {
    where: AnswerWhereUniqueInput
    update: XOR<AnswerUpdateWithoutQuestionInput, AnswerUncheckedUpdateWithoutQuestionInput>
    create: XOR<AnswerCreateWithoutQuestionInput, AnswerUncheckedCreateWithoutQuestionInput>
  }

  export type AnswerUpdateWithWhereUniqueWithoutQuestionInput = {
    where: AnswerWhereUniqueInput
    data: XOR<AnswerUpdateWithoutQuestionInput, AnswerUncheckedUpdateWithoutQuestionInput>
  }

  export type AnswerUpdateManyWithWhereWithoutQuestionInput = {
    where: AnswerScalarWhereInput
    data: XOR<AnswerUpdateManyMutationInput, AnswerUncheckedUpdateManyWithoutQuestionInput>
  }

  export type QuestionUpsertWithWhereUniqueWithoutFollowUpOfInput = {
    where: QuestionWhereUniqueInput
    update: XOR<QuestionUpdateWithoutFollowUpOfInput, QuestionUncheckedUpdateWithoutFollowUpOfInput>
    create: XOR<QuestionCreateWithoutFollowUpOfInput, QuestionUncheckedCreateWithoutFollowUpOfInput>
  }

  export type QuestionUpdateWithWhereUniqueWithoutFollowUpOfInput = {
    where: QuestionWhereUniqueInput
    data: XOR<QuestionUpdateWithoutFollowUpOfInput, QuestionUncheckedUpdateWithoutFollowUpOfInput>
  }

  export type QuestionUpdateManyWithWhereWithoutFollowUpOfInput = {
    where: QuestionScalarWhereInput
    data: XOR<QuestionUpdateManyMutationInput, QuestionUncheckedUpdateManyWithoutFollowUpOfInput>
  }

  export type QuestionScalarWhereInput = {
    AND?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
    OR?: QuestionScalarWhereInput[]
    NOT?: QuestionScalarWhereInput | QuestionScalarWhereInput[]
    id?: IntFilter<"Question"> | number
    roleId?: IntFilter<"Question"> | number
    level?: EnumExperienceLevelFilter<"Question"> | $Enums.ExperienceLevel
    text?: StringFilter<"Question"> | string
    createdAt?: DateTimeFilter<"Question"> | Date | string
  }

  export type QuestionUpsertWithWhereUniqueWithoutFollowUpsInput = {
    where: QuestionWhereUniqueInput
    update: XOR<QuestionUpdateWithoutFollowUpsInput, QuestionUncheckedUpdateWithoutFollowUpsInput>
    create: XOR<QuestionCreateWithoutFollowUpsInput, QuestionUncheckedCreateWithoutFollowUpsInput>
  }

  export type QuestionUpdateWithWhereUniqueWithoutFollowUpsInput = {
    where: QuestionWhereUniqueInput
    data: XOR<QuestionUpdateWithoutFollowUpsInput, QuestionUncheckedUpdateWithoutFollowUpsInput>
  }

  export type QuestionUpdateManyWithWhereWithoutFollowUpsInput = {
    where: QuestionScalarWhereInput
    data: XOR<QuestionUpdateManyMutationInput, QuestionUncheckedUpdateManyWithoutFollowUpsInput>
  }

  export type InterviewSessionCreateWithoutAnswersInput = {
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutSessionsInput
    finalEvaluation?: SessionEvaluationCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionUncheckedCreateWithoutAnswersInput = {
    id?: number
    candidateName: string
    roleId: number
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    finalEvaluation?: SessionEvaluationUncheckedCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionCreateOrConnectWithoutAnswersInput = {
    where: InterviewSessionWhereUniqueInput
    create: XOR<InterviewSessionCreateWithoutAnswersInput, InterviewSessionUncheckedCreateWithoutAnswersInput>
  }

  export type QuestionCreateWithoutAnswersInput = {
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutQuestionsInput
    followUps?: QuestionCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionUncheckedCreateWithoutAnswersInput = {
    id?: number
    roleId: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    followUps?: QuestionUncheckedCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionUncheckedCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionCreateOrConnectWithoutAnswersInput = {
    where: QuestionWhereUniqueInput
    create: XOR<QuestionCreateWithoutAnswersInput, QuestionUncheckedCreateWithoutAnswersInput>
  }

  export type AnswerEvaluationCreateWithoutAnswerInput = {
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnswerEvaluationUncheckedCreateWithoutAnswerInput = {
    id?: number
    score: number
    verdict: $Enums.Verdict
    summary: string
    strengths: JsonNullValueInput | InputJsonValue
    weaknesses: JsonNullValueInput | InputJsonValue
    understanding: number
    correctness: number
    depth: number
    clarity: number
    structure: number
    practicalThinking: number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: Date | string
  }

  export type AnswerEvaluationCreateOrConnectWithoutAnswerInput = {
    where: AnswerEvaluationWhereUniqueInput
    create: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
  }

  export type InterviewSessionUpsertWithoutAnswersInput = {
    update: XOR<InterviewSessionUpdateWithoutAnswersInput, InterviewSessionUncheckedUpdateWithoutAnswersInput>
    create: XOR<InterviewSessionCreateWithoutAnswersInput, InterviewSessionUncheckedCreateWithoutAnswersInput>
    where?: InterviewSessionWhereInput
  }

  export type InterviewSessionUpdateToOneWithWhereWithoutAnswersInput = {
    where?: InterviewSessionWhereInput
    data: XOR<InterviewSessionUpdateWithoutAnswersInput, InterviewSessionUncheckedUpdateWithoutAnswersInput>
  }

  export type InterviewSessionUpdateWithoutAnswersInput = {
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutSessionsNestedInput
    finalEvaluation?: SessionEvaluationUpdateOneWithoutSessionNestedInput
  }

  export type InterviewSessionUncheckedUpdateWithoutAnswersInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    finalEvaluation?: SessionEvaluationUncheckedUpdateOneWithoutSessionNestedInput
  }

  export type QuestionUpsertWithoutAnswersInput = {
    update: XOR<QuestionUpdateWithoutAnswersInput, QuestionUncheckedUpdateWithoutAnswersInput>
    create: XOR<QuestionCreateWithoutAnswersInput, QuestionUncheckedCreateWithoutAnswersInput>
    where?: QuestionWhereInput
  }

  export type QuestionUpdateToOneWithWhereWithoutAnswersInput = {
    where?: QuestionWhereInput
    data: XOR<QuestionUpdateWithoutAnswersInput, QuestionUncheckedUpdateWithoutAnswersInput>
  }

  export type QuestionUpdateWithoutAnswersInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutQuestionsNestedInput
    followUps?: QuestionUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateWithoutAnswersInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    followUps?: QuestionUncheckedUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUncheckedUpdateManyWithoutFollowUpsNestedInput
  }

  export type AnswerEvaluationUpsertWithoutAnswerInput = {
    update: XOR<AnswerEvaluationUpdateWithoutAnswerInput, AnswerEvaluationUncheckedUpdateWithoutAnswerInput>
    create: XOR<AnswerEvaluationCreateWithoutAnswerInput, AnswerEvaluationUncheckedCreateWithoutAnswerInput>
    where?: AnswerEvaluationWhereInput
  }

  export type AnswerEvaluationUpdateToOneWithWhereWithoutAnswerInput = {
    where?: AnswerEvaluationWhereInput
    data: XOR<AnswerEvaluationUpdateWithoutAnswerInput, AnswerEvaluationUncheckedUpdateWithoutAnswerInput>
  }

  export type AnswerEvaluationUpdateWithoutAnswerInput = {
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerEvaluationUncheckedUpdateWithoutAnswerInput = {
    id?: IntFieldUpdateOperationsInput | number
    score?: FloatFieldUpdateOperationsInput | number
    verdict?: EnumVerdictFieldUpdateOperationsInput | $Enums.Verdict
    summary?: StringFieldUpdateOperationsInput | string
    strengths?: JsonNullValueInput | InputJsonValue
    weaknesses?: JsonNullValueInput | InputJsonValue
    understanding?: IntFieldUpdateOperationsInput | number
    correctness?: IntFieldUpdateOperationsInput | number
    depth?: IntFieldUpdateOperationsInput | number
    clarity?: IntFieldUpdateOperationsInput | number
    structure?: IntFieldUpdateOperationsInput | number
    practicalThinking?: IntFieldUpdateOperationsInput | number
    rawResponse?: NullableJsonNullValueInput | InputJsonValue
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerCreateWithoutAiEvaluationInput = {
    transcript: string
    createdAt?: Date | string
    session: InterviewSessionCreateNestedOneWithoutAnswersInput
    question: QuestionCreateNestedOneWithoutAnswersInput
  }

  export type AnswerUncheckedCreateWithoutAiEvaluationInput = {
    id?: number
    sessionId: number
    questionId: number
    transcript: string
    createdAt?: Date | string
  }

  export type AnswerCreateOrConnectWithoutAiEvaluationInput = {
    where: AnswerWhereUniqueInput
    create: XOR<AnswerCreateWithoutAiEvaluationInput, AnswerUncheckedCreateWithoutAiEvaluationInput>
  }

  export type AnswerUpsertWithoutAiEvaluationInput = {
    update: XOR<AnswerUpdateWithoutAiEvaluationInput, AnswerUncheckedUpdateWithoutAiEvaluationInput>
    create: XOR<AnswerCreateWithoutAiEvaluationInput, AnswerUncheckedCreateWithoutAiEvaluationInput>
    where?: AnswerWhereInput
  }

  export type AnswerUpdateToOneWithWhereWithoutAiEvaluationInput = {
    where?: AnswerWhereInput
    data: XOR<AnswerUpdateWithoutAiEvaluationInput, AnswerUncheckedUpdateWithoutAiEvaluationInput>
  }

  export type AnswerUpdateWithoutAiEvaluationInput = {
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: InterviewSessionUpdateOneRequiredWithoutAnswersNestedInput
    question?: QuestionUpdateOneRequiredWithoutAnswersNestedInput
  }

  export type AnswerUncheckedUpdateWithoutAiEvaluationInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewSessionCreateWithoutFinalEvaluationInput = {
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    role: RoleCreateNestedOneWithoutSessionsInput
    answers?: AnswerCreateNestedManyWithoutSessionInput
  }

  export type InterviewSessionUncheckedCreateWithoutFinalEvaluationInput = {
    id?: number
    candidateName: string
    roleId: number
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutSessionInput
  }

  export type InterviewSessionCreateOrConnectWithoutFinalEvaluationInput = {
    where: InterviewSessionWhereUniqueInput
    create: XOR<InterviewSessionCreateWithoutFinalEvaluationInput, InterviewSessionUncheckedCreateWithoutFinalEvaluationInput>
  }

  export type InterviewSessionUpsertWithoutFinalEvaluationInput = {
    update: XOR<InterviewSessionUpdateWithoutFinalEvaluationInput, InterviewSessionUncheckedUpdateWithoutFinalEvaluationInput>
    create: XOR<InterviewSessionCreateWithoutFinalEvaluationInput, InterviewSessionUncheckedCreateWithoutFinalEvaluationInput>
    where?: InterviewSessionWhereInput
  }

  export type InterviewSessionUpdateToOneWithWhereWithoutFinalEvaluationInput = {
    where?: InterviewSessionWhereInput
    data: XOR<InterviewSessionUpdateWithoutFinalEvaluationInput, InterviewSessionUncheckedUpdateWithoutFinalEvaluationInput>
  }

  export type InterviewSessionUpdateWithoutFinalEvaluationInput = {
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutSessionsNestedInput
    answers?: AnswerUpdateManyWithoutSessionNestedInput
  }

  export type InterviewSessionUncheckedUpdateWithoutFinalEvaluationInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutSessionNestedInput
  }

  export type InterviewSessionCreateWithoutRoleInput = {
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    answers?: AnswerCreateNestedManyWithoutSessionInput
    finalEvaluation?: SessionEvaluationCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionUncheckedCreateWithoutRoleInput = {
    id?: number
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutSessionInput
    finalEvaluation?: SessionEvaluationUncheckedCreateNestedOneWithoutSessionInput
  }

  export type InterviewSessionCreateOrConnectWithoutRoleInput = {
    where: InterviewSessionWhereUniqueInput
    create: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput>
  }

  export type InterviewSessionCreateManyRoleInputEnvelope = {
    data: InterviewSessionCreateManyRoleInput | InterviewSessionCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type QuestionCreateWithoutRoleInput = {
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    answers?: AnswerCreateNestedManyWithoutQuestionInput
    followUps?: QuestionCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionUncheckedCreateWithoutRoleInput = {
    id?: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
    answers?: AnswerUncheckedCreateNestedManyWithoutQuestionInput
    followUps?: QuestionUncheckedCreateNestedManyWithoutFollowUpOfInput
    followUpOf?: QuestionUncheckedCreateNestedManyWithoutFollowUpsInput
  }

  export type QuestionCreateOrConnectWithoutRoleInput = {
    where: QuestionWhereUniqueInput
    create: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput>
  }

  export type QuestionCreateManyRoleInputEnvelope = {
    data: QuestionCreateManyRoleInput | QuestionCreateManyRoleInput[]
    skipDuplicates?: boolean
  }

  export type InterviewSessionUpsertWithWhereUniqueWithoutRoleInput = {
    where: InterviewSessionWhereUniqueInput
    update: XOR<InterviewSessionUpdateWithoutRoleInput, InterviewSessionUncheckedUpdateWithoutRoleInput>
    create: XOR<InterviewSessionCreateWithoutRoleInput, InterviewSessionUncheckedCreateWithoutRoleInput>
  }

  export type InterviewSessionUpdateWithWhereUniqueWithoutRoleInput = {
    where: InterviewSessionWhereUniqueInput
    data: XOR<InterviewSessionUpdateWithoutRoleInput, InterviewSessionUncheckedUpdateWithoutRoleInput>
  }

  export type InterviewSessionUpdateManyWithWhereWithoutRoleInput = {
    where: InterviewSessionScalarWhereInput
    data: XOR<InterviewSessionUpdateManyMutationInput, InterviewSessionUncheckedUpdateManyWithoutRoleInput>
  }

  export type InterviewSessionScalarWhereInput = {
    AND?: InterviewSessionScalarWhereInput | InterviewSessionScalarWhereInput[]
    OR?: InterviewSessionScalarWhereInput[]
    NOT?: InterviewSessionScalarWhereInput | InterviewSessionScalarWhereInput[]
    id?: IntFilter<"InterviewSession"> | number
    candidateName?: StringFilter<"InterviewSession"> | string
    roleId?: IntFilter<"InterviewSession"> | number
    level?: EnumExperienceLevelFilter<"InterviewSession"> | $Enums.ExperienceLevel
    meetingLink?: StringNullableFilter<"InterviewSession"> | string | null
    startedAt?: DateTimeFilter<"InterviewSession"> | Date | string
    endedAt?: DateTimeNullableFilter<"InterviewSession"> | Date | string | null
    createdAt?: DateTimeFilter<"InterviewSession"> | Date | string
  }

  export type QuestionUpsertWithWhereUniqueWithoutRoleInput = {
    where: QuestionWhereUniqueInput
    update: XOR<QuestionUpdateWithoutRoleInput, QuestionUncheckedUpdateWithoutRoleInput>
    create: XOR<QuestionCreateWithoutRoleInput, QuestionUncheckedCreateWithoutRoleInput>
  }

  export type QuestionUpdateWithWhereUniqueWithoutRoleInput = {
    where: QuestionWhereUniqueInput
    data: XOR<QuestionUpdateWithoutRoleInput, QuestionUncheckedUpdateWithoutRoleInput>
  }

  export type QuestionUpdateManyWithWhereWithoutRoleInput = {
    where: QuestionScalarWhereInput
    data: XOR<QuestionUpdateManyMutationInput, QuestionUncheckedUpdateManyWithoutRoleInput>
  }

  export type AnswerCreateManySessionInput = {
    id?: number
    questionId: number
    transcript: string
    createdAt?: Date | string
  }

  export type AnswerUpdateWithoutSessionInput = {
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    question?: QuestionUpdateOneRequiredWithoutAnswersNestedInput
    aiEvaluation?: AnswerEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerUncheckedUpdateWithoutSessionInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    aiEvaluation?: AnswerEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerUncheckedUpdateManyWithoutSessionInput = {
    id?: IntFieldUpdateOperationsInput | number
    questionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AnswerCreateManyQuestionInput = {
    id?: number
    sessionId: number
    transcript: string
    createdAt?: Date | string
  }

  export type AnswerUpdateWithoutQuestionInput = {
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    session?: InterviewSessionUpdateOneRequiredWithoutAnswersNestedInput
    aiEvaluation?: AnswerEvaluationUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerUncheckedUpdateWithoutQuestionInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    aiEvaluation?: AnswerEvaluationUncheckedUpdateOneWithoutAnswerNestedInput
  }

  export type AnswerUncheckedUpdateManyWithoutQuestionInput = {
    id?: IntFieldUpdateOperationsInput | number
    sessionId?: IntFieldUpdateOperationsInput | number
    transcript?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QuestionUpdateWithoutFollowUpOfInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutQuestionsNestedInput
    answers?: AnswerUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUpdateManyWithoutFollowUpOfNestedInput
  }

  export type QuestionUncheckedUpdateWithoutFollowUpOfInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUncheckedUpdateManyWithoutFollowUpOfNestedInput
  }

  export type QuestionUncheckedUpdateManyWithoutFollowUpOfInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QuestionUpdateWithoutFollowUpsInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    role?: RoleUpdateOneRequiredWithoutQuestionsNestedInput
    answers?: AnswerUpdateManyWithoutQuestionNestedInput
    followUpOf?: QuestionUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateWithoutFollowUpsInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutQuestionNestedInput
    followUpOf?: QuestionUncheckedUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateManyWithoutFollowUpsInput = {
    id?: IntFieldUpdateOperationsInput | number
    roleId?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type InterviewSessionCreateManyRoleInput = {
    id?: number
    candidateName: string
    level: $Enums.ExperienceLevel
    meetingLink?: string | null
    startedAt?: Date | string
    endedAt?: Date | string | null
    createdAt?: Date | string
  }

  export type QuestionCreateManyRoleInput = {
    id?: number
    level: $Enums.ExperienceLevel
    text: string
    createdAt?: Date | string
  }

  export type InterviewSessionUpdateWithoutRoleInput = {
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUpdateManyWithoutSessionNestedInput
    finalEvaluation?: SessionEvaluationUpdateOneWithoutSessionNestedInput
  }

  export type InterviewSessionUncheckedUpdateWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutSessionNestedInput
    finalEvaluation?: SessionEvaluationUncheckedUpdateOneWithoutSessionNestedInput
  }

  export type InterviewSessionUncheckedUpdateManyWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    candidateName?: StringFieldUpdateOperationsInput | string
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    meetingLink?: NullableStringFieldUpdateOperationsInput | string | null
    startedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    endedAt?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type QuestionUpdateWithoutRoleInput = {
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    answers?: AnswerUncheckedUpdateManyWithoutQuestionNestedInput
    followUps?: QuestionUncheckedUpdateManyWithoutFollowUpOfNestedInput
    followUpOf?: QuestionUncheckedUpdateManyWithoutFollowUpsNestedInput
  }

  export type QuestionUncheckedUpdateManyWithoutRoleInput = {
    id?: IntFieldUpdateOperationsInput | number
    level?: EnumExperienceLevelFieldUpdateOperationsInput | $Enums.ExperienceLevel
    text?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}