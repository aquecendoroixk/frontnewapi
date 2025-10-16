import { useCallback, useMemo, useState } from 'react';
import { del, get, post } from '../api/client';
import * as ep from '../api/endpoints';

const normalizeInstance = (item) => {
  if (!item) return null;

  const instanceId =
    item.instanceId ?? item.id ?? item.instance_id ?? item.instance ?? '';
  const instanceName =
    item.instanceName ?? item.name ?? item.instance_name ?? 'Sem nome';
  const connectedValue =
    item.connected ??
    item.isConnected ??
    (typeof item.status === 'string'
      ? item.status.toLowerCase() === 'connected'
      : undefined);
  const connected = Boolean(connectedValue);

  const status =
    item.status ??
    (connected
      ? 'CONNECTED'
      : connectedValue === false
        ? 'DISCONNECTED'
        : 'UNKNOWN');

  const phoneConnected =
    item.phoneConnected ??
    item.connectedPhone ??
    item.phone ??
    item.connected_phone ??
    '';

  const messagesSent =
    Number(item.messagesSent ?? item.metrics?.messagesSent ?? 0) || 0;
  const messagesReceived =
    Number(item.messagesReceived ?? item.metrics?.messagesReceived ?? 0) || 0;
  const contacts = Number(item.contacts ?? item.metrics?.contacts ?? 0) || 0;

  return {
    ...item,
    instanceId,
    instanceName,
    connected,
    status,
    phoneConnected,
    token: item.token ?? item.instanceToken ?? item.integrationToken ?? '',
    messagesSent,
    messagesReceived,
    contacts,
    created: item.created ?? item.createdAt ?? item.creationDate ?? item.created_at,
    callMessage: item.callMessage ?? item.rejectCallMsg ?? '',
    automaticReading: Boolean(
      item.automaticReading ?? item.autoRead ?? item.auto_read ?? false,
    ),
    rejectCalls: Boolean(item.rejectCalls ?? item.reject_call ?? false),
    webhookConnectedUrl: item.webhookConnectedUrl ?? '',
    webhookDisconnectedUrl: item.webhookDisconnectedUrl ?? '',
    webhookDeliveryUrl: item.webhookDeliveryUrl ?? '',
    webhookReceivedUrl: item.webhookReceivedUrl ?? '',
    webhookStatusUrl: item.webhookStatusUrl ?? '',
    webhookPresenceUrl: item.webhookPresenceUrl ?? '',
  };
};

const extractList = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (Array.isArray(payload.items)) return payload.items;
  if (Array.isArray(payload.instances)) return payload.instances;
  if (Array.isArray(payload.data)) return payload.data;
  return [];
};

export function useInstances(token) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const refresh = useCallback(async () => {
    if (!token) {
      setItems([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await get(ep.listInstances(), token);
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data?.message || 'Nao foi possivel carregar as instancias.');
      }

      const list = extractList(data?.data ?? data).map(normalizeInstance).filter(Boolean);
      setItems(list);
    } catch (err) {
      setError(
        err instanceof Error ? err : new Error('Erro desconhecido ao carregar instancias.'),
      );
    } finally {
      setLoading(false);
    }
  }, [token]);

  const create = useCallback(
    async (payload) => {
      const response = await post(ep.createInstance(), token, payload);
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data?.message || 'Nao foi possivel criar a instancia.');
      }
      return data;
    },
    [token],
  );

  const remove = useCallback(
    async (id) => {
      const response = await del(ep.deleteInstance(id), token);
      const data = await response.json();
      if (!response.ok || data.error) {
        throw new Error(data?.message || 'Nao foi possivel excluir a instancia.');
      }
      return data;
    },
    [token],
  );

  const fetchInstance = useCallback(
    async (id) => {
      const response = await get(ep.fetchInstance(id), token);
      const data = await response.json();

      if (!response.ok || data.error) {
        throw new Error(data?.message || 'Nao foi possivel carregar os dados da instancia.');
      }

      return normalizeInstance(data?.data ?? data);
    },
    [token],
  );

  const metrics = useMemo(() => {
    return items.reduce(
      (acc, item) => {
        acc.total += 1;
        acc.sent += Number(item.messagesSent ?? 0) || 0;
        acc.received += Number(item.messagesReceived ?? 0) || 0;
        acc.contacts += Number(item.contacts ?? 0) || 0;
        return acc;
      },
      { total: 0, sent: 0, received: 0, contacts: 0 },
    );
  }, [items]);

  return { items, loading, error, refresh, create, remove, fetchInstance, metrics };
}
