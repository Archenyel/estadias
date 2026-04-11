import {
  getDiagnosticSnapshotByUserId,
  upsertGeneralDiagnostic,
  upsertMaturityDiagnostic
} from '../services/diagnostic.service.js';
import { createHttpError } from '../utils/httpError.js';

const allowedRoles = new Set(['emprendedor', 'empresa']);

const classificationLabels = {
  descubrimiento: 'Descubrimiento',
  validacion: 'Validacion',
  crecimiento: 'Crecimiento',
  consolidacion: 'Consolidacion'
};

const scoreByAnswer = {
  operationStatus: { idea: 0, piloto: 10, opera: 20 },
  clientValidation: { no: 0, parcial: 10, si: 20 },
  formalizationStatus: { no: 0, 'en-proceso': 10, si: 15 },
  financialStructure: { no: 0, basica: 10, solida: 15 }
};

const needLabelByValue = {
  ventas: 'Ventas y comercializacion',
  legal: 'Legal y formalizacion',
  innovacion: 'Innovacion y desarrollo de producto',
  exportacion: 'Exportacion e internacionalizacion',
  procesos: 'Procesos y operaciones',
  finanzas: 'Finanzas y flujo de caja',
  marketing: 'Marketing digital y marca'
};

const recommendationsByClassification = {
  descubrimiento: {
    immediate: [
      'Definir propuesta de valor y problema principal a resolver.',
      'Validar con entrevistas a clientes potenciales en las proximas 2 semanas.',
      'Establecer una meta clara de validacion comercial.'
    ],
    services: ['Mentoria inicial', 'Capacitacion en modelo de negocio', 'Asesoria legal basica'],
    contents: ['Guia de validacion temprana', 'Plantilla de propuesta de valor', 'Checklist de formalizacion inicial']
  },
  validacion: {
    immediate: [
      'Estandarizar proceso de captacion y seguimiento comercial.',
      'Medir conversion y tasa de recompra de clientes iniciales.',
      'Definir estructura operativa minima para crecer.'
    ],
    services: ['Consultoria comercial', 'Acompanamiento de procesos', 'Capacitacion en marketing'],
    contents: ['Playbook de ventas B2B/B2C', 'Tablero de metricas clave', 'Plantilla de proceso comercial']
  },
  crecimiento: {
    immediate: [
      'Fortalecer control financiero y flujo de caja mensual.',
      'Formalizar politicas y roles operativos del equipo.',
      'Priorizar un canal de crecimiento sostenible.'
    ],
    services: ['Consultoria financiera', 'Diseno de procesos', 'Asesoria en escalamiento'],
    contents: ['Guia de flujo de caja', 'Kit de estandarizacion operativa', 'Marco de priorizacion de crecimiento']
  },
  consolidacion: {
    immediate: [
      'Optimizar eficiencia operacional con indicadores de productividad.',
      'Explorar expansion a nuevos mercados o segmentos.',
      'Implementar hoja de ruta de innovacion y diferenciacion.'
    ],
    services: ['Consultoria de expansion', 'Programa de innovacion', 'Asesoria en internacionalizacion'],
    contents: ['Guia de expansion internacional', 'Framework de innovacion', 'Manual de gobierno corporativo PyME']
  }
};

const toPercentage = (rawScore, maxScore) => Math.round((rawScore / maxScore) * 100);

const getMaturityLevel = (score) => {
  if (score <= 30) return 'Inicial';
  if (score <= 60) return 'En desarrollo';
  if (score <= 80) return 'En crecimiento';
  return 'Avanzada';
};

const classifyBusinessStage = ({ operationStatus, clientValidation, formalizationStatus, financialStructure }) => {
  if (operationStatus === 'idea') return 'descubrimiento';
  if (operationStatus === 'piloto' || clientValidation === 'no') return 'validacion';
  if (formalizationStatus !== 'si' || financialStructure === 'no') return 'crecimiento';
  return 'consolidacion';
};

