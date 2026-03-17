import { CreateWhiteboardDto, ListWhiteboardsQueryDto, UpdateWhiteboardDto } from "./whiteboard.dto.js";
import * as whiteboardRepository from "./whiteboard.repository.js";

export async function listWhiteboards(filters: ListWhiteboardsQueryDto) {
    return await whiteboardRepository.listWhiteboards(filters);
}

export async function getWhiteboard(id: string) {
    return await whiteboardRepository.getWhiteboard(id);
}

export async function createWhiteboard(data: CreateWhiteboardDto) {
    return await whiteboardRepository.createWhiteboard(data);
}

export async function updateWhiteboard(id: string, data: UpdateWhiteboardDto) {
    return await whiteboardRepository.updateWhiteboard(id, data);
}

export async function deleteWhiteboard(id: string) {
    return await whiteboardRepository.deleteWhiteboard(id);
}
