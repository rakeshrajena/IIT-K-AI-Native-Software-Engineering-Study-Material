"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Practice: Type some values
const label = "F2";
const count = 3;
const active = true;
const scores = [10, 20, 30];
// This would be an error - a string can't go into a number[]:
// scores.push("oops");
console.log(label, count, active, scores);
