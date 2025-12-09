"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentRelationalMapper = void 0;
const comment_model_1 = require("../../../domain/comment.model");
class CommentRelationalMapper {
    static toDomain(entity) {
        return new comment_model_1.CommentModel({
            id: entity.id,
            postId: entity.postId,
            author: entity.author,
            content: entity.content,
            createdAt: entity.createdAt,
        });
    }
    static toPersistence(dto) {
        return {
            postId: dto.postId,
            author: dto.author,
            content: dto.content,
        };
    }
}
exports.CommentRelationalMapper = CommentRelationalMapper;
//# sourceMappingURL=comment-relational.mapper.js.map