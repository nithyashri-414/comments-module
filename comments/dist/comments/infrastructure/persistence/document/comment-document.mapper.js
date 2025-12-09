"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentDocumentMapper = void 0;
const comment_model_1 = require("../../../domain/comment.model");
class CommentDocumentMapper {
    static toDomain(doc) {
        return new comment_model_1.CommentModel({
            id: doc._id.toString(),
            postId: doc.postId,
            author: doc.author,
            content: doc.content,
            createdAt: doc.createdAt,
        });
    }
    static toPersistence(comment) {
        return {
            postId: comment.postId,
            author: comment.author,
            content: comment.content,
        };
    }
}
exports.CommentDocumentMapper = CommentDocumentMapper;
//# sourceMappingURL=comment-document.mapper.js.map