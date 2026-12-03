import { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Trash2 } from 'lucide-react';
import type { Lead, LeadStatus } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { LEAD_STAGES } from '../hooks/useCrm';
import { buildLeadNoteSchema, type LeadNoteFormValues } from '../schemas/leadSchema';

interface LeadDetailModalProps {
  lead: Lead | null;
  onClose: () => void;
  onMoveStage: (lead: Lead, status: LeadStatus) => Promise<void>;
  onAddNote: (leadId: string, text: string) => Promise<void>;
  onRemoveNote: (leadId: string, noteId: string) => Promise<void>;
  onDelete: (lead: Lead) => Promise<void>;
}

export function LeadDetailModal({
  lead,
  onClose,
  onMoveStage,
  onAddNote,
  onRemoveNote,
  onDelete,
}: LeadDetailModalProps) {
  const { t, formatCurrency } = useI18n();
  const noteSchema = useMemo(() => buildLeadNoteSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<LeadNoteFormValues>({
    resolver: zodResolver(noteSchema),
    defaultValues: { text: '' },
  });

  if (!lead) return null;

  const submitNote = handleSubmit(async (values) => {
    await onAddNote(lead.id, values.text);
    reset({ text: '' });
  });

  return (
    <Modal
      open
      title={lead.title}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-danger" onClick={() => void onDelete(lead)}>
            <Trash2 size={14} /> {t('common.delete')}
          </button>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t('common.close')}
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <div style={{ fontWeight: 600 }}>{lead.company || '—'}</div>
          <div style={{ fontSize: 13, color: 'var(--ink-secondary)' }}>
            {lead.email || '—'} · {lead.phone || '—'}
          </div>
        </div>
        <div className="mono" style={{ fontSize: 20, fontWeight: 700, color: 'var(--brand-700)' }}>
          {formatCurrency(lead.value)}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
        <span className="form-label">{t('crm.moveStage')}</span>
        <div className="filter-pills">
          {LEAD_STAGES.map((stage) => (
            <button
              key={stage}
              type="button"
              className={`pill-btn ${lead.status === stage ? 'active' : ''}`}
              onClick={() => void onMoveStage(lead, stage)}
            >
              {t(`crm.stage.${stage}`)}
            </button>
          ))}
        </div>
        <span style={{ fontSize: 12, color: 'var(--ink-muted)' }}>{t('crm.wonAutoClientHint')}</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <span className="form-label">{t('common.notes')} ({lead.notes.length})</span>
        <form onSubmit={submitNote} style={{ display: 'flex', gap: 8 }}>
          <div style={{ flex: 1 }}>
            <input className="input" placeholder={t('crm.addNotePlaceholder')} {...register('text')} />
            {errors.text && <span className="field-error">{errors.text.message}</span>}
          </div>
          <button type="submit" className="btn btn-primary btn-sm" disabled={isSubmitting}>
            {t('common.add')}
          </button>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {lead.notes.map((note) => (
            <div
              key={note.id}
              style={{
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--bg-canvas)',
                border: '1px solid var(--border-color)',
                display: 'flex',
                justifyContent: 'space-between',
                gap: 8,
              }}
            >
              <span style={{ fontSize: 13 }}>{note.text}</span>
              <button
                type="button"
                className="btn btn-ghost btn-icon"
                onClick={() => void onRemoveNote(lead.id, note.id)}
                aria-label={t('common.delete')}
              >
                <Trash2 size={14} color="var(--danger-text)" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
}

