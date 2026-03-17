
export type PaginationMeta = {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasPrevPage: boolean;
    hasNextPage: boolean;
}

export type PaginationResponse<T> = {
    data: T[];
    meta: PaginationMeta;
}