import { defineEntity, p } from "@mikro-orm/core";

export const BrokenView = defineEntity({
    name: 'broken_view',
    view: true,
    expression: `
    SELECT 
    id, *
    FROM basic`,
    properties: {
        id: p.integer().primary()
    }
});