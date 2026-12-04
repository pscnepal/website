import { PAPER_2_QUESTIONS } from './written/paper2Questions';
import { PAPER_2_EXTRA_1_QUESTIONS } from './written/paper2Extra1';
import { PAPER_2_EXTRA_2_QUESTIONS } from './written/paper2Extra2';
import { PAPER_2_BATCH_A_QUESTIONS } from './written/paper2BatchA';
import { PAPER_2_BATCH_B_QUESTIONS } from './written/paper2BatchB';
import { PAPER_2_BATCH_C_QUESTIONS } from './written/paper2BatchC';
import { PAPER_2_BATCH_D_QUESTIONS } from './written/paper2BatchD';
import { PAPER_2_BATCH_E_QUESTIONS } from './written/paper2BatchE';
import { PAPER_2_BATCH_F_QUESTIONS } from './written/paper2BatchF';
import { PAPER_2_BATCH_G_QUESTIONS } from './written/paper2BatchG';
import { PAPER_2_BATCH_H_QUESTIONS } from './written/paper2BatchH';
import { PAPER_2_BATCH_I_QUESTIONS } from './written/paper2BatchI';
import { PAPER_2_BATCH_J_QUESTIONS } from './written/paper2BatchJ';
import { PAPER_2_BATCH_K_QUESTIONS } from './written/paper2BatchK';
import { PAPER_2_BATCH_L_QUESTIONS } from './written/paper2BatchL';
import { PAPER_2_BATCH_M_QUESTIONS } from './written/paper2BatchM';
import { PAPER_2_BATCH_N_QUESTIONS } from './written/paper2BatchN';
import { PAPER_2_BATCH_O_QUESTIONS } from './written/paper2BatchO';
import { PAPER_2_BATCH_P_QUESTIONS } from './written/paper2BatchP';
import { PAPER_3_QUESTIONS } from './written/paper3Questions';
import { PAPER_3_EXTRA_1_QUESTIONS } from './written/paper3Extra1';
import { PAPER_3_EXTRA_2_QUESTIONS } from './written/paper3Extra2';
import { PAPER_3_BATCH_A_QUESTIONS } from './written/paper3BatchA';
import { PAPER_3_BATCH_B_QUESTIONS } from './written/paper3BatchB';
import { PAPER_3_BATCH_C_QUESTIONS } from './written/paper3BatchC';
import { PAPER_3_BATCH_D_QUESTIONS } from './written/paper3BatchD';
import { PAPER_3_BATCH_E_QUESTIONS } from './written/paper3BatchE';
import { PAPER_3_BATCH_F_QUESTIONS } from './written/paper3BatchF';
import { PAPER_3_BATCH_G_QUESTIONS } from './written/paper3BatchG';
import { PAPER_3_BATCH_H_QUESTIONS } from './written/paper3BatchH';
import { PAPER_3_BATCH_I_QUESTIONS } from './written/paper3BatchI';
import { PAPER_3_BATCH_J_QUESTIONS } from './written/paper3BatchJ';
import { PAPER_3_BATCH_K_QUESTIONS } from './written/paper3BatchK';
import { PAPER_3_BATCH_L_QUESTIONS } from './written/paper3BatchL';
import { PAPER_3_BATCH_M_QUESTIONS } from './written/paper3BatchM';
import { PAPER_3_BATCH_N_QUESTIONS } from './written/paper3BatchN';
import { PAPER_3_BATCH_O_QUESTIONS } from './written/paper3BatchO';
import { PAPER_4_QUESTIONS } from './written/paper4Questions';
import { PAPER_4_EXTRA_1_QUESTIONS } from './written/paper4Extra1';
import { PAPER_4_EXTRA_2_QUESTIONS } from './written/paper4Extra2';
import { PAPER_4_BATCH_A_QUESTIONS } from './written/paper4BatchA';
import { PAPER_4_BATCH_B_QUESTIONS } from './written/paper4BatchB';
import { PAPER_4_BATCH_C_QUESTIONS } from './written/paper4BatchC';
import { PAPER_4_BATCH_D_QUESTIONS } from './written/paper4BatchD';
import { PAPER_4_BATCH_E_QUESTIONS } from './written/paper4BatchE';
import { PAPER_4_BATCH_F_QUESTIONS } from './written/paper4BatchF';
import { PAPER_4_BATCH_G_QUESTIONS } from './written/paper4BatchG';
import { PAPER_4_BATCH_H_QUESTIONS } from './written/paper4BatchH';
import { PAPER_4_BATCH_I_QUESTIONS } from './written/paper4BatchI';
import { PAPER_4_BATCH_J_QUESTIONS } from './written/paper4BatchJ';
import { PAPER_4_BATCH_K_QUESTIONS } from './written/paper4BatchK';
import { PAPER_4_BATCH_L_QUESTIONS } from './written/paper4BatchL';
import { PAPER_4_BATCH_M_QUESTIONS } from './written/paper4BatchM';
import { PAPER_4_BATCH_N_QUESTIONS } from './written/paper4BatchN';
import { PAPER_4_BATCH_O_QUESTIONS } from './written/paper4BatchO';
import { NTC_TECH_QUESTIONS } from './written/ntcTechQuestions';
import { NTC_EXTRA_1_QUESTIONS } from './written/ntcExtra1';
import { NTC_EXTRA_2_QUESTIONS } from './written/ntcExtra2';
import { NTC_BATCH_A_QUESTIONS } from './written/ntcBatchA';
import { NTC_BATCH_B_QUESTIONS } from './written/ntcBatchB';
import { NTC_BATCH_C_QUESTIONS } from './written/ntcBatchC';
import { NTC_BATCH_D_QUESTIONS } from './written/ntcBatchD';
import { NTC_BATCH_E_QUESTIONS } from './written/ntcBatchE';
import { NTC_BATCH_F_QUESTIONS } from './written/ntcBatchF';
import { NTC_BATCH_G_QUESTIONS } from './written/ntcBatchG';
import { NTC_BATCH_H_QUESTIONS } from './written/ntcBatchH';
import { NTC_BATCH_I_QUESTIONS } from './written/ntcBatchI';
import { WRITTEN_PAPERS, type WrittenQuestion } from './written/types';

