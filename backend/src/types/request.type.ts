import type { Request } from "express";

export type Params <T> = Request<T>;
export type Body <T> = Request<{},{},T>;
export type Query<T> = Request<{},{},{},T>


export type Req<TParams = {}, TBody ={}, TQuery={}> = Request<TParams, {}, TBody, TQuery>