import Type from 'typebox'

export const clientConfigSchema = Type.Object({
    baseUrl: Type.String(),
    headers: Type.Optional(Type.Record(Type.String(), Type.String())),
    timeout: Type.Number(),
})

export type ClientConfig = Type.Static<typeof clientConfigSchema>
