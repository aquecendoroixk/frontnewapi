import { useCallback, useEffect, useMemo, useState } from 'react';
import { Header } from '../components/Header';
import { InstanceTable } from '../components/InstanceTable';
import { Metrics } from '../components/Metrics';
import { GlobalTokenModal } from '../components/GlobalTokenModal';
import { PresetPerfilModal } from '../components/PresetPerfilModal';
import { ConfigModal } from '../components/ConfigModal';
import { CreateInstanceModal } from '../components/CreateInstanceModal';
import { WebhookPresetModal } from '../components/WebhookPresetModal';
import { useInstances } from '../hooks/useInstances';
import { get, put } from '../api/client';
import * as ep from '../api/endpoints';
import { QrCodeModal } from '../components/QrCodeModal';

const TOKEN_KEY = 'wapi_token';
const GENERIC_ERROR_MESSAGE = 'Algo deu errado. Tente novamente.';
const PRESET_KEYS = {
  url: 'preset_url',
  name: 'preset_name',
  description: 'preset_description',
};
const DEFAULT_CALL_MESSAGE = 'No momento nao consigo atender. Envie uma mensagem!';

const WEBHOOK_PRESET_KEYS = {
  connected: 'preset_webhook_connected',
  disconnected: 'preset_webhook_disconnected',
  delivery: 'preset_webhook_delivery',
  received: 'preset_webhook_received',
  status: 'preset_webhook_status',
  presence: 'preset_webhook_presence',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultSort = {
  field: 'created',
  direction: 'desc',
};

const emptyPreset = {
  url: '',
  name: '',
  description: '',
};

const emptyWebhookPreset = {
  connected: '',
  disconnected: '',
  delivery: '',
  received: '',
  status: '',
  presence: '',
};

const extractData = (payload) => payload?.data ?? payload ?? {};

async function ensureJson(response, fallbackMessage) {
  let data;
  try {
    data = await response.json();
  } catch (error) {
    data = null;
  }

  if (!response.ok || data?.error) {
    throw new Error(data?.message || fallbackMessage || GENERIC_ERROR_MESSAGE);
  }

  return data ?? {};
}

function loadPresetFromStorage() {
  if (typeof window === 'undefined') {
    return emptyPreset;
  }

  return {
    url: localStorage.getItem(PRESET_KEYS.url) || '',
    name: localStorage.getItem(PRESET_KEYS.name) || '',
    description: localStorage.getItem(PRESET_KEYS.description) || '',
  };
}

function loadWebhookPresetFromStorage() {
  if (typeof window === 'undefined') {
    return emptyWebhookPreset;
  }

  return {
    connected: localStorage.getItem(WEBHOOK_PRESET_KEYS.connected) || '',
    disconnected: localStorage.getItem(WEBHOOK_PRESET_KEYS.disconnected) || '',
    delivery: localStorage.getItem(WEBHOOK_PRESET_KEYS.delivery) || '',
    received: localStorage.getItem(WEBHOOK_PRESET_KEYS.received) || '',
    status: localStorage.getItem(WEBHOOK_PRESET_KEYS.status) || '',
    presence: localStorage.getItem(WEBHOOK_PRESET_KEYS.presence) || '',
  };
}

export function Dashboard() {
  const envToken = (import.meta.env.VITE_WAPI_TOKEN ?? '').trim();

  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'default';
    return localStorage.getItem('theme') || 'default';
  });

  const initialToken = useMemo(() => {
    if (typeof window === 'undefined') {
      return envToken;
    }
    const stored = localStorage.getItem(TOKEN_KEY);
    if (stored && stored.trim()) {
      return stored;
    }
    if (envToken) {
      localStorage.setItem(TOKEN_KEY, envToken);
      return envToken;
    }
    return '';
  }, [envToken]);

  const [token, setToken] = useState(initialToken);
  const [filter, setFilter] = useState('');
  const [sort, setSort] = useState(defaultSort);
  const [preset, setPreset] = useState(loadPresetFromStorage);
  const [qrSrc, setQrSrc] = useState('');
  const [qrOpen, setQrOpen] = useState(false);
  const [webhookPreset, setWebhookPreset] = useState(loadWebhookPresetFromStorage);

  const [isTokenModalOpen, setTokenModalOpen] = useState(!initialToken);
  const [isPresetModalOpen, setPresetModalOpen] = useState(false);
  const [isWebhookPresetModalOpen, setWebhookPresetModalOpen] = useState(false);
  const [isCreateModalOpen, setCreateModalOpen] = useState(false);
  const [configInstance, setConfigInstance] = useState(null);

  const [processingAction, setProcessingAction] = useState(null);
  const [configLoading, setConfigLoading] = useState(false);
  const [configSaving, setConfigSaving] = useState(false);

  const { items, loading, error, refresh, create, remove, fetchInstance, metrics } =
    useInstances(token);

  useEffect(() => {
    if (!token && envToken) {
      if (typeof window !== 'undefined') {
        localStorage.setItem(TOKEN_KEY, envToken);
      }
      setToken(envToken);
    }
  }, [token, envToken]);

  useEffect(() => {
    if (token) {
      refresh();
    }
  }, [token, refresh]);

  useEffect(() => {
    if (!token) {
      setTokenModalOpen(true);
    }
  }, [token]);
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.classList.toggle('theme-studio', theme === 'studio');
    }
  }, [theme]);

  const ensureToken = useCallback(() => {
    if (!token) {
      alert('Defina o token global primeiro.');
      setTokenModalOpen(true);
      return false;
    }
    return true;
  }, [token]);

  const resolveInstanceToken = useCallback((instance) => {
    if (!instance) return '';
    return (
      instance.token ??
      instance.instanceToken ??
      instance.integrationToken ??
      instance.instance_token ??
      ''
    );
  }, []);

  const ensureInstanceToken = useCallback(
    (instance, actionLabel = 'Executar esta acao') => {
      const instanceToken = resolveInstanceToken(instance);
      if (instanceToken) return instanceToken;

      alert(
        `${actionLabel} requer o token da instancia. Recarregue a lista ou abra o modal de configuracao para conferir.`,
      );
      return null;
    },
    [resolveInstanceToken],
  );

  const handleSaveToken = useCallback(
    (value) => {
      const trimmed = value.trim();
      if (trimmed) {
        localStorage.setItem(TOKEN_KEY, trimmed);
        setToken(trimmed);
        setTokenModalOpen(false);
        refresh();
      } else {
        localStorage.removeItem(TOKEN_KEY);
        setToken('');
      }
    },
    [refresh],
  );

  const handleSavePreset = useCallback((nextPreset) => {
    Object.entries(nextPreset).forEach(([key, value]) => {
      const storageKey = PRESET_KEYS[key];
      if (storageKey) {
        localStorage.setItem(storageKey, value || '');
      }
    });
    setPreset(nextPreset);
    setPresetModalOpen(false);
  }, []);

  const handleSaveWebhookPreset = useCallback((nextPreset) => {
    Object.entries(nextPreset).forEach(([key, value]) => {
      const storageKey = WEBHOOK_PRESET_KEYS[key];
      if (storageKey) {
        localStorage.setItem(storageKey, value || '');
      }
    });
    setWebhookPreset(nextPreset);
    setWebhookPresetModalOpen(false);
  }, []);

  const filteredItems = useMemo(() => {
    const lowerFilter = filter.trim().toLowerCase();
    const filtered = items.filter((item) =>
      lowerFilter ? (item.instanceName || '').toLowerCase().includes(lowerFilter) : true,
    );

    return filtered.slice().sort((a, b) => compareInstances(a, b, sort));
  }, [filter, items, sort]);

  const changeSort = useCallback((field) => {
    setSort((prev) => {
      if (prev.field === field) {
        return {
          field,
          direction: prev.direction === 'asc' ? 'desc' : 'asc',
        };
      }
      return { field, direction: 'asc' };
    });
  }, []);

  const handleCreateInstance = useCallback(
    async (payload) => {
      if (!ensureToken()) return;

      try {
        setProcessingAction('create');
        const preparedPayload = {
          instanceName: payload.instanceName.trim(),
          callMessage: payload.callMessage?.trim() || DEFAULT_CALL_MESSAGE,
          rejectCalls: Boolean(payload.rejectCalls),
          automaticReading: Boolean(payload.automaticReading),
          webhookConnectedUrl: payload.webhookConnectedUrl || '',
          webhookDisconnectedUrl: payload.webhookDisconnectedUrl || '',
          webhookDeliveryUrl: payload.webhookDeliveryUrl || '',
          webhookReceivedUrl: payload.webhookReceivedUrl || '',
          webhookStatusUrl: payload.webhookStatusUrl || '',
          webhookPresenceUrl: payload.webhookPresenceUrl || '',
        };
        const result = await create(preparedPayload);
        const created = extractData(result);
        const instanceId = created.instanceId ?? 'n/d';
        const instanceToken = created.token ?? 'n/d';
        alert(`Instancia criada!
ID: ${instanceId}
Token: ${instanceToken}`);
        setCreateModalOpen(false);
        await refresh();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Falha ao criar instancia.';
        alert(message || 'Falha ao criar instancia.');
      } finally {
        setProcessingAction(null);
      }
    },
    [create, ensureToken, refresh],
  );

  const handleDelete = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const confirm = window.confirm(
        `Deseja realmente excluir a instancia ${instance.instanceName}?`,
      );
      if (!confirm) return;

      try {
        setProcessingAction(`delete-${instance.instanceId}`);
        await remove(instance.instanceId);
        alert('Instancia excluida com sucesso.');
        await refresh();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao excluir instancia.';
        alert(message || 'Erro ao excluir instancia.');
      } finally {
        setProcessingAction(null);
      }
    },
    [ensureToken, refresh, remove],
  );

  const handleRestart = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const instanceToken = ensureInstanceToken(instance, 'Reiniciar');
      if (!instanceToken) return;
      try {
        setProcessingAction(`restart-${instance.instanceId}`);
        const response = await get(ep.restart(instance.instanceId), instanceToken);
        await ensureJson(response, 'Falha ao reiniciar instancia.');
        alert('Reinicio solicitado com sucesso.');
        await refresh();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao reiniciar.';
        alert(message || 'Erro ao reiniciar.');
      } finally {
        setProcessingAction(null);
      }
    },
    [ensureToken, ensureInstanceToken, refresh],
  );

  const handleDisconnect = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const instanceToken = ensureInstanceToken(instance, 'Desconectar');
      if (!instanceToken) return;
      try {
        setProcessingAction(`disconnect-${instance.instanceId}`);
        const response = await get(ep.disconnect(instance.instanceId), instanceToken);
        await ensureJson(response, 'Falha ao desconectar instancia.');
        alert('Instancia desconectada.');
        await refresh();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao desconectar.';
        alert(message || 'Erro ao desconectar.');
      } finally {
        setProcessingAction(null);
      }
    },
    [ensureToken, ensureInstanceToken, refresh],
  );

  const handleQrCode = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const instanceToken = ensureInstanceToken(instance, 'Gerar QR code');
      if (!instanceToken) return;
      try {
        const response = await get(
          ep.qrCode(instance.instanceId, { image: 'enable' }),
          instanceToken,
        );
        const contentType = response.headers.get('content-type') || '';
        if (contentType.includes('image/')) {
          const blob = await response.blob();
          const url = URL.createObjectURL(blob);
          setQrSrc(url); setQrOpen(true);
          return;
        }
        const data = await ensureJson(response, 'Nao foi possivel obter o QR Code.');
        const qr =
          data?.qrCode ||
          data?.data?.qrCode ||
          data?.data?.url ||
          data?.url ||
          data?.base64;
        if (typeof qr === 'string') {
          setQrSrc(qr); setQrOpen(true);
        } else {
          console.log('QR Code response', data);
          alert('QR Code retornado no console do navegador.');
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao carregar QR Code.';
        alert(message || 'Erro ao carregar QR Code.');
      }
    },
    [ensureToken, ensureInstanceToken],
  );

  const handlePairingCode = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const instanceToken = ensureInstanceToken(instance, 'Gerar codigo de pareamento');
      if (!instanceToken) return;
      const phone = window.prompt('Informe o numero no formato 5551999999999');
      if (!phone) return;

      try {
        const response = await get(ep.pairingCode(instance.instanceId, phone), instanceToken);
        const data = await ensureJson(response, 'Falha ao gerar codigo de pareamento.');
        const code = data?.code || data?.pairingCode || data?.data?.code || data?.data;
        if (!code) {
          throw new Error('Resposta inesperada da API.');
        }
        try {
          await navigator.clipboard.writeText(code);
          alert(`Codigo de pareamento copiado!
${code}`);
        } catch {
          alert(`Codigo de pareamento: ${code}`);
        }
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao gerar codigo de pareamento.';
        alert(message || 'Erro ao gerar codigo de pareamento.');
      }
    },
    [ensureToken, ensureInstanceToken],
  );

  const handleApplyPreset = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      if (!preset.url && !preset.name && !preset.description) {
        alert('Defina um preset de perfil antes de aplicar.');
        setPresetModalOpen(true);
        return;
      }

      try {
        setProcessingAction(`preset-${instance.instanceId}`);
        const instanceToken = ensureInstanceToken(instance, 'Aplicar preset');
        if (!instanceToken) return;
        if (preset.url) {
          const response = await put(ep.profilePicture(instance.instanceId), instanceToken, {
            url: preset.url,
          });
          await ensureJson(response, 'Falha ao atualizar foto de perfil.');
          await sleep(1000);
        }
        if (preset.name) {
          const response = await put(ep.profileName(instance.instanceId), instanceToken, {
            name: preset.name,
          });
          await ensureJson(response, 'Falha ao atualizar nome de perfil.');
          await sleep(1000);
        }
        if (preset.description) {
          const response = await put(
            ep.profileDescription(instance.instanceId),
            instanceToken,
            {
            description: preset.description,
          },
          );
          await ensureJson(response, 'Falha ao atualizar descricao de perfil.');
        }
        alert('Preset aplicado com sucesso!');
        await refresh();
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Erro ao aplicar preset.';
        alert(message || 'Erro ao aplicar preset.');
      } finally {
        setProcessingAction(null);
      }
    },
    [ensureToken, ensureInstanceToken, preset, refresh],
  );

  const handleStart = useCallback(
    async (instance) => {
      if (!ensureToken()) return;
      const instanceToken = ensureInstanceToken(instance, 'Consultar status');
      if (!instanceToken) return;
      try {
        setProcessingAction(`status-${instance.instanceId}`);
        const response = await get(ep.statusInstance(instance.instanceId), instanceToken);
        const data = await ensureJson(response, 'Falha ao consultar status da instancia.');
        const status = extractData(data);
        const isConnected =
          typeof status.connected === 'boolean'
            ? status.connected
            : String(status.status ?? '').toUpperCase() === 'CONNECTED';
        alert(`Status atualizado: ${isConnected ? 'Conectada' : 'Desconectada'}.`);
        await refresh();
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao consultar status da instancia.';
        alert(message || 'Erro ao consultar status da instancia.');
      } finally {
        setProcessingAction(null);
      }
    },
    [ensureToken, ensureInstanceToken, refresh],
  );

  const handleOpenConfig = useCallback(
    async (instance) => {
      if (!ensureToken() || !instance?.instanceId) return;
      setConfigInstance({
        ...instance,
        token: resolveInstanceToken(instance),
      });
      setConfigLoading(true);
      try {
        const instanceToken = resolveInstanceToken(instance); let details; if (instanceToken) { const response = await get(ep.fetchInstance(instance.instanceId), instanceToken); const data = await ensureJson(response, 'Falha ao carregar dados da instancia.'); details = data?.data ?? data; } else { details = await fetchInstance(instance.instanceId); }
        const merged = {
          ...instance,
          ...details,
          token: resolveInstanceToken(details) || resolveInstanceToken(instance),
        };
        setConfigInstance(merged);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao carregar configuracao.';
        alert(message || 'Erro ao carregar configuracao.');
        setConfigInstance(null);
      } finally {
        setConfigLoading(false);
      }
    },
    [ensureToken, fetchInstance, resolveInstanceToken],
  );

  const handleConfigSave = useCallback(
    async (formData) => {
      if (!ensureToken() || !configInstance?.instanceId) return;

      const instanceId = configInstance.instanceId;
      const current = configInstance;
      const instanceToken = ensureInstanceToken(
        configInstance,
        'Salvar configuracoes',
      );
      if (!instanceToken) return;

      const toBoolean = (value) => Boolean(value);
      const toStringValue = (value) => (value ?? '').toString().trim();

      const tasks = [];

      const nextName = toStringValue(formData.instanceName);
      if (nextName && nextName !== toStringValue(current.instanceName)) {
        tasks.push({
          exec: () =>
            put(ep.updateInstanceName(instanceId), instanceToken, { value: nextName }),
          error: 'Falha ao atualizar nome da instancia.',
        });
      }

      const nextAutomaticReading = toBoolean(formData.automaticReading);
      if (nextAutomaticReading !== toBoolean(current.automaticReading)) {
        tasks.push({
          exec: () =>
            put(ep.updateAutoRead(instanceId), instanceToken, {
              value: nextAutomaticReading,
            }),
          error: 'Falha ao atualizar leitura automatica.',
        });
      }

      const nextRejectCalls = toBoolean(formData.rejectCalls);
      if (nextRejectCalls !== toBoolean(current.rejectCalls)) {
        tasks.push({
          exec: () =>
            put(ep.updateCallRejectAuto(instanceId), instanceToken, {
              value: nextRejectCalls,
            }),
          error: 'Falha ao atualizar rejeicao de chamadas.',
        });
      }

      const nextCallMessage = toStringValue(formData.callMessage);
      if (nextCallMessage !== toStringValue(current.callMessage)) {
        tasks.push({
          exec: () =>
            put(ep.updateCallRejectMessage(instanceId), instanceToken, {
              value: nextCallMessage,
            }),
          error: 'Falha ao atualizar mensagem de chamadas.',
        });
      }

      const webhookPairs = [
        ['webhookConnectedUrl', ep.webhookConnected, 'Falha ao atualizar webhook de conexao.'],
        [
          'webhookDisconnectedUrl',
          ep.webhookDisconnected,
          'Falha ao atualizar webhook de desconexao.',
        ],
        ['webhookDeliveryUrl', ep.webhookDelivery, 'Falha ao atualizar webhook de envio.'],
        ['webhookReceivedUrl', ep.webhookReceived, 'Falha ao atualizar webhook de recebimento.'],
        [
          'webhookStatusUrl',
          ep.webhookMessageStatus,
          'Falha ao atualizar webhook de status de mensagem.',
        ],
        [
          'webhookPresenceUrl',
          ep.webhookChatPresence,
          'Falha ao atualizar webhook de presenca.',
        ],
      ];

      webhookPairs.forEach(([field, endpointFactory, errorMessage]) => {
        if (toStringValue(formData[field]) !== toStringValue(current[field])) {
          tasks.push({
            exec: () =>
              put(endpointFactory(instanceId), instanceToken, {
                value: toStringValue(formData[field]),
              }),
            error: errorMessage,
          });
        }
      });

      if (tasks.length === 0) {
        alert('Nenhuma alteracao para salvar.');
        return;
      }

      setProcessingAction(`config-${instanceId}`);
      setConfigSaving(true);
      try {
        for (const task of tasks) {
          const response = await task.exec();
          await ensureJson(response, task.error);
          await sleep(300);
        }
        const details = await fetchInstance(instanceId);
        setConfigInstance(details);
        await refresh();
        alert('Configuracoes atualizadas com sucesso.');
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Erro ao salvar configuracoes.';
        alert(message || 'Erro ao salvar configuracoes.');
      } finally {
        setConfigSaving(false);
        setProcessingAction(null);
      }
    },
    [configInstance, ensureToken, ensureInstanceToken, fetchInstance, refresh],
  );

  return (
    <div className="min-h-full bg-surface-900/95 pb-16">
      <main className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:px-8">
        <Header
          filter={filter}
          onFilterChange={setFilter}
          onOpenToken={() => setTokenModalOpen(true)}
          onOpenPreset={() => setPresetModalOpen(true)}
          onOpenWebhookPreset={() => setWebhookPresetModalOpen(true)}
          onOpenCreate={() => { if (ensureToken()) setCreateModalOpen(true); }}
          onRefresh={() => { if (ensureToken()) refresh(); }}
          onToggleTheme={() => {
            const next = theme === 'studio' ? 'default' : 'studio';
            setTheme(next);
            localStorage.setItem('theme', next);
          }}
          loading={loading}
        />
        {error ? (
          <div className="rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-200">
            {error.message}
          </div>
        ) : null}
        <Metrics metrics={metrics} />
        <InstanceTable
          items={filteredItems}
          loading={loading}
          sort={sort}
          onSort={changeSort}
          processingAction={processingAction}
          onApplyPreset={handleApplyPreset}
          onQrCode={handleQrCode}
          onPairingCode={handlePairingCode}
          onStart={handleStart}
          onRestart={handleRestart}
          onDisconnect={handleDisconnect}
          onDelete={handleDelete}
          onConfig={handleOpenConfig}
        />
      </main>

      <GlobalTokenModal
        open={isTokenModalOpen}
        initialToken={token}
        onSave={handleSaveToken}
        onClose={() => setTokenModalOpen(false)}
      />

      <PresetPerfilModal
        open={isPresetModalOpen}
        initialPreset={preset}
        onSave={handleSavePreset}
        onClose={() => setPresetModalOpen(false)}
      />

      <WebhookPresetModal
        open={isWebhookPresetModalOpen}
        initialPreset={webhookPreset}
        onSave={handleSaveWebhookPreset}
        onClose={() => setWebhookPresetModalOpen(false)}
      />

      <QrCodeModal open={qrOpen} src={qrSrc} onClose={() => setQrOpen(false)} />

      <CreateInstanceModal
        open={isCreateModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreate={handleCreateInstance}
        loading={processingAction === 'create'}
        webhookPreset={webhookPreset}
      />

      <ConfigModal
        open={Boolean(configInstance)}
        instance={configInstance}
        loading={configLoading}
        saving={configSaving}
        onClose={() => {
          setConfigInstance(null);
          setConfigLoading(false);
        }}
        onSave={handleConfigSave}
      />
    </div>
  );
}

function compareInstances(a, b, sort) {
  const { field, direction } = sort;
  const factor = direction === 'asc' ? 1 : -1;

  const getValue = (instance) => {
    switch (field) {
      case 'instanceName':
        return (instance.instanceName || '').toLowerCase();
      case 'phoneConnected':
        return (instance.phoneConnected || '').toLowerCase();
      case 'status':
        return instance.status === 'connected' ? 1 : 0;
      case 'messagesSent':
        return Number(instance.messagesSent) || 0;
      case 'created':
        return instance.created ? new Date(instance.created).getTime() : 0;
      default:
        return '';
    }
  };

  const valueA = getValue(a);
  const valueB = getValue(b);

  if (valueA < valueB) return -1 * factor;
  if (valueA > valueB) return 1 * factor;
  return 0;
}














