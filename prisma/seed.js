const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  // Limpar dados existentes (opcional, cuidado em produção)
  await prisma.movie.deleteMany();
  await prisma.director.deleteMany();

  // Criar Diretores
  const nolan = await prisma.director.create({
    data: {
      name: 'Christopher Nolan',
      birthYear: 1970,
      movies: {
        create: [
          { title: 'Inception', releaseYear: 2010 },
          { title: 'Oppenheimer', releaseYear: 2023 }
        ]
      }
    }
  });

  const tarantino = await prisma.director.create({
    data: {
      name: 'Quentin Tarantino',
      birthYear: 1963,
      movies: {
        create: [
          { title: 'Pulp Fiction', releaseYear: 1994 }
        ]
      }
    }
  });

  console.log('✅ Seed finalizado com sucesso!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });