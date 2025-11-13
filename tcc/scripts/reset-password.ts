import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

async function main() {
  const [, , email, newPassword] = process.argv

  if (!email || !newPassword) {
    console.error('Uso: ts-node scripts/reset-password.ts <email> <nova_senha>')
    process.exit(1)
  }

  const prisma = new PrismaClient()
  try {
    const user = await prisma.usuario.findUnique({ where: { email } })
    if (!user) {
      console.error(`Usuário com email ${email} não encontrado`)
      process.exit(2)
    }

    const hashed = await bcrypt.hash(newPassword, 10)
    await prisma.usuario.update({ where: { email }, data: { senha_usuario: hashed } })

    console.log(`Senha do usuário ${email} redefinida com sucesso.`)
  } catch (err) {
    console.error('Erro ao redefinir senha:', err instanceof Error ? err.message : String(err))
    process.exit(3)
  } finally {
    await prisma.$disconnect()
  }
}

main()