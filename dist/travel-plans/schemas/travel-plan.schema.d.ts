import { HydratedDocument } from 'mongoose';
export type TravelPlanDocument = HydratedDocument<TravelPlan>;
export declare class TravelPlan {
    title: string;
    startDate: Date;
    endDate: Date;
    destinationCountryCode: string;
}
export declare const TravelPlanSchema: import("mongoose").Schema<TravelPlan, import("mongoose").Model<TravelPlan, any, any, any, any, any, TravelPlan>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    title?: import("mongoose").SchemaDefinitionProperty<string, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    startDate?: import("mongoose").SchemaDefinitionProperty<Date, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    endDate?: import("mongoose").SchemaDefinitionProperty<Date, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    destinationCountryCode?: import("mongoose").SchemaDefinitionProperty<string, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, TravelPlan>;
