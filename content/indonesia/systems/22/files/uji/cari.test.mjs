import {test} from "node:test";
import assert from "node:assert/strict";
import {cari} from "./cari.mjs";
const daftar=["Es kopi","Teh panas","Es jeruk"];
test("abaikan kapital dan spasi",()=>assert.deepEqual(cari(daftar,"  ES  "),["Es kopi","Es jeruk"]));
test("tak ada kecocokan",()=>assert.deepEqual(cari(daftar,"soda"),[]));
test("semua menu saat kosong",()=>assert.deepEqual(cari(daftar,""),daftar));