export type {
  WrittenPaperCode,
  WrittenQuestionMarks,
  WrittenQuestionType,
  BilingualSection,
  LocalizedAnswerContent,
  BilingualRubricPoint,
  WrittenQuestion,
} from './written/types';

export { WRITTEN_PAPERS };

export const WRITTEN_QUESTIONS: WrittenQuestion[] = [
  ...PAPER_2_QUESTIONS,
  ...PAPER_2_EXTRA_1_QUESTIONS,
  ...PAPER_2_EXTRA_2_QUESTIONS,
  ...PAPER_2_BATCH_A_QUESTIONS,
  ...PAPER_2_BATCH_B_QUESTIONS,
  ...PAPER_2_BATCH_C_QUESTIONS,
  ...PAPER_2_BATCH_D_QUESTIONS,
  ...PAPER_2_BATCH_E_QUESTIONS,
  ...PAPER_2_BATCH_F_QUESTIONS,
  ...PAPER_2_BATCH_G_QUESTIONS,
  ...PAPER_2_BATCH_H_QUESTIONS,
  ...PAPER_2_BATCH_I_QUESTIONS,
  ...PAPER_2_BATCH_J_QUESTIONS,
  ...PAPER_2_BATCH_K_QUESTIONS,
  ...PAPER_2_BATCH_L_QUESTIONS,
  ...PAPER_2_BATCH_M_QUESTIONS,
  ...PAPER_2_BATCH_N_QUESTIONS,
  ...PAPER_2_BATCH_O_QUESTIONS,
  ...PAPER_2_BATCH_P_QUESTIONS,
  ...PAPER_3_QUESTIONS,
  ...PAPER_3_EXTRA_1_QUESTIONS,
  ...PAPER_3_EXTRA_2_QUESTIONS,
  ...PAPER_3_BATCH_A_QUESTIONS,
  ...PAPER_3_BATCH_B_QUESTIONS,
  ...PAPER_3_BATCH_C_QUESTIONS,
  ...PAPER_3_BATCH_D_QUESTIONS,
  ...PAPER_3_BATCH_E_QUESTIONS,
  ...PAPER_3_BATCH_F_QUESTIONS,
  ...PAPER_3_BATCH_G_QUESTIONS,
  ...PAPER_3_BATCH_H_QUESTIONS,
  ...PAPER_3_BATCH_I_QUESTIONS,
  ...PAPER_3_BATCH_J_QUESTIONS,
  ...PAPER_3_BATCH_K_QUESTIONS,
  ...PAPER_3_BATCH_L_QUESTIONS,
  ...PAPER_3_BATCH_M_QUESTIONS,
  ...PAPER_3_BATCH_N_QUESTIONS,
  ...PAPER_3_BATCH_O_QUESTIONS,
  ...PAPER_4_QUESTIONS,
  ...PAPER_4_EXTRA_1_QUESTIONS,
  ...PAPER_4_EXTRA_2_QUESTIONS,
  ...PAPER_4_BATCH_A_QUESTIONS,
  ...PAPER_4_BATCH_B_QUESTIONS,
  ...PAPER_4_BATCH_C_QUESTIONS,
  ...PAPER_4_BATCH_D_QUESTIONS,
  ...PAPER_4_BATCH_E_QUESTIONS,
  ...PAPER_4_BATCH_F_QUESTIONS,
  ...PAPER_4_BATCH_G_QUESTIONS,
  ...PAPER_4_BATCH_H_QUESTIONS,
  ...PAPER_4_BATCH_I_QUESTIONS,
  ...PAPER_4_BATCH_J_QUESTIONS,
  ...PAPER_4_BATCH_K_QUESTIONS,
  ...PAPER_4_BATCH_L_QUESTIONS,
  ...PAPER_4_BATCH_M_QUESTIONS,
  ...PAPER_4_BATCH_N_QUESTIONS,
  ...PAPER_4_BATCH_O_QUESTIONS,
  ...NTC_TECH_QUESTIONS,
  ...NTC_EXTRA_1_QUESTIONS,
  ...NTC_EXTRA_2_QUESTIONS,
  ...NTC_BATCH_A_QUESTIONS,
  ...NTC_BATCH_B_QUESTIONS,
  ...NTC_BATCH_C_QUESTIONS,
  ...NTC_BATCH_D_QUESTIONS,
  ...NTC_BATCH_E_QUESTIONS,
  ...NTC_BATCH_F_QUESTIONS,
  ...NTC_BATCH_G_QUESTIONS,
  ...NTC_BATCH_H_QUESTIONS,
  ...NTC_BATCH_I_QUESTIONS,
];

export function getWrittenQuestionById(
  questionId: string
): WrittenQuestion | undefined {
  return WRITTEN_QUESTIONS.find((q) => q.id === questionId);
}
