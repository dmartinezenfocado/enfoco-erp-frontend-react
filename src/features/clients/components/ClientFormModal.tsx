import { useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Client } from '../../../core/types/erp';
import { useI18n } from '../../../core/i18n/useI18n';
import { Modal } from '../../../shared/components/Modal';
import { buildClientSchema, type ClientFormValues } from '../schemas/clientSchema';

interface ClientFormModalProps {
  open: boolean;
  editing: Client | null;
  onClose: () => void;
  onSubmit: (values: ClientFormValues) => Promise<void>;
}

const EMPTY_VALUES: ClientFormValues = {
  clientType: 'company',
  companyName: '',
  rnc: '',
  contactPerson: '',
  name: '',
  documentId: '',
  email: '',
  phone: '',
  address: '',
};

export function ClientFormModal({ open, editing, onClose, onSubmit }: ClientFormModalProps) {
  const { t } = useI18n();
  const schema = useMemo(() => buildClientSchema(t), [t]);

  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } = useForm<ClientFormValues>({
    resolver: zodResolver(schema),
    defaultValues: EMPTY_VALUES,
  });

  useEffect(() => {
    if (!open) return;
    reset(
      editing
        ? {
            clientType: editing.clientType,
            companyName: editing.companyName ?? '',
            rnc: editing.rnc ?? '',
            contactPerson: editing.contactPerson ?? '',
            name: editing.name ?? '',
            documentId: editing.documentId ?? '',
            email: editing.email,
            phone: editing.phone,
            address: editing.address,
          }
        : EMPTY_VALUES,
    );
  }, [open, editing, reset]);

  const clientType = watch('clientType');

  return (
    <Modal
      open={open}
      title={editing ? t('clients.editClient') : t('clients.newClient')}
      onClose={onClose}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            {t('common.cancel')}
          </button>
          <button type="submit" form="client-form" className="btn btn-primary" disabled={isSubmitting}>
            {isSubmitting ? t('common.saving') : t('common.save')}
          </button>
        </>
      }
    >
      <form id="client-form" onSubmit={handleSubmit(onSubmit)} className="form-grid" noValidate>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="client-type">{t('common.status')}</label>
          <select id="client-type" className="select" {...register('clientType')}>
            <option value="company">{t('clients.type.company')}</option>
            <option value="individual">{t('clients.type.individual')}</option>
          </select>
        </div>

        {clientType === 'company' ? (
          <>
            <div className="form-field form-field-full">
              <label className="form-label" htmlFor="client-company">{t('clients.companyName')}</label>
              <input id="client-company" className="input" {...register('companyName')} />
              {errors.companyName && <span className="field-error">{errors.companyName.message}</span>}
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="client-rnc">{t('clients.rnc')}</label>
              <input id="client-rnc" className="input mono" {...register('rnc')} />
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="client-contact">{t('clients.contactPerson')}</label>
              <input id="client-contact" className="input" {...register('contactPerson')} />
            </div>
          </>
        ) : (
          <>
            <div className="form-field">
              <label className="form-label" htmlFor="client-name">{t('clients.fullName')}</label>
              <input id="client-name" className="input" {...register('name')} />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </div>
            <div className="form-field">
              <label className="form-label" htmlFor="client-doc">{t('clients.documentId')}</label>
              <input id="client-doc" className="input mono" {...register('documentId')} />
            </div>
          </>
        )}

        <div className="form-field">
          <label className="form-label" htmlFor="client-email">{t('common.email')}</label>
          <input id="client-email" type="email" className="input" {...register('email')} />
          {errors.email && <span className="field-error">{errors.email.message}</span>}
        </div>
        <div className="form-field">
          <label className="form-label" htmlFor="client-phone">{t('common.phone')}</label>
          <input id="client-phone" className="input" {...register('phone')} />
        </div>
        <div className="form-field form-field-full">
          <label className="form-label" htmlFor="client-address">{t('common.address')}</label>
          <input id="client-address" className="input" {...register('address')} />
        </div>
      </form>
    </Modal>
  );
}

