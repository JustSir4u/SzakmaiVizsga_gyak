START TRANSACTION;

INSERT INTO Kategoria (id, nev)
VALUES
(1, 'Csokrok'),
(2, 'Cserepes novenyek'),
(3, 'Kiegeszitok');

INSERT INTO Aru (id, nev, kategoriaId, leiras, keszlet, ar, kepUrl)
VALUES
(1, 'Voros rozsacsokor', 1, '12 szal friss voros rozsa diszcsomagolasban', 18, 10990, '/images/voros-rozsacsokor.jpg'),
(2, 'Tulipancsokor', 1, 'Tavaszi szines tulipan valogatas 15 szallal', 22, 8490, '/images/tulipancsokor.jpg'),
(3, 'Vegyes mezei csokor', 1, 'Szezonalis viragokbol kotott mezei stilusu csokor', 14, 6990, '/images/mezei-csokor.jpg'),
(4, 'Orchidea cserpben', 2, 'Feher phalaenopsis orchidea diszcserepben', 9, 9990, '/images/orchidea.jpg'),
(5, 'Anyosnyelv', 2, 'Igenytelen, levegot tisztito szobanoveny', 16, 5490, '/images/anyosnyelv.jpg'),
(6, 'Fikusz benjamina', 2, 'Dus lombu zold noveny nappaliba vagy irodaba', 11, 7990, '/images/fikusz.jpg'),
(7, 'Diszcserep keramia', 3, '18 cm-es feher keramia diszcserep', 35, 2490, '/images/diszcserep.jpg'),
(8, 'Szalagcsomagolas', 3, 'Dekorativ szalag es csomagolohalo csokrokhoz', 60, 990, '/images/szalagcsomagolas.jpg'),
(9, 'Oazis viraghab', 3, 'Nedvtarto viragkoto hab elorendezesekhez', 40, 790, '/images/oazis-hab.jpg'),
(10, 'Ajandekkartya 10000', 3, 'Bevalthato ajandekkartya 10 000 Ft ertekben', 50, 10000, '/images/ajandekkartya-10000.jpg');

COMMIT;