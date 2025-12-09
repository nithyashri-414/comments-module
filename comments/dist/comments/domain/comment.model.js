"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentModel = void 0;
class CommentModel {
    id;
    postId;
    author;
    content;
    createdAt;
    constructor(partial) {
        Object.assign(this, partial);
    }
}
exports.CommentModel = CommentModel;
//# sourceMappingURL=comment.model.js.map