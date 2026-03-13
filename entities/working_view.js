import { defineEntity, p } from "@mikro-orm/core";

export const WorkingView = defineEntity({
    name: 'working_view',
    view: true,
    expression: `SELECT id FROM basic`,
    properties: {
        id: p.integer().primary()
    }
});