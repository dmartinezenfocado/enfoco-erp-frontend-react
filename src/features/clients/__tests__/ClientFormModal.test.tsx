import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { I18nProvider } from '../../../core/i18n/I18nProvider';
import { ClientFormModal } from '../components/ClientFormModal';

describe('ClientFormModal (React Hook Form + Zod)', () => {
  it('validates corporate companyName and submits valid B2B payload', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <I18nProvider>
        <ClientFormModal open editing={null} onClose={vi.fn()} onSubmit={onSubmit} />
      </I18nProvider>,
    );

    // Submitting empty form should trigger Zod validation and block submission
    await user.click(screen.getByRole('button', { name: /guardar|save/i }));
    expect(onSubmit).not.toHaveBeenCalled();

    // Filling companyName + valid email allows submission
    await user.type(screen.getByLabelText(/razón social|company name/i), 'Caribe Logistics SRL');
    await user.type(screen.getByLabelText(/correo|email/i), 'billing@caribe.do');
    await user.click(screen.getByRole('button', { name: /guardar|save/i }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      clientType: 'company',
      companyName: 'Caribe Logistics SRL',
      email: 'billing@caribe.do',
    });
  });
});

