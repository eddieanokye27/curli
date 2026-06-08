import "dotenv/config";
import prisma from "@/src/lib/prisma";

async function main() {
  const userInfo = await prisma.user.findFirst({
    where: { email: "eddieanokye27@gmail.com" },
  });

  console.log(userInfo);
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect;
  });
