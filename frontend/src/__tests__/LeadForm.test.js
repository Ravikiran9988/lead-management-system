import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import LeadForm from '../components/LeadForm';

describe('LeadForm', () => {
  it('renders inputs and button', () => {
    render(<LeadForm onSubmit={jest.fn()} />);

    expect(screen.getByLabelText(/Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Phone/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Source/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Add Lead/i })).toBeInTheDocument();
  });

  it('shows validation error when required fields are empty', async () => {
    const user = userEvent.setup();
    render(<LeadForm onSubmit={jest.fn()} />);

    await act(async () => {
      await user.click(screen.getByRole('button', { name: /Add Lead/i }));
    });

    expect(await screen.findByText(/Name and phone are required/i)).toBeInTheDocument();
  });

  it('calls onSubmit with correct values', async () => {
    const user = userEvent.setup();
    const handleSubmit = jest.fn().mockResolvedValueOnce(undefined);
    render(<LeadForm onSubmit={handleSubmit} />);

    await act(async () => {
      await user.type(screen.getByLabelText(/Name/i), 'Alice Example');
      await user.type(screen.getByLabelText(/Phone/i), '+11234567890');
      await user.selectOptions(screen.getByLabelText(/Source/i), 'WhatsApp');
      await user.click(screen.getByRole('button', { name: /Add Lead/i }));
    });

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        name: 'Alice Example',
        phone: '+11234567890',
        source: 'WhatsApp',
      });
    });
  });
});
