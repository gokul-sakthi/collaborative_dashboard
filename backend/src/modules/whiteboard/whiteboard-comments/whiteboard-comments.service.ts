import { CreateWhiteboardCommentDto, UpdateWhiteboardCommentDto } from "./whiteboard-comments.dto.js";
import * as whiteboardCommentsRepository from "./whiteboard-comments.repository.js";

export async function getCommentsByWhiteboardId(whiteboardId: string) {
    return await whiteboardCommentsRepository.getCommentsByWhiteboardId(whiteboardId);
}

export async function getComment(id: string) {
    return await whiteboardCommentsRepository.getComment(id);
}

export async function createComment(data: CreateWhiteboardCommentDto) {
    return await whiteboardCommentsRepository.createComment(data);
}

export async function updateComment(id: string, data: UpdateWhiteboardCommentDto) {
    return await whiteboardCommentsRepository.updateComment(id, data);
}

export async function deleteComment(id: string) {
    return await whiteboardCommentsRepository.deleteComment(id);
}
