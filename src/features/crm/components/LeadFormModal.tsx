import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { LEAD_STAGES } from '../hooks/useCrm';
import { buildLeadSchema, type LeadFormValues } from '../schemas/leadSchema';

interface LeadFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: LeadFormValues) => Promise<void>;
}

const DEFAULT_VALUES: LeadFormValues = {
  title: '',
  company: '',
  value: 0,
  status: 'nuevo',
  tagsInput: '',
  email: '',
  phone: '',
};

export function LeadFormModal({ open, onClose, onSubmit }: LeadFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildLeadSchema(t), [t]);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<LeadFormValues>({
    resolver: zodResolver(schema),
    defaultValues: DEFAULT_VALUES,
  });

  useEffect(() => {
    if (open) reset(DEFAULT_VALUES);
  }, [open, reset]);

  return (
    <Modal
      open={open}
      title={t('crm.newLead')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" form="lead-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.create')}
          </button>
        </>
      }
    >
      <form id="lead-form" onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="lead-title">{t('crm.leadTitle')}</label>
          <input id="lead-title" className="input" {...register('title')} />
          {errors.title && <span className="field-error">{errors.title.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-company">{t('crm.company')}</label>
          <input id="lead-company" className="input" {...register('company')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-value">{t('crm.estimatedValue')}</label>
          <input id="lead-value" type="number" step="0.01" className="input mono" {...register('value')} />
          {errors.value && <span className="field-error">{errors.value.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-status">{t('common.status')}</label>
          <select id="lead-status" className="select" {...register('status')}>
            {LEAD_STAGES.map((stage) => (
              <option key={stage} value={stage}>{t(`crm.stage.${stage}`)}</option>
            ))}
          </select>
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-tags">{t('crm.tags')}</label>
          <input id="lead-tags" className="input" placeholder="ERP, B2B" {...register('tagsInput')} />
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-email">{t('common.email')}</label>
          <input id="lead-email" type="email" className="input" {...register('email')} />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="lead-phone">{t('common.phone')}</label>
          <input id="lead-phone" className="input" {...register('phone')} />
        </div>
      </form>
    </Modal>
  );
}

