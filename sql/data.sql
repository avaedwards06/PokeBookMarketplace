-- -------------------------------------------------------------
-- Items: the catalog of product types
-- -------------------------------------------------------------
INSERT INTO Item (Name)
VALUES
('Sweatshirt'),
('Sweatpants'),
('Dress'),
('Beanie'),
('Gloves'),
('Poncho'),
('T-Shirt'),
('Long Sleeve Shirt'),
('Mini Plush'),
('Small Plush'),
('Medium Plush'),
('Large Plush'),
('Mega Large Plush'),
('Pokemon Card'),
('Pokemon Card Pack'),
('Binder'),
('Card Sleeves'),
('Wallet Card'),
('Small picture'),
('Medium picture'),
('Large picture'),
('Art sleeve'),
('Knit bag charm'),
('Vinyl bag charm'),
('Metal bag charm'),
('Mystery Box Charm'),
('Stuffed bag charm'),
('Clock'),
('Light'),
('Foldable Chair'),
('Mirror'),
('Bean bag chair'),
('Pokemon Manga'),
('Field Guide'),
('Sticker Books'),
('Short Stories'),
('Fruit snacks'),
('Bread'),
('Cookies'),
('Lattes'),
('Cupcakes'),
('Doormat'),
('Bath mat'),
('Play mat'),
('Small Indoor rug'),
('Large Indoor rug'),
('Chibi Figure'),
('Blind Box Figure'),
('Action Figure'),
('Funko Pop');

-- -------------------------------------------------------------
-- Markets (inserted in this order so the IDs match main.js)
-- -------------------------------------------------------------
INSERT INTO Market (Name)
VALUES
('Clothing'),
('Plushie'),
('Pokemon Card'),
('Fan Art'),
('Bag Charm'),
('Furniture'),
('Books'),
('Food'),
('Rug'),
('Figurines');

-- -------------------------------------------------------------
-- Vendors (2 per market)
-- -------------------------------------------------------------
INSERT INTO Vendor (MarketID, Name)
VALUES
((SELECT ID FROM Market WHERE Name = 'Clothing'), 'Totally Styling'),
((SELECT ID FROM Market WHERE Name = 'Clothing'), 'DENSOKU'),
((SELECT ID FROM Market WHERE Name = 'Plushie'), 'Julie''s Plushies'),
((SELECT ID FROM Market WHERE Name = 'Plushie'), 'PokePoke Pocket Plushies'),
((SELECT ID FROM Market WHERE Name = 'Pokemon Card'), 'Chloe''s Cards'),
((SELECT ID FROM Market WHERE Name = 'Pokemon Card'), 'X-TREME Card Deals'),
((SELECT ID FROM Market WHERE Name = 'Fan Art'), 'Red and White Art'),
((SELECT ID FROM Market WHERE Name = 'Fan Art'), 'PokeArtistry'),
((SELECT ID FROM Market WHERE Name = 'Bag Charm'), 'Dingle Dangles'),
((SELECT ID FROM Market WHERE Name = 'Bag Charm'), 'Charmix'),
((SELECT ID FROM Market WHERE Name = 'Furniture'), 'Snorlax Co.'),
((SELECT ID FROM Market WHERE Name = 'Furniture'), 'Sturdy Strong Pokemon'),
((SELECT ID FROM Market WHERE Name = 'Books'), 'Pokeguides and More!'),
((SELECT ID FROM Market WHERE Name = 'Books'), 'Wonders of Pokemon'),
((SELECT ID FROM Market WHERE Name = 'Food'), 'Pokestop Eatery'),
((SELECT ID FROM Market WHERE Name = 'Food'), 'Pokemon Cafe'),
((SELECT ID FROM Market WHERE Name = 'Rug'), 'Rob''s Rugs'),
((SELECT ID FROM Market WHERE Name = 'Rug'), 'Rurururugs!'),
((SELECT ID FROM Market WHERE Name = 'Figurines'), 'Poke-figures'),
((SELECT ID FROM Market WHERE Name = 'Figurines'), 'Action-mon');

