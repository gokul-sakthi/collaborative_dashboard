import { CreateWhiteboardContentDto, UpdateWhiteboardContentDto } from "./whiteboard-content.dto.js";
import * as whiteboardContentRepository from "./whiteboard-content.repository.js";

export async function getContentByWhiteboardId(whiteboardId: string) {
    return await whiteboardContentRepository.getContentByWhiteboardId(whiteboardId);
}

export async function getContent(id: string) {
    return await whiteboardContentRepository.getContent(id);
}

export async function createContent(data: CreateWhiteboardContentDto) {
    return await whiteboardContentRepository.createContent(data);
}

export async function updateContent(id: string, data: UpdateWhiteboardContentDto) {
    return await whiteboardContentRepository.updateContent(id, data);
}

export async function deleteContent(id: string) {
    return await whiteboardContentRepository.deleteContent(id);
}
