import { IToken } from "./token";
import { IUser } from "./user";
import { QueryResult } from 'pg';

export namespace Database {
  export namespace Query {
    export interface User {
      get: () => Promise<IUser>;
      search: () => Promise<IUser | Array<IUser>>;
    }
    export interface Verify {
      get: () => Promise<boolean>;
      check: (code: number) => Promise<boolean>;
    }
    export interface Tokens {
      get: () => Promise<Array<IToken>>;
    }
    export interface YandexAppPassword {
      get: () => Promise<{ client_secret: string }>;
    }
  }
  export namespace Command {
    export interface User {
      signup: () => Promise<void>;
      signin: () => Promise<boolean>;
      setVerifyCode: (code: number) => Promise<void>;
      resetVerifyCode: (code: number) => Promise<void>;
      setTempPassword: (pass: string) => Promise<void>;
      updatePassword: (old: string, pass: string) => Promise<void>;
      setYandexAccessToken: (_token: string) => Promise<void>;
      setYandexRefreshToken: (_token: string) => Promise<void>;
      revokeYandexAccessToken: () => Promise<void>;
      revokeYandexRefreshToken: () => Promise<void>;
    }
    export interface Verify {
      delete: () => Promise<void>;
    }
    export interface Token {
      bindToUser: ({ id }: Partial<IUser>) => Promise<void>;
      delete: () => Promise<void>;
    }
    export interface Session {
      bindToUser: ({ id }: Partial<IUser>) => Promise<QueryResult<{ row: [] }>>;
      revoke: () => Promise<void>;
    }
  }
  export interface Query {
    user: ({ id, login, email, token }: Partial<IUser>) => Query.User;
    verify: ({ userId }: { userId: number }) => Query.Verify;
    tokens: () => Query.Tokens;
    yandexAppPassword: () => Query.YandexAppPassword;
  }
  export interface Command {
    user: ({ id, login, password, name, email, token }: Partial<IUser>) => Command.User;
    verify: ({ userId }: { userId: number }) => Command.Verify;
    token: (token: string) => Command.Token;
    session: (session: string) => Command.Session;
  }
  export interface IDatabase {
    connect: () => Promise<boolean>;
    command: () => Command;
    query: () => Query;
  }
}