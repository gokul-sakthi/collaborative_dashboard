import { z } from "zod";


export const paginationMetaSchema = z.object({
    total: z.number(),
    page: z.number(),
    limit: z.number(),
    totalPages: z.number(),
    hasPrevPage: z.boolean(),
    hasNextPage: z.boolean(),
})

export type PaginationMetaDto = z.infer<typeof paginationMetaSchema>

