"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function describe(p) {
    switch (p.kind) {
        case "cash":
            return `Paid $${p.amount} in cash`;
        case "card":
            return `Paid by card ending ${p.last4}`;
    }
}
console.log(describe({ kind: "cash", amount: 20 }));
console.log(describe({ kind: "card", last4: "4242" }));
