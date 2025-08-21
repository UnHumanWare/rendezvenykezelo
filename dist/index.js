"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const Rendezveny_1 = require("./models/Rendezveny");
const RendezvenyKezelo_1 = require("./services/RendezvenyKezelo");
const kezelo = new RendezvenyKezelo_1.RendezvenyKezelo();
const r1 = new Rendezveny_1.RendezvenyImpl("Tech Meetup", "Budapest", new Date("2025-09-01"), [], "Technológia");
kezelo.hozzaad(r1);
kezelo.resztvevoHozzaadas("Tech Meetup", { nev: "Kiss Anna", email: "anna@example.com" });
console.log("Tematikus rendezvények:", kezelo.tematikusCsoportositas("Technológia"));
