import { RendezvenyImpl } from "../models/Rendezveny";
import { Resztvevo } from "../models/Resztvevo";

export class RendezvenyKezelo {
  private rendezvenyek: RendezvenyImpl[] = [];

  hozzaad(r: RendezvenyImpl) {
    this.rendezvenyek.push(r);
  }

  torol(nev: string) {
    this.rendezvenyek = this.rendezvenyek.filter(r => r.nev !== nev);
  }

  szerkeszt(nev: string, ujAdatok: Partial<RendezvenyImpl>) {
    const r = this.rendezvenyek.find(r => r.nev === nev);
    if (r) Object.assign(r, ujAdatok);
  }

  resztvevoHozzaadas(rendezvenyNev: string, resztvevo: Resztvevo) {
    const r = this.rendezvenyek.find(r => r.nev === rendezvenyNev);
    if (r) r.resztvevok.push(resztvevo);
  }

  resztvevoTorles(rendezvenyNev: string, email: string) {
    const r = this.rendezvenyek.find(r => r.nev === rendezvenyNev);
    if (r) r.resztvevok = r.resztvevok.filter(resztvevo => resztvevo.email !== email);
  }

  tematikusCsoportositas(tema: string): RendezvenyImpl[] {
    return this.rendezvenyek.filter(r => r.tema === tema);
  }

  listaz(): RendezvenyImpl[] {
    return this.rendezvenyek;
  }
}
