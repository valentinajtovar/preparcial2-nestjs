import { HydratedDocument } from 'mongoose';
export type CountryDocument = HydratedDocument<Country>;
export declare class Country {
    alpha3Code: string;
    name: string;
    capital: string;
    population: number;
    flagUrl: string;
}
export declare const CountrySchema: import("mongoose").Schema<Country, import("mongoose").Model<Country, any, any, any, any, any, Country>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Country, import("mongoose").Document<unknown, {}, Country, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    alpha3Code?: import("mongoose").SchemaDefinitionProperty<string, Country, import("mongoose").Document<unknown, {}, Country, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    name?: import("mongoose").SchemaDefinitionProperty<string, Country, import("mongoose").Document<unknown, {}, Country, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    capital?: import("mongoose").SchemaDefinitionProperty<string, Country, import("mongoose").Document<unknown, {}, Country, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    population?: import("mongoose").SchemaDefinitionProperty<number, Country, import("mongoose").Document<unknown, {}, Country, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    flagUrl?: import("mongoose").SchemaDefinitionProperty<string, Country, import("mongoose").Document<unknown, {}, Country, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Country & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Country>;
