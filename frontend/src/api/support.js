/**
 * Support API — submit and manage support tickets.
 */
import { api } from './client';

/**
 * Submit a support ticket (authenticated user).
 */
export async function createTicket(subject, body) {
  const res = await api.post('/support/', { subject, body });
  return res.data;
}

/**
 * List tickets — admin sees all, regular user sees own.
 */
export async function listTickets(statusFilter = null) {
  const params = statusFilter ? { status_filter: statusFilter } : {};
  const res = await api.get('/support/', { params });
  return res.data;
}

/**
 * Admin: reply and update ticket status.
 */
export async function updateTicket(ticketId, adminReply, ticketStatus = 'resolved') {
  const res = await api.patch(`/support/${ticketId}`, {
    admin_reply: adminReply,
    status: ticketStatus,
  });
  return res.data;
}
