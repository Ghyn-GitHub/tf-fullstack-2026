import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import LoginForm from './LoginForm';

const fillAndSubmit = async (user, email, password) => {
  if (email) await user.type(screen.getByLabelText('Email'), email);
  if (password) await user.type(screen.getByLabelText('Contraseña'), password);
  await user.click(screen.getByRole('button', { name: 'Entrar' }));
};

describe('LoginForm', () => {
  test('muestra un error y no envía si el email no es válido', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit(user, 'no-es-un-email', 'secreta');

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce un email válido',
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('muestra un error y no envía si falta la contraseña', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit(user, 'admin@argos.com', '');

    expect(screen.getByRole('alert')).toHaveTextContent(
      'Introduce la contraseña',
    );
    expect(onSubmit).not.toHaveBeenCalled();
  });

  test('envía el email sin espacios y la contraseña', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn().mockResolvedValue();
    render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit(user, '  admin@argos.com  ', 'secreta');

    expect(onSubmit).toHaveBeenCalledWith('admin@argos.com', 'secreta');
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });

  test('muestra el error de la API si el login falla', async () => {
    const user = userEvent.setup();
    const onSubmit = vi
      .fn()
      .mockRejectedValue(new Error('Credenciales incorrectas'));
    render(<LoginForm onSubmit={onSubmit} />);

    await fillAndSubmit(user, 'admin@argos.com', 'mala');

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'Credenciales incorrectas',
    );
    expect(screen.getByRole('button', { name: 'Entrar' })).toBeEnabled();
  });
});
