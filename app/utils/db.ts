import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { Prisma, PrismaClient } from "@/prisma/generated/client";

const createPrismaClient = () => {
  const adapter = new PrismaBetterSqlite3({
    url: `${process.env.DATABASE_URL}`,
  });
  return new PrismaClient({ adapter });
};

declare const globalThis: {
  prismaGlobal: ReturnType<typeof createPrismaClient>;
} & typeof global;

const prisma = globalThis.prismaGlobal ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalThis.prismaGlobal = prisma;
}

const prismaSoftDelete = prisma.$extends({
  model: {
    $allModels: {
      async delete<M, A>(
        this: M,
        where: Prisma.Args<M, "delete">,
      ): Promise<Prisma.Result<M, A, "update">> {
        const context = Prisma.getExtensionContext(this);

        return (context as any).update({
          ...where,
          data: {
            deletedAt: new Date(),
            status: false,
          },
        });
      },
    },
  },
});

export { prismaSoftDelete };
export default prisma;