import dotenv from 'dotenv';
dotenv.config();

import { PrismaClient } from '../generated/prisma/client';

const prisma = new PrismaClient();

async function main() {
	await prisma.kategoria.upsert({
		where: { id: 1 },
		update: { nev: 'Csokrok' },
		create: { id: 1, nev: 'Csokrok' },
	});

	await prisma.kategoria.upsert({
		where: { id: 2 },
		update: { nev: 'Cserepes novenyek' },
		create: { id: 2, nev: 'Cserepes novenyek' },
	});

	await prisma.kategoria.upsert({
		where: { id: 3 },
		update: { nev: 'Kiegeszitok' },
		create: { id: 3, nev: 'Kiegeszitok' },
	});

	const aruk = [
		{
			id: 1,
			nev: 'Voros rozsacsokor',
			kategoriaId: 1,
			leiras: '12 szal friss voros rozsa diszcsomagolasban',
			keszlet: 18,
			ar: 10990,
			kepUrl: '/images/voros-rozsacsokor.jpg',
		},
		{
			id: 2,
			nev: 'Tulipancsokor',
			kategoriaId: 1,
			leiras: 'Tavaszi szines tulipan valogatas 15 szallal',
			keszlet: 22,
			ar: 8490,
			kepUrl: '/images/tulipancsokor.jpg',
		},
		{
			id: 3,
			nev: 'Vegyes mezei csokor',
			kategoriaId: 1,
			leiras: 'Szezonalis viragokbol kotott mezei stilusu csokor',
			keszlet: 14,
			ar: 6990,
			kepUrl: '/images/mezei-csokor.jpg',
		},
		{
			id: 4,
			nev: 'Orchidea cserpben',
			kategoriaId: 2,
			leiras: 'Feher phalaenopsis orchidea diszcserepben',
			keszlet: 9,
			ar: 9990,
			kepUrl: '/images/orchidea.jpg',
		},
		{
			id: 5,
			nev: 'Anyosnyelv',
			kategoriaId: 2,
			leiras: 'Igenytelen, levegot tisztito szobanoveny',
			keszlet: 16,
			ar: 5490,
			kepUrl: '/images/anyosnyelv.jpg',
		},
		{
			id: 6,
			nev: 'Fikusz benjamina',
			kategoriaId: 2,
			leiras: 'Dus lombu zold noveny nappaliba vagy irodaba',
			keszlet: 11,
			ar: 7990,
			kepUrl: '/images/fikusz.jpg',
		},
		{
			id: 7,
			nev: 'Diszcserep keramia',
			kategoriaId: 3,
			leiras: '18 cm-es feher keramia diszcserep',
			keszlet: 35,
			ar: 2490,
			kepUrl: '/images/diszcserep.jpg',
		},
		{
			id: 8,
			nev: 'Szalagcsomagolas',
			kategoriaId: 3,
			leiras: 'Dekorativ szalag es csomagolohalo csokrokhoz',
			keszlet: 60,
			ar: 990,
			kepUrl: '/images/szalagcsomagolas.jpg',
		},
		{
			id: 9,
			nev: 'Oazis viraghab',
			kategoriaId: 3,
			leiras: 'Nedvtarto viragkoto hab elorendezesekhez',
			keszlet: 40,
			ar: 790,
			kepUrl: '/images/oazis-hab.jpg',
		},
		{
			id: 10,
			nev: 'Ajandekkartya 10000',
			kategoriaId: 3,
			leiras: 'Bevalthato ajandekkartya 10 000 Ft ertekben',
			keszlet: 50,
			ar: 10000,
			kepUrl: '/images/ajandekkartya-10000.jpg',
		},
	];

	for (const aru of aruk) {
		await prisma.aru.upsert({
			where: { id: aru.id },
			update: aru,
			create: aru,
		});
	}

	console.log('10 aru beszurva/frissitve.');
}

main()
	.catch((error) => {
		console.error(error);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
