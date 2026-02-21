-- CreateTable
CREATE TABLE `Kategoria` (
    `id` INTEGER NOT NULL,
    `nev` VARCHAR(191) NOT NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Aru` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nev` VARCHAR(191) NOT NULL,
    `kategoriaId` INTEGER NULL,
    `leiras` VARCHAR(191) NULL,
    `keszlet` INTEGER NULL,
    `ar` INTEGER NULL,
    `kepUrl` VARCHAR(191) NULL,

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- AddForeignKey
ALTER TABLE `Aru` ADD CONSTRAINT `Aru_kategoriaId_fkey` FOREIGN KEY (`kategoriaId`) REFERENCES `Kategoria`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;
