/*
  Warnings:

  - You are about to alter the column `user_one_id` on the `chats` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Int`.
  - You are about to alter the column `user_two_id` on the `chats` table. The data in that column could be lost. The data in that column will be cast from `BigInt` to `Int`.

*/
-- AlterTable
ALTER TABLE `chats` MODIFY `user_one_id` INTEGER NOT NULL,
    MODIFY `user_two_id` INTEGER NOT NULL;

-- AddForeignKey
ALTER TABLE `chats` ADD CONSTRAINT `chats_user_one_id_fkey` FOREIGN KEY (`user_one_id`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `chats` ADD CONSTRAINT `chats_user_two_id_fkey` FOREIGN KEY (`user_two_id`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
