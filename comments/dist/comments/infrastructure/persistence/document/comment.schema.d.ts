import { HydratedDocument } from 'mongoose';
export type CommentDocument = HydratedDocument<CommentDocumentClass>;
export declare class CommentDocumentClass {
    postId: string;
    author: string;
    content: string;
}
export declare const CommentSchema: import("mongoose").Schema<CommentDocumentClass, import("mongoose").Model<CommentDocumentClass, any, any, any, import("mongoose").Document<unknown, any, CommentDocumentClass, any, {}> & CommentDocumentClass & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, CommentDocumentClass, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<CommentDocumentClass>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<CommentDocumentClass> & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