-- -------------------------------------------------------------
-- VendorSells: each vendor's listings
-- (must match the real file name exactly)
-- -------------------------------------------------------------
INSERT INTO VendorSells (VendorID, ItemID, Title, Price, Description, Photo, Stock)
VALUES
((SELECT ID FROM Vendor WHERE Name = 'Totally Styling'),
 (SELECT ID FROM Item WHERE Name = 'Gloves'),
 'Vanillite Gloves', 14.95,
 'Kawaii Cute Frosty Vanillite Inspired Gloves perfect for the chilly Pokemon Catching Season!',
 'Vanillite_Gloves_TotallyStyling.jpg', 43),

((SELECT ID FROM Vendor WHERE Name = 'Totally Styling'),
 (SELECT ID FROM Item WHERE Name = 'Dress'),
 'Sylveon Costume Dress', 27.75,
 'Adorale Sylveon costume dress perfect for halloween or cosplay! Runs up to size 5XL.',
 'SylveonCostumeDress_TotallyStyling.jpg', 15),

((SELECT ID FROM Vendor WHERE Name = 'Totally Styling'),
 (SELECT ID FROM Item WHERE Name = 'Beanie'),
 'Snom Knit Beanie', 15.00,
 'Cozy Kawaii Cute Knit Snom Beanie perfect for the chilly Pokemon Catching Season!',
 'SnomKnitBeanie_TotallyStyling.jpg', 27),

((SELECT ID FROM Vendor WHERE Name = 'Totally Styling'),
 (SELECT ID FROM Item WHERE Name = 'Poncho'),
 'Mimikyu Hooded Poncho Cape', 25.00,
 'Cozy Kawaii Cute Mimikyu Hooded Poncho Cape! Comes in sizes S-5XL. Perfect for the chilly Pokemon Catching Season!',
 'MimikyuPoncho_TotallyStyling.webp', 27),

((SELECT ID FROM Vendor WHERE Name = 'DENSOKU'),
 (SELECT ID FROM Item WHERE Name = 'Sweatshirt'),
 'Pikachu Hoodie', 36.00,
 'Sleek, Soft, Irresistible Pikachu Hoodie.',
 'Pikachu_Hoodie_DENSOKU.jpg', 20),

((SELECT ID FROM Vendor WHERE Name = 'DENSOKU'),
 (SELECT ID FROM Item WHERE Name = 'Sweatpants'),
 'Normal Type Sweatpants', 28.00,
 'Cozy smooth 100% cotton sweatpants with a subtle Normal Type design. Perfect for lounging or casual outings.',
 'NormalTypeSweatpants_DENSOKU.jpg', 20),

((SELECT ID FROM Vendor WHERE Name = 'DENSOKU'),
 (SELECT ID FROM Item WHERE Name = 'T-Shirt'),
 'Clefairy and Togepi Pink T-Shirt', 15.00,
 'Cozy smooth 100% cotton t-shirt with a subtle Clefairy and Togepidesign. Perfect for lounging or casual outings.',
 'ClefairyShirt_DENSOKU.jpeg', 20),

 ((SELECT ID FROM Vendor WHERE Name = 'DENSOKU'),
 (SELECT ID FROM Item WHERE Name = 'Long Sleeve Shirt'),
 'Pikachu Long Sleeve Shirt', 22.00,
 'Cozy smooth 100% cotton Long Sleeve Shirt with a Neon Blue and Green Pikachu Design.',
 'PikachuLongSleeveShirt_DENSOKU.jpg', 10),


((SELECT ID FROM Vendor WHERE Name = 'DENSOKU'),
 (SELECT ID FROM Item WHERE Name = 'Sweatpants'),
 'Mimikyu Sweatpants', 28.00,
 'MimikyuSweatpants_DENSOKU.jpg', 20),

((SELECT ID FROM Vendor WHERE Name = 'Julie''s Plushies'),
 (SELECT ID FROM Item WHERE Name = 'Large Plush'),
 'Large Mosslax Plushie', 40.00,
 'Mosslax_Plushie_JuliesPlushies.jpg', 10),

((SELECT ID FROM Vendor WHERE Name = 'Julie''s Plushies'),
 (SELECT ID FROM Item WHERE Name = 'Mini Plush'),
 'Mini Poliwag Plushie', 10.00,
 'Polywag_Plushie_JuliesPlushies.jpg', 169),

