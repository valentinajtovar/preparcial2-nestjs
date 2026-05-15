import { HydratedDocument } from 'mongoose';
export type TravelPlanDocument = HydratedDocument<TravelPlan>;
export declare class Expense {
    description: string;
    amount: number;
    category: string;
}
export declare const ExpenseSchema: import("mongoose").Schema<Expense, import("mongoose").Model<Expense, any, any, any, any, any, Expense>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Expense, import("mongoose").Document<unknown, {}, Expense, {
    id: string;
}, import("mongoose").DefaultSchemaOptions> & Omit<Expense & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    description?: import("mongoose").SchemaDefinitionProperty<string, Expense, import("mongoose").Document<unknown, {}, Expense, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Expense & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    amount?: import("mongoose").SchemaDefinitionProperty<number, Expense, import("mongoose").Document<unknown, {}, Expense, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Expense & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    category?: import("mongoose").SchemaDefinitionProperty<string, Expense, import("mongoose").Document<unknown, {}, Expense, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<Expense & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, Expense>;
export declare class TravelPlan {
    title: string;
    startDate: Date;
    endDate: Date;
    destinationCountryCode: string;
    expenses: Expense[];
    userId: string;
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
    expenses?: import("mongoose").SchemaDefinitionProperty<Expense[], TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
    userId?: import("mongoose").SchemaDefinitionProperty<string, TravelPlan, import("mongoose").Document<unknown, {}, TravelPlan, {
        id: string;
    }, import("mongoose").DefaultSchemaOptions> & Omit<TravelPlan & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }, "id"> & {
        id: string;
    }> | undefined;
}, TravelPlan>;
