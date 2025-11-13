import prisma from '../config/database';
import {
  generateInventoryReport,
  generateFiscalReport,
  generateUsersReport,
  generateMovementsReport,
} from '../utils/reportGenerator';

export async function getAllRelatorios(companyId: number) {
  const relatorios = await prisma.relatorio.findMany({
    where: { id_empresa: companyId },
    include: {
      usuario: true,
    },
    orderBy: { data_geracao: 'desc' },
  });

  return {
    success: true,
    data: relatorios,
  };
}

export async function generateReport(
  type: string,
  companyId: number,
  userId: number,
  filters?: any
) {
  let reportData: any = {};

  switch (type) {
    case 'inventory':
      reportData = await generateInventoryReport(companyId, filters);
      break;
    case 'fiscal':
      reportData = await generateFiscalReport(companyId, filters);
      break;
    case 'users':
      reportData = await generateUsersReport(companyId, filters);
      break;
    case 'movements':
      reportData = await generateMovementsReport(companyId, filters);
      break;
    default:
      throw new Error('Tipo de relatório inválido');
  }

  // Salvar referência do relatório
  const relatorio = await prisma.relatorio.create({
    data: {
      id_empresa: companyId,
      id_usuario_gerador: userId,
      tipo_relatorio: type,
      nome_relatorio: reportData.reportType,
      parametros: filters || {},
      status_geracao: 'concluido',
    },
  });

  // Log de auditoria
  await prisma.logAuditoria.create({
    data: {
      id_empresa: companyId,
      id_usuario: userId,
      modulo: 'relatorios',
      acao: 'gerar',
      descricao: `Relatório ${type} gerado`,
      dados_novos: { relatorio_id: relatorio.id_relatorio },
    },
  });

  return {
    success: true,
    data: {
      reportId: relatorio.id_relatorio,
      reportData: reportData,
      json: JSON.stringify(reportData, null, 2),
    },
  };
}

export async function downloadRelatorio(id: number, companyId: number) {
  const relatorio = await prisma.relatorio.findFirst({
    where: {
      id_relatorio: id,
      id_empresa: companyId,
    },
  });

  if (!relatorio) {
    throw new Error('Relatório não encontrado');
  }

  // Regenerar o relatório com os mesmos parâmetros
  const type = relatorio.tipo_relatorio;
  const filters = relatorio.parametros as any;

  let reportData: any = {};

  switch (type) {
    case 'inventory':
      reportData = await generateInventoryReport(companyId, filters);
      break;
    case 'fiscal':
      reportData = await generateFiscalReport(companyId, filters);
      break;
    case 'users':
      reportData = await generateUsersReport(companyId, filters);
      break;
    case 'movements':
      reportData = await generateMovementsReport(companyId, filters);
      break;
  }

  return {
    success: true,
    data: {
      reportId: relatorio.id_relatorio,
      json: JSON.stringify(reportData, null, 2),
      reportData: reportData,
    },
  };
}