import { render, screen, fireEvent } from '@testing-library/react';
import LeadTable from '../components/LeadTable';

describe('LeadTable', () => {
  const leads = [
    {
      id: 11,
      name: 'Tony Stark',
      phone: '7777777777',
      source: 'Call',
      status: 'Interested',
      created_at: '2026-05-28T10:00:00.000Z',
    },
  ];

  it('renders lead row and properly displays content', () => {
    render(<LeadTable leads={leads} loading={false} error="" onStatusChange={jest.fn()} onDelete={jest.fn()} />);

    expect(screen.getByText('Tony Stark')).toBeInTheDocument();
    expect(screen.getByText('7777777777')).toBeInTheDocument();
    expect(screen.getByText('Call')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Delete/i })).toBeInTheDocument();
  });

  it('calls onStatusChange when status is updated', () => {
    const handleStatusChange = jest.fn();
    render(<LeadTable leads={leads} loading={false} error="" onStatusChange={handleStatusChange} onDelete={jest.fn()} />);

    fireEvent.change(screen.getByDisplayValue('Interested'), { target: { value: 'Converted' } });
    expect(handleStatusChange).toHaveBeenCalledWith(11, 'Converted');
  });

  it('calls onDelete when delete button is clicked', () => {
    const handleDelete = jest.fn();
    render(<LeadTable leads={leads} loading={false} error="" onStatusChange={jest.fn()} onDelete={handleDelete} />);

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
    expect(handleDelete).toHaveBeenCalledWith(11);
  });
});
