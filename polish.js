import * as pass600 from "./polish600.js";
import * as pass480 from "./polish480.js";
import * as pass360 from "./polish360.js";
import * as first from "./polish0.js";
import * as second from "./polish120.js";
import * as third from "./polish240.js";
const passes=[first,second,third,pass360,pass480,pass600];
export const fieldArt=Object.assign({},...passes.map(p=>p.fields));
export const boltArt=Object.assign({},...passes.map(p=>p.bolts));
