"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendezvenyImpl = void 0;
class RendezvenyImpl {
    constructor(nev, helyszin, ido, resztvevok = [], tema) {
        this.nev = nev;
        this.helyszin = helyszin;
        this.ido = ido;
        this.resztvevok = resztvevok;
        this.tema = tema;
    }
}
exports.RendezvenyImpl = RendezvenyImpl;
