import { Resztvevo } from "./Resztvevo";

export interface Rendezveny {
  nev: string;
  helyszin: string;
  ido: Date;
  resztvevok: Resztvevo[];
  tema: string;
}

export class RendezvenyImpl implements Rendezveny {
  constructor(
    public nev: string,
    public helyszin: string,
    public ido: Date,
    public resztvevok: Resztvevo[] = [],
    public tema: string
  ) {}
}
