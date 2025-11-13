const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed do banco de dados...');

  // Criar empresa padrão
  const empresa = await prisma.empresa.upsert({
    where: { cnpj: '12.345.678/0001-90' },
    update: {},
    create: {
      nome_empresa: 'Empresa Padrão',
      cnpj: '12.345.678/0001-90',
      email_empresarial: 'contato@empresapadrao.com',
      telefone: '(11) 1234-5678',
      estado: 'SP',
      cidade: 'São Paulo',
      cep: '01234-567',
      bairro: 'Centro',
      endereco: 'Rua Principal',
      numero: '100',
      status_ativo: true,
    },
  });

  console.log('✅ Empresa criada:', empresa.nome_empresa);

  // Criar permissões
  const permissoes = await Promise.all([
    prisma.permissao.upsert({
      where: { id_permissao: 1 },
      update: {},
      create: {
        nome_permissao: 'Administrador',
        descricao: 'Acesso total ao sistema',
        nivel_acesso: 1,
        pode_gerenciar_usuarios: true,
        pode_gerenciar_empresas: true,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerenciar_fiscal: true,
        pode_gerar_relatorios: true,
      },
    }),
    prisma.permissao.upsert({
      where: { id_permissao: 2 },
      update: {},
      create: {
        nome_permissao: 'Gerente',
        descricao: 'Acesso gerencial',
        nivel_acesso: 2,
        pode_gerenciar_usuarios: false,
        pode_gerenciar_empresas: false,
        pode_gerenciar_patrimonio: true,
        pode_gerenciar_estoque: true,
        pode_gerenciar_fiscal: false,
        pode_gerar_relatorios: true,
      },
    }),
    prisma.permissao.upsert({
      where: { id_permissao: 3 },
      update: {},
      create: {
        nome_permissao: 'Usuário',
        descricao: 'Acesso básico',
        nivel_acesso: 3,
        pode_gerenciar_usuarios: false,
        pode_gerenciar_empresas: false,
        pode_gerenciar_patrimonio: false,
        pode_gerenciar_estoque: false,
        pode_gerenciar_fiscal: false,
        pode_gerar_relatorios: false,
      },
    }),
  ]);

  console.log('✅ Permissões criadas:', permissoes.length);

  // Criar departamentos
  const departamentos = await Promise.all([
    prisma.departamento.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_departamento: 'TI',
        descricao: 'Departamento de Tecnologia da Informação',
        status_ativo: true,
      },
    }),
    prisma.departamento.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_departamento: 'Estoque',
        descricao: 'Departamento de Controle de Estoque',
        status_ativo: true,
      },
    }),
  ]);

  console.log('✅ Departamentos criados:', departamentos.length);

  // Criar cargo admin
  const cargoAdmin = await prisma.cargo.create({
    data: {
      id_empresa: empresa.id_empresa,
      id_departamento: departamentos[0].id_departamento,
      nome_cargo: 'Administrador do Sistema',
      descricao: 'Cargo de administração geral',
      nivel_hierarquico: 1,
      status_ativo: true,
    },
  });

  console.log('✅ Cargo criado:', cargoAdmin.nome_cargo);

  // Criar usuário admin
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.usuario.upsert({
    where: { email: 'admin@workbox.com' },
    update: {
      // Garante que a senha do admin seja redefinida para 'admin123' ao rodar o seed
      senha_usuario: hashedPassword,
      status_ativo: true,
    },
    create: {
      id_empresa: empresa.id_empresa,
      id_cargo: cargoAdmin.id_cargo,
      id_permissao: 1,
      nome: 'Administrador',
      email: 'admin@workbox.com',
      senha_usuario: hashedPassword,
      telefone: '(11) 98765-4321',
      status_ativo: true,
    },
  });

  console.log('✅ Usuário admin criado:', admin.email);

  // Criar categorias
  const categorias = await Promise.all([
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Eletrônicos',
        descricao: 'Equipamentos eletrônicos',
        tipo_categoria: 'Patrimonio',
        status_ativo: true,
      },
    }),
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Escritório',
        descricao: 'Material de escritório',
        tipo_categoria: 'Estoque',
        status_ativo: true,
      },
    }),
    prisma.categoriasProdutos.create({
      data: {
        id_empresa: empresa.id_empresa,
        nome_categoria: 'Consumíveis',
        descricao: 'Itens de consumo',
        tipo_categoria: 'Consumo',
        status_ativo: true,
      },
    }),
  ]);

  console.log('✅ Categorias criadas:', categorias.length);

  console.log('🎉 Seed concluído com sucesso!');
  console.log('📧 Email: admin@workbox.com');
  console.log('🔑 Senha: admin123');
}

main()
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