export const saveGeneralDiagnosticController = async (req, res, next) => {
  try {
    const {
      businessName,
      sector,
      country,
      city,
      teamSize,
      isSelling,
      clientType,
      marketScope,
      websiteOrSocial,
      baseStage
    } = req.body;

    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede registrar este diagnostico');
    }

    if (!businessName || !sector || !country || !teamSize || isSelling === undefined || !clientType || !marketScope || !baseStage) {
      throw createHttpError(400, 'Faltan datos obligatorios del diagnostico inicial');
    }

    await upsertGeneralDiagnostic({
      userId: req.auth.userId,
      businessName,
      sector,
      country,
      city,
      teamSize: Number(teamSize),
      isSelling: Boolean(isSelling),
      clientType,
      marketScope,
      websiteOrSocial,
      baseStage
    });

    res.json({
      success: true,
      message: 'Diagnostico inicial guardado correctamente'
    });
  } catch (error) {
    next(error);
  }
};

export const saveMaturityDiagnosticController = async (req, res, next) => {
  try {
    const {
      operationStatus,
      clientValidation,
      formalizationStatus,
      financialStructure,
      needs,
      primaryObjective
    } = req.body;

    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede registrar este diagnostico');
    }

    if (
      !operationStatus ||
      !clientValidation ||
      !formalizationStatus ||
      !financialStructure ||
      !Array.isArray(needs) ||
      !primaryObjective
    ) {
      throw createHttpError(400, 'Faltan datos obligatorios del diagnostico de madurez');
    }

    const classification = classifyBusinessStage({
      operationStatus,
      clientValidation,
      formalizationStatus,
      financialStructure
    });

    await upsertMaturityDiagnostic({
      userId: req.auth.userId,
      operationStatus,
      clientValidation,
      formalizationStatus,
      financialStructure,
      needs,
      primaryObjective,
      classification
    });

    res.json({
      success: true,
      message: 'Diagnostico de madurez guardado correctamente',
      classification
    });
  } catch (error) {
    next(error);
  }
};

export const getDiagnosticResultController = async (req, res, next) => {
  try {
    if (!allowedRoles.has(req.auth?.role)) {
      throw createHttpError(403, 'Tu perfil no puede consultar este diagnostico');
    }

    const snapshot = await getDiagnosticSnapshotByUserId(req.auth.userId);

    if (!snapshot) {
      throw createHttpError(404, 'Aun no completas el diagnostico inicial');
    }

    const needs = Array.isArray(snapshot.needs_json)
      ? snapshot.needs_json
      : JSON.parse(snapshot.needs_json || '[]');

    const rawScore =
      (scoreByAnswer.operationStatus[snapshot.operation_status] || 0) +
      (scoreByAnswer.clientValidation[snapshot.client_validation] || 0) +
      (scoreByAnswer.formalizationStatus[snapshot.formalization_status] || 0) +
      (scoreByAnswer.financialStructure[snapshot.financial_structure] || 0) +
      Math.min(needs.length * 4, 20);

    const score = toPercentage(rawScore, 90);
    const classification = snapshot.classification || 'descubrimiento';
    const recommendationConfig =
      recommendationsByClassification[classification] || recommendationsByClassification.descubrimiento;

    res.json({
      success: true,
      data: {
        businessName: snapshot.business_name,
        stageDetected: classificationLabels[classification] || 'Descubrimiento',
        maturityLevel: getMaturityLevel(score),
        score,
        attentionAreas: needs.map((item) => needLabelByValue[item]).filter(Boolean),
        immediateRecommendations: recommendationConfig.immediate,
        suggestedServices: recommendationConfig.services,
        suggestedContents: recommendationConfig.contents,
        assignedStage: snapshot.base_stage,
        primaryObjective: snapshot.primary_objective
      }
    });
  } catch (error) {
    next(error);
  }
};
