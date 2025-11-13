import prisma from '../config/database';
import { parseNFeXML } from '../utils/xmlParser';

export async function getAllNotasFiscais(companyId: number) {
  const notas = await prisma.notaFiscal.findMany({
    where: { id_empresa: companyId },
    orderBy: { data_criacao: 'desc' },
  });

  return {
    success: true,
    data: notas.map((n) => ({
      ...n,
      valor_total: n.valor_total ? parseFloat(n.valor_total.toString()) : null,
    })),
  };
}

export async function getNotaFiscalById(id: number, companyId: number) {
  const nota = await prisma.notaFiscal.findFirst({
    where: {
      id_nf: id,
      id_empresa: companyId,
    },
  });

  if (!nota) {
    throw new Error('Nota fiscal não encontrada');
  }

  return {
    success: true,
    data: {
      ...nota,
      valor_total: nota.valor_total ? parseFloat(nota.valor_total.toString()) : null,
    },
  };
}

export async function uploadNotaFiscal(xmlContent: string, userId: number, companyId: number) {
  const parsedData = await parseNFeXML(xmlContent);

  const notaFiscal = await prisma.notaFiscal.create({
    data: {
      ...parsedData,
      id_empresa: companyId,
    },
  });

  // Log de auditoria
  await prisma.logAuditoria.create({
    data: {
      id_empresa: companyId,
      id_usuario: userId,
      modulo: 'notas_fiscais',
      acao: 'upload_xml',
      descricao: `Upload de NF-e ${parsedData.numero_nf}`,
      dados_novos: { nf_id: notaFiscal.id_nf },
    },
  });

  return {
    success: true,
    data: notaFiscal,
  };
}

export async function updateNotaFiscal(id: number, data: any, companyId: number) {
  const existing = await prisma.notaFiscal.findFirst({
    where: {
      id_nf: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Nota fiscal não encontrada');
  }

  const nota = await prisma.notaFiscal.update({
    where: { id_nf: id },
    data: {
      ...data,
      data_atualizacao: new Date(),
    },
  });

  return {
    success: true,
    data: nota,
  };
}

export async function deleteNotaFiscal(id: number, companyId: number) {
  const existing = await prisma.notaFiscal.findFirst({
    where: {
      id_nf: id,
      id_empresa: companyId,
    },
  });

  if (!existing) {
    throw new Error('Nota fiscal não encontrada');
  }

  await prisma.notaFiscal.delete({
    where: { id_nf: id },
  });

  return {
    success: true,
    message: 'Nota fiscal deletada com sucesso',
  };
}

export async function getNotaFiscalXML(id: number, companyId: number) {
  const nota = await prisma.notaFiscal.findFirst({
    where: {
      id_nf: id,
      id_empresa: companyId,
    },
  });

  if (!nota || !nota.xml) {
    throw new Error('Nota fiscal ou XML não encontrado');
  }

  return {
    success: true,
    data: {
      xml: nota.xml,
      numero_nf: nota.numero_nf,
    },
  };
}