((SELECT ID FROM Vendor WHERE Name = 'Julie''s Plushies'),
 (SELECT ID FROM Item WHERE Name = 'Mega Large Plush'),
 'Giant Gardevoir Plushie', 200.00,
 'GiantGardevoirPlushie_JuliesPlushies.jpg', 11),

((SELECT ID FROM Vendor WHERE Name = 'Red and White Art'),
 (SELECT ID FROM Item WHERE Name = 'Large picture'),
 'Assorted Pokemon 30 inch Artwork', 25.00,
 'AssortedPokemon_LargePicture_RedAndWhiteArt.jpg', 5),

 ((SELECT ID FROM Vendor WHERE Name = 'Red and White Art'),
 (SELECT ID FROM Item WHERE Name = 'Medium picture'),
 'Ash Ketchum and Pikachu 15 inch Artwork', 18.00,
 'AshKetchumPikachuMediumPicture_RedandWhiteArt.jpeg', 5),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokestop Eatery'),
 (SELECT ID FROM Item WHERE Name = 'Cookies'),
 'Assorted Sugar Cookies 12 Pack', 12.00,
 'AssortedSugarCookies_PokestopEatery.jpg', 300),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokestop Eatery'),
 (SELECT ID FROM Item WHERE Name = 'Fruit snacks'),
 'Assorted Fruit Snacks 10 Pack', 4.00,
 'PokemonFruitSnacks_PokestopEatery.webp', 80),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokemon Cafe'),
 (SELECT ID FROM Item WHERE Name = 'Bread'),
 'Eeveelutions Bread Rolls', 38.00,
 'EeveelutionBreadRolls_PokemonCafe.jpg', 20),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokemon Cafe'),
 (SELECT ID FROM Item WHERE Name = 'Lattes'),
 'Pokemon Latte Art Kit', 21.00,
 'PokemonLatteArtKit_PokemonCafe.jpeg', 50),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokemon Cafe'),
 (SELECT ID FROM Item WHERE Name = 'Cupcakes'),
 'Pokeball Cupcakes 8 pack', 28.00,
 'PokeballCupcakes8Pack_PokemonCafe.webp', 50),

 ((SELECT ID FROM Vendor WHERE Name = 'Poke-figures'),
 (SELECT ID FROM Item WHERE Name = 'Chibi Figure'),
 'Chibi Team Rocket Figure Pack', 35.00,
 'ChibiTeamRocketSet_PokeFigures.jpg', 12),

 ((SELECT ID FROM Vendor WHERE Name = 'Poke-figures'),
 (SELECT ID FROM Item WHERE Name = 'Funko Pop'),
 'Premium Pikachu Funko Pop', 15.00,
 'PremiumPikachuFunkoPop_PokeFigures.png', 34),

 ((SELECT ID FROM Vendor WHERE Name = 'Chloe''s Cards'),
 (SELECT ID FROM Item WHERE Name = 'Pokemon Card Pack'),
 'Cute Cat Card Bundle', 19.00,
 'Cute_Cat_Card_Bundle_ChloesCards.jpg', 1),

 ((SELECT ID FROM Vendor WHERE Name = 'Chloe''s Cards'),
 (SELECT ID FROM Item WHERE Name = 'Binder'),
 'Green Shaymin Binder', 37.00,
 'ShayminGreenBinder_ChloesCards.webp', 66),

 ((SELECT ID FROM Vendor WHERE Name = 'Chloe''s Cards'),
 (SELECT ID FROM Item WHERE Name = 'Card Sleeves'),
 'Squirtle Card Sleeves (65 Pack)', 15.00,
 'SquirtleCardSleeves_ChloesCards.jpg', 53),

 ((SELECT ID FROM Vendor WHERE Name = 'PokeArtistry'),
 (SELECT ID FROM Item WHERE Name = 'Wallet Card'),
 'Eevee Vaporeon Wallet Card', 24.00,
 'EeveeVaporeonWalletCard_PokeArtistry.jpg', 7),

 ((SELECT ID FROM Vendor WHERE Name = 'PokeArtistry'),
 (SELECT ID FROM Item WHERE Name = 'Small picture'),
 'Yellow Simple Small Pokemon Print', 12.00,
 'PokemonSmallPicture_PokeArtistry.jpeg', 19),

 ((SELECT ID FROM Vendor WHERE Name = 'PokeArtistry'),
 (SELECT ID FROM Item WHERE Name = 'Art sleeve'),
 'Size Small 8" Art Sleeve - 6 pack', 7.00,
 'PrintSleeves_PokeArtistry.jpg', 50),

 ((SELECT ID FROM Vendor WHERE Name = 'PokeArtistry'),
 (SELECT ID FROM Item WHERE Name = 'Art sleeve'),
 'Size Medium 15" Art Sleeve - 6 pack', 16.00,
 'PrintSleeves_PokeArtistry.jpg', 50),

 ((SELECT ID FROM Vendor WHERE Name = 'PokeArtistry'),
 (SELECT ID FROM Item WHERE Name = 'Art sleeve'),
 'Size Large 30" Art Sleeve - 6 pack', 26.00,
 'PrintSleeves_PokeArtistry.jpg', 50),

 ((SELECT ID FROM Vendor WHERE Name = 'X-TREME Card Deals'),
 (SELECT ID FROM Item WHERE Name = 'Pokemon Card'),
 'Graded Rainbow Rare Charizard Card', 24.00,
 'GradedRainbowRareCharizardCard_XTREAMCardDeals.jpg', 1),

 ((SELECT ID FROM Vendor WHERE Name = 'Charmix'),
 (SELECT ID FROM Item WHERE Name = 'Metal bag charm'),
 'Jigglypuff Metal Bag Charm', 8.00,
 'JigglypuffBagCharm_Charmix.jpg', 17),

 ((SELECT ID FROM Vendor WHERE Name = 'Charmix'),
 (SELECT ID FROM Item WHERE Name = 'Knit bag charm'),
 'Starter Knit Bag Charm', 8.00,
 'KnitStarterKeychain_Charmix.webp', 14),

 ((SELECT ID FROM Vendor WHERE Name = 'Dingle Dangles'),
 (SELECT ID FROM Item WHERE Name = 'Vinyl bag charm'),
 'Psyduck Vinyl Bag Charm', 8.00,
 'PsyduckVinylBagCharm_DingleDangles.webp', 19),

 ((SELECT ID FROM Vendor WHERE Name = 'Dingle Dangles'),
 (SELECT ID FROM Item WHERE Name = 'Mystery Box Charm'),
 'Mystery Mini Backpack Bag Charm', 12.00,
 'MysteryMiniBackpackBagCharm_DingleDangles.jpg', 25),

 ((SELECT ID FROM Vendor WHERE Name = 'Dingle Dangles'),
 (SELECT ID FROM Item WHERE Name = 'Stuffed bag charm'),
 'Plush Stuffed Lucario Bag Charm', 7.00,
 'StuffedLucarioBagCharm_DingleDangles.png', 25),

 ((SELECT ID FROM Vendor WHERE Name = 'Wonders of Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Pokemon Manga'),
 'Pokemon Adventures Volume 1', 12.00,
 'PokemonAdventures_Volume1_WondersOfPokemon.jpg', 35),

 ((SELECT ID FROM Vendor WHERE Name = 'Wonders of Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Sticker Books'),
 'Pokemon 1001 Sticker Book', 13.00,
 'Pokemon1001StickerBook_WondersOfPokemon.jpg', 45),

 ((SELECT ID FROM Vendor WHERE Name = 'Wonders of Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Short Stories'),
 'Pokemon 5-Minute Stories', 9.00,
 'Pokemon5MinuteStories_WondersOfPokemon.jpeg', 108),

 ((SELECT ID FROM Vendor WHERE Name = 'Pokeguides and More!'),
 (SELECT ID FROM Item WHERE Name = 'Field Guide'),
 'Pokemon Deluxe Character Guide', 21.00,
 'PokemonDeluxeCharacterGuide_PokeguidesAndMore.jpg', 35),

 ((SELECT ID FROM Vendor WHERE Name = 'Action-mon'),
 (SELECT ID FROM Item WHERE Name = 'Blind Box Figure'),
 'Pokemon Chinese Exclusive Dream Drawing 151 Figurine Toy Blind Box', 12.00,
 'PokemonChineseExclusiveDreamDrawing151FigurineToyBlindBox_Actionmon.jpg', 15),

 ((SELECT ID FROM Vendor WHERE Name = 'Action-mon'),
 (SELECT ID FROM Item WHERE Name = 'Action Figure'),
 'Armarouge Action Figure', 26.00,
 'ArmarougeActionFigure_ActionMon.jpg', 15),

 ((SELECT ID FROM Vendor WHERE Name = 'Sturdy Strong Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Foldable Chair'),
 'Kids Folding Beach Chair', 12.00,
 'PokemonKidsFoldingBeachChair_SturdyStrongPokemon.jpg', 65),

 ((SELECT ID FROM Vendor WHERE Name = 'Sturdy Strong Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Mirror'),
 'Retro Pokemon Gameboy Mirror', 127.00,
 'PokemonRetroGameboyMirror_SturdyStrongPokemon.webp', 7),

 ((SELECT ID FROM Vendor WHERE Name = 'Wonders of Pokemon'),
 (SELECT ID FROM Item WHERE Name = 'Pokemon Manga'),
 'Pokemon Scarlet and Violet Volume 1', 12.00,
 'PokemonScarletandViolet_Volume1_WondersOfPokemon.jpg', 26),

 ((SELECT ID FROM Vendor WHERE Name = 'Snorlax Co.'),
 (SELECT ID FROM Item WHERE Name = 'Light'),
 'Sleepy Pikachu Nightlight', 37.00,
 'SleepyPikachuNightlight_SnorlaxCo.jpg', 55),

 ((SELECT ID FROM Vendor WHERE Name = 'Snorlax Co.'),
 (SELECT ID FROM Item WHERE Name = 'Clock'),
 'Pastel Pokemon Wall Clock', 25.00,
 'PastelPokemonWallClock_SnorlaxCo.jpg', 13),

 ((SELECT ID FROM Vendor WHERE Name = 'PokePoke Pocket Plushies'),
 (SELECT ID FROM Item WHERE Name = 'Medium Plush'),
 'Astronaut Pikachu Plushie', 26.00,
 'Pikachu_Astronaut_Plushie_PokePokePocketPlushies.jpg', 11),

 ((SELECT ID FROM Vendor WHERE Name = 'PokePoke Pocket Plushies'),
 (SELECT ID FROM Item WHERE Name = 'Small Plush'),
 'Venonat Plushie', 13.00,
 'VenonatSmallPlush_PokePokePocketPlushies.jpg', 11),

 ((SELECT ID FROM Vendor WHERE Name = 'Rurururugs!'),
 (SELECT ID FROM Item WHERE Name = 'Doormat'),
 'Pikachu & Fuecoco Holiday Doormat', 15.00,
 'PikachuFuecocoHolidayPokemonDoormat_Rurururugs.jpg', 46),

 ((SELECT ID FROM Vendor WHERE Name = 'Rurururugs!'),
 (SELECT ID FROM Item WHERE Name = 'Large Indoor rug'),
 'Mimikyu Large Indoor Rug', 189.00,
 'LargeIndoorMimikyuRug_Rurururugs.webp', 12),

 ((SELECT ID FROM Vendor WHERE Name = 'Rob''s Rugs'),
 (SELECT ID FROM Item WHERE Name = 'Bath mat'),
 'Pikachu Bath Mat', 15.00,
 'PikachuBathMat_RobsRugs.webp', 22),

 ((SELECT ID FROM Vendor WHERE Name = 'Rob''s Rugs'),
 (SELECT ID FROM Item WHERE Name = 'Small Indoor rug'),
 'Pikachu Small Indoor Rug', 25.00,
 'PikachuSmallIndoorRug_RobsRugs.jpg', 30),

 ((SELECT ID FROM Vendor WHERE Name = 'Rob''s Rugs'),
 (SELECT ID FROM Item WHERE Name = 'Play mat'),
 'Pokemon Play Mat', 20.00,
 'PokemonPlayMat_RobsRugs.jpg', 25),

 ((SELECT ID FROM Vendor WHERE Name = 'Snorlax Co.'),
 (SELECT ID FROM Item WHERE Name = 'Bean bag chair'),
 'Snorlax Bean Bag Chair', 37.00,
 'SnorlaxBeanBagChair_SnorlaxCo.jpg', 47);