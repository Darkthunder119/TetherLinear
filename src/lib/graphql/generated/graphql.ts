/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = T | null | undefined;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
    ID: { input: string; output: string };
    String: { input: string; output: string };
    Boolean: { input: boolean; output: boolean };
    Int: { input: number; output: number };
    Float: { input: number; output: number };
    /** User domain SDL: types, inputs, queries and mutations for users. */
    DateTime: { input: any; output: any };
};

export type CreateUserInput = {
    email: Scalars['String']['input'];
    firebaseUser?: InputMaybe<Scalars['String']['input']>;
    fullname?: InputMaybe<Scalars['String']['input']>;
    username: Scalars['String']['input'];
};

export type Mutation = {
    __typename?: 'Mutation';
    createUser: User;
    deleteUser: Scalars['Boolean']['output'];
    register: User;
    updateUser: User;
};

export type MutationCreateUserArgs = {
    input: CreateUserInput;
};

export type MutationDeleteUserArgs = {
    id: Scalars['ID']['input'];
};

export type MutationRegisterArgs = {
    idToken: Scalars['String']['input'];
};

export type MutationUpdateUserArgs = {
    id: Scalars['ID']['input'];
    input: UpdateUserInput;
};

export type Query = {
    __typename?: 'Query';
    hello: Scalars['String']['output'];
    user?: Maybe<User>;
    users: Array<User>;
};

export type QueryHelloArgs = {
    name?: InputMaybe<Scalars['String']['input']>;
};

export type QueryUserArgs = {
    firebaseUser: Scalars['String']['input'];
};

export type QueryUsersArgs = {
    limit?: InputMaybe<Scalars['Int']['input']>;
    offset?: InputMaybe<Scalars['Int']['input']>;
};

export type UpdateUserInput = {
    email?: InputMaybe<Scalars['String']['input']>;
    firebaseUser?: InputMaybe<Scalars['String']['input']>;
    fullname?: InputMaybe<Scalars['String']['input']>;
    username?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
    __typename?: 'User';
    createdAt: Scalars['DateTime']['output'];
    email: Scalars['String']['output'];
    firebaseUser?: Maybe<Scalars['String']['output']>;
    fullname?: Maybe<Scalars['String']['output']>;
    id: Scalars['ID']['output'];
    updatedAt: Scalars['DateTime']['output'];
    username: Scalars['String']['output'];
};

export type HelloQueryVariables = Exact<{
    name?: InputMaybe<Scalars['String']['input']>;
}>;

export type HelloQuery = { __typename?: 'Query'; hello: string };

export type GetUserQueryVariables = Exact<{
    firebaseUser?: Scalars['String']['input'];
}>;

export type GetUserQuery = {
    __typename?: 'Query';
    user?: {
        __typename?: 'User';
        createdAt: any;
        email: string;
        firebaseUser?: string | null;
        fullname?: string | null;
        id: string;
        updatedAt: any;
        username: string;
    } | null;
};

export type GetUsersQueryVariables = Exact<{
    limit?: InputMaybe<Scalars['Int']['input']>;
    offset?: InputMaybe<Scalars['Int']['input']>;
}>;

export type GetUsersQuery = {
    __typename?: 'Query';
    users: Array<{
        __typename?: 'User';
        username: string;
        updatedAt: any;
        id: string;
        fullname?: string | null;
        firebaseUser?: string | null;
        createdAt: any;
        email: string;
    }>;
};

export const HelloDocument = {
    kind: 'Document',
    definitions: [
        {
            kind: 'OperationDefinition',
            operation: 'query',
            name: { kind: 'Name', value: 'Hello' },
            variableDefinitions: [
                {
                    kind: 'VariableDefinition',
                    variable: { kind: 'Variable', name: { kind: 'Name', value: 'name' } },
                    type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } },
                    defaultValue: { kind: 'StringValue', value: '', block: false },
                },
            ],
            selectionSet: {
                kind: 'SelectionSet',
                selections: [
                    {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'hello' },
                        arguments: [
                            {
                                kind: 'Argument',
                                name: { kind: 'Name', value: 'name' },
                                value: { kind: 'Variable', name: { kind: 'Name', value: 'name' } },
                            },
                        ],
                    },
                ],
            },
        },
    ],
} as unknown as DocumentNode<HelloQuery, HelloQueryVariables>;
export const GetUserDocument = {
    kind: 'Document',
    definitions: [
        {
            kind: 'OperationDefinition',
            operation: 'query',
            name: { kind: 'Name', value: 'GetUser' },
            variableDefinitions: [
                {
                    kind: 'VariableDefinition',
                    variable: { kind: 'Variable', name: { kind: 'Name', value: 'firebaseUser' } },
                    type: { kind: 'NonNullType', type: { kind: 'NamedType', name: { kind: 'Name', value: 'String' } } },
                    defaultValue: { kind: 'StringValue', value: '', block: false },
                },
            ],
            selectionSet: {
                kind: 'SelectionSet',
                selections: [
                    {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'user' },
                        arguments: [
                            {
                                kind: 'Argument',
                                name: { kind: 'Name', value: 'firebaseUser' },
                                value: { kind: 'Variable', name: { kind: 'Name', value: 'firebaseUser' } },
                            },
                        ],
                        selectionSet: {
                            kind: 'SelectionSet',
                            selections: [
                                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'email' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'firebaseUser' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'fullname' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'username' } },
                            ],
                        },
                    },
                ],
            },
        },
    ],
} as unknown as DocumentNode<GetUserQuery, GetUserQueryVariables>;
export const GetUsersDocument = {
    kind: 'Document',
    definitions: [
        {
            kind: 'OperationDefinition',
            operation: 'query',
            name: { kind: 'Name', value: 'GetUsers' },
            variableDefinitions: [
                {
                    kind: 'VariableDefinition',
                    variable: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
                    type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
                    defaultValue: { kind: 'IntValue', value: '10' },
                },
                {
                    kind: 'VariableDefinition',
                    variable: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
                    type: { kind: 'NamedType', name: { kind: 'Name', value: 'Int' } },
                    defaultValue: { kind: 'IntValue', value: '10' },
                },
            ],
            selectionSet: {
                kind: 'SelectionSet',
                selections: [
                    {
                        kind: 'Field',
                        name: { kind: 'Name', value: 'users' },
                        arguments: [
                            {
                                kind: 'Argument',
                                name: { kind: 'Name', value: 'limit' },
                                value: { kind: 'Variable', name: { kind: 'Name', value: 'limit' } },
                            },
                            {
                                kind: 'Argument',
                                name: { kind: 'Name', value: 'offset' },
                                value: { kind: 'Variable', name: { kind: 'Name', value: 'offset' } },
                            },
                        ],
                        selectionSet: {
                            kind: 'SelectionSet',
                            selections: [
                                { kind: 'Field', name: { kind: 'Name', value: 'username' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'fullname' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'firebaseUser' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
                                { kind: 'Field', name: { kind: 'Name', value: 'email' } },
                            ],
                        },
                    },
                ],
            },
        },
    ],
} as unknown as DocumentNode<GetUsersQuery, GetUsersQueryVariables>;
