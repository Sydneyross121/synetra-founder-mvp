export type CompetencyCategory =
  | 'anatomy'
  | 'procedure'
  | 'instrumentation'
  | 'deviceKnowledge'
  | 'complications'

export type ContentStatus = 'draft' | 'under_review' | 'approved' | 'retired'

export interface TenantOwnedRecord {
  id: string
  organizationId: string
  createdAt: string
  updatedAt: string
}

export interface LearningModule extends TenantOwnedRecord {
  anatomicalRegionId: string
  title: string
  slug: string
  description: string
  status: ContentStatus
  estimatedMinutes: number
}

export interface CompetencyEvent extends TenantOwnedRecord {
  userId: string
  learningModuleId: string
  category: CompetencyCategory
  eventType:
    'review_completed' | 'quiz_correct' | 'quiz_incorrect' | 'manual_seed'
  evidenceId: string | null
  scoreDelta: number
  occurredAt: string
}

export interface Resource extends TenantOwnedRecord {
  learningModuleId: string | null
  learningSectionId: string | null
  uploadedBy: string
  title: string
  originalFilename: string
  storagePath: string
  mimeType: string
  sizeBytes: number
  contentStatus: ContentStatus
}
