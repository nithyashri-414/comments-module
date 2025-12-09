"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommentDocumentRepository = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const mongoose_2 = require("mongoose");
const comment_schema_1 = require("./comment.schema");
const comment_document_mapper_1 = require("./comment-document.mapper");
let CommentDocumentRepository = class CommentDocumentRepository {
    model;
    constructor(model) {
        this.model = model;
    }
    async create(comment) {
        const payload = comment_document_mapper_1.CommentDocumentMapper.toPersistence(comment);
        const created = await this.model.create(payload);
        return comment_document_mapper_1.CommentDocumentMapper.toDomain(created);
    }
    async findAll() {
        const docs = await this.model.find().sort({ createdAt: -1 }).exec();
        return docs.map((d) => comment_document_mapper_1.CommentDocumentMapper.toDomain(d));
    }
    async findByPostId(postId) {
        const docs = await this.model.find({ postId }).sort({ createdAt: -1 }).exec();
        return docs.map((d) => comment_document_mapper_1.CommentDocumentMapper.toDomain(d));
    }
};
exports.CommentDocumentRepository = CommentDocumentRepository;
exports.CommentDocumentRepository = CommentDocumentRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(comment_schema_1.CommentDocumentClass.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], CommentDocumentRepository);
//# sourceMappingURL=comment-document.repository.js.map