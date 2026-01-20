/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
    'query Hello($name: String = "") {\n  hello(name: $name)\n}\n\nquery GetUser($firebaseUser: String! = "") {\n  user(firebaseUser: $firebaseUser) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nquery GetUsers($limit: Int = 10, $offset: Int = 10) {\n  users(limit: $limit, offset: $offset) {\n    username\n    updatedAt\n    id\n    fullname\n    firebaseUser\n    createdAt\n    email\n  }\n}\n\nmutation CreateUser($input: CreateUserInput!) {\n  createUser(input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation UpdateUser($firebaseUser: String! = "", $input: UpdateUserInput!) {\n  updateUser(firebaseUser: $firebaseUser, input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation DeleteUser($firebaseUser: String! = "") {\n  deleteUser(firebaseUser: $firebaseUser)\n}\n\nmutation RegisterUser($idToken: String = "") {\n  register(idToken: $idToken) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}': typeof types.HelloDocument;
};
const documents: Documents = {
    'query Hello($name: String = "") {\n  hello(name: $name)\n}\n\nquery GetUser($firebaseUser: String! = "") {\n  user(firebaseUser: $firebaseUser) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nquery GetUsers($limit: Int = 10, $offset: Int = 10) {\n  users(limit: $limit, offset: $offset) {\n    username\n    updatedAt\n    id\n    fullname\n    firebaseUser\n    createdAt\n    email\n  }\n}\n\nmutation CreateUser($input: CreateUserInput!) {\n  createUser(input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation UpdateUser($firebaseUser: String! = "", $input: UpdateUserInput!) {\n  updateUser(firebaseUser: $firebaseUser, input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation DeleteUser($firebaseUser: String! = "") {\n  deleteUser(firebaseUser: $firebaseUser)\n}\n\nmutation RegisterUser($idToken: String = "") {\n  register(idToken: $idToken) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}':
        types.HelloDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
    source: 'query Hello($name: String = "") {\n  hello(name: $name)\n}\n\nquery GetUser($firebaseUser: String! = "") {\n  user(firebaseUser: $firebaseUser) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nquery GetUsers($limit: Int = 10, $offset: Int = 10) {\n  users(limit: $limit, offset: $offset) {\n    username\n    updatedAt\n    id\n    fullname\n    firebaseUser\n    createdAt\n    email\n  }\n}\n\nmutation CreateUser($input: CreateUserInput!) {\n  createUser(input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation UpdateUser($firebaseUser: String! = "", $input: UpdateUserInput!) {\n  updateUser(firebaseUser: $firebaseUser, input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation DeleteUser($firebaseUser: String! = "") {\n  deleteUser(firebaseUser: $firebaseUser)\n}\n\nmutation RegisterUser($idToken: String = "") {\n  register(idToken: $idToken) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}',
): (typeof documents)['query Hello($name: String = "") {\n  hello(name: $name)\n}\n\nquery GetUser($firebaseUser: String! = "") {\n  user(firebaseUser: $firebaseUser) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nquery GetUsers($limit: Int = 10, $offset: Int = 10) {\n  users(limit: $limit, offset: $offset) {\n    username\n    updatedAt\n    id\n    fullname\n    firebaseUser\n    createdAt\n    email\n  }\n}\n\nmutation CreateUser($input: CreateUserInput!) {\n  createUser(input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation UpdateUser($firebaseUser: String! = "", $input: UpdateUserInput!) {\n  updateUser(firebaseUser: $firebaseUser, input: $input) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}\n\nmutation DeleteUser($firebaseUser: String! = "") {\n  deleteUser(firebaseUser: $firebaseUser)\n}\n\nmutation RegisterUser($idToken: String = "") {\n  register(idToken: $idToken) {\n    createdAt\n    email\n    firebaseUser\n    fullname\n    id\n    updatedAt\n    username\n  }\n}'];

export function graphql(source: string) {
    return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
    TDocumentNode extends DocumentNode<infer TType, any> ? TType : never;
