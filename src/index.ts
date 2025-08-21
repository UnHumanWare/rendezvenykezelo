import { RendezvenyImpl } from "./models/Rendezveny";
import { RendezvenyKezelo } from "./services/RendezvenyKezelo";

const kezelo = new RendezvenyKezelo();

const r1 = new RendezvenyImpl("Tech Meetup", "Budapest", new Date("2025-09-01"), [], "Technológia");
kezelo.hozzaad(r1);

kezelo.resztvevoHozzaadas("Tech Meetup", { nev: "Kiss Anna", email: "anna@example.com" });

console.log("Tematikus rendezvények:", kezelo.tematikusCsoportositas("Technológia"));
