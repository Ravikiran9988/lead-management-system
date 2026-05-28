import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HomePage from '../pages/HomePage';
import api from '../services/api';

jest.mock('../services/api', () => ({
  __esModule: true,
  default: {
    get: jest.fn(),
    post: jest.fn(),
    put: jest.fn(),
    delete: jest.fn(),
  },
}));

const sampleLead = {
  id: 21,
  name: 'Jane Doe',
  phone: '9999999999',
  source: 'WhatsApp',
  status: 'Interested',
  created_at: '2026-05-28T08:00:00.000Z',
};

describe('HomePage', () => {
  beforeEach(() => {
    api.get.mockReset();
    api.post.mockReset();
    api.put.mockReset();
    api.delete.mockReset();
  });

  it('renders loading and then lead list', async () => {
    api.get.mockResolvedValueOnce({ data: [sampleLead] });

    render(<HomePage />);

    expect(screen.getByText(/Loading leads/i)).toBeInTheDocument();
    await waitFor(() => expect(api.get).toHaveBeenCalledTimes(1));
    expect(screen.getByText('Jane Doe')).toBeInTheDocument();
    expect(screen.getByText('9999999999')).toBeInTheDocument();
  });

  it('shows an error state when API fails', async () => {
    api.get.mockRejectedValueOnce(new Error('Network Error'));

    render(<HomePage />);

    await waitFor(() => expect(screen.getByText(/Unable to load leads/i)).toBeInTheDocument());
  });

  it('submits the add lead form and displays the new row', async () => {
    api.get.mockResolvedValueOnce({ data: [] });
    api.post.mockResolvedValueOnce({ data: sampleLead });

    const user = userEvent.setup();
    render(<HomePage />);
    await waitFor(() => expect(api.get).toHaveBeenCalled());

    await user.type(screen.getByLabelText(/Name/i), 'Jane Doe');
    await user.type(screen.getByLabelText(/Phone/i), '9999999999');
    await user.selectOptions(screen.getByLabelText(/Source/i), 'WhatsApp');
    await user.click(screen.getByRole('button', { name: /Add Lead/i }));

    await waitFor(() => expect(api.post).toHaveBeenCalled());
    expect(await screen.findByText('Jane Doe')).toBeInTheDocument();
  });

  it('updates a lead status when select changes', async () => {
    api.get.mockResolvedValueOnce({ data: [sampleLead] });
    api.put.mockResolvedValueOnce({ data: { ...sampleLead, status: 'Converted' } });

    render(<HomePage />);
    await waitFor(() => expect(screen.getByText('Jane Doe')).toBeInTheDocument());

    fireEvent.change(screen.getByDisplayValue('Interested'), { target: { value: 'Converted' } });
    await waitFor(() => expect(api.put).toHaveBeenCalledWith('/leads/21', { status: 'Converted' }));
    expect(await screen.findByDisplayValue('Converted')).toBeInTheDocument();
  });

  it('deletes a lead and removes it from the list', async () => {
    api.get.mockResolvedValueOnce({ data: [sampleLead] });
    api.delete.mockResolvedValueOnce({ data: { message: 'Lead deleted successfully' } });

    render(<HomePage />);
    await waitFor(() => expect(screen.getByText('Jane Doe')).toBeInTheDocument());

    fireEvent.click(screen.getByRole('button', { name: /Delete/i }));
    await waitFor(() => expect(api.delete).toHaveBeenCalledWith('/leads/21'));
    expect(screen.queryByText('Jane Doe')).not.toBeInTheDocument();
  });
});
