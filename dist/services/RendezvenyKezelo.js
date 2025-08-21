"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendezvenyKezelo = void 0;
class RendezvenyKezelo {
    constructor() {
        this.rendezvenyek = [];
    }
    hozzaad(r) {
        this.rendezvenyek.push(r);
    }
    torol(nev) {
        this.rendezvenyek = this.rendezvenyek.filter(r => r.nev !== nev);
    }
    szerkeszt(nev, ujAdatok) {
        const r = this.rendezvenyek.find(r => r.nev === nev);
        if (r)
            Object.assign(r, ujAdatok);
    }
    resztvevoHozzaadas(rendezvenyNev, resztvevo) {
        const r = this.rendezvenyek.find(r => r.nev === rendezvenyNev);
        if (r)
            r.resztvevok.push(resztvevo);
    }
    resztvevoTorles(rendezvenyNev, email) {
        const r = this.rendezvenyek.find(r => r.nev === rendezvenyNev);
        if (r)
            r.resztvevok = r.resztvevok.filter(resztvevo => resztvevo.email !== email);
    }
    tematikusCsoportositas(tema) {
        return this.rendezvenyek.filter(r => r.tema === tema);
    }
    listaz() {
        return this.rendezvenyek;
    }
}
exports.RendezvenyKezelo = RendezvenyKezelo;
