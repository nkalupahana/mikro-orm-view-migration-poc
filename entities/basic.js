import { defineEntity, p } from "@mikro-orm/core";

export const Basic = defineEntity({
    name: "basic",
    properties: {
        id: p.integer().primary()
    }
});