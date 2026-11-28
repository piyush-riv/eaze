import "dotenv/config"

import prisma from "../lib/prisma.js"

async function checkDatabase(): Promise<void> {
    try{
        await prisma.$connect();
        await prisma.$queryRaw`SELECT 1`;
        
        console.log("Database connection successful");
        console.log("Postgresql ready");
    }
    catch(error){
        console.error("Database connection failed");
        if(error instanceof Error){
            console.error(error.message);
        }
        else{
            console.error(error)
        }
        process.exitCode = 1;
    }
    finally {
    await prisma.$disconnect();
  }
}
checkDatabase();