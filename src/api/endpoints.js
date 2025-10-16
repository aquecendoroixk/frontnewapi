const params = (entries) => {
  const search = new URLSearchParams();
  Object.entries(entries).forEach(([key, value]) => {
    if (value === undefined || value === null || value === '') return;
    search.set(key, value);
  });
  return `?${search.toString()}`;
};

export const listInstances = (page = 1, size = 40) =>
  `/v1/integrator/instances${params({ pageSize: size, page })}`;

export const createInstance = () => `/v1/integrator/create-instance`;

export const deleteInstance = (id) =>
  `/v1/integrator/delete-instance${params({ instanceId: id })}`;

export const qrCode = (id, options = {}) => {
  const { image = 'enable' } = options;
  return `/v1/instance/qr-code${params({ instanceId: id, image })}`;
};

export const pairingCode = (id, phone, options = {}) => {
  const { syncContacts } = options;
  return `/v1/instance/pairing-code${params({
    instanceId: id,
    phoneNumber: phone,
    syncContacts,
  })}`;
};

export const restart = (id) =>
  `/v1/instance/restart${params({ instanceId: id })}`;

export const disconnect = (id) =>
  `/v1/instance/disconnect${params({ instanceId: id })}`;

export const statusInstance = (id) =>
  `/v1/instance/status-instance${params({ instanceId: id })}`;

export const fetchInstance = (id) =>
  `/v1/instance/fetch-instance${params({ instanceId: id })}`;

export const updateInstanceName = (id) =>
  `/v1/instance/update-name${params({ instanceId: id })}`;

export const updateAutoRead = (id) =>
  `/v1/instance/update-auto-read-message${params({ instanceId: id })}`;

export const updateCallRejectAuto = (id) =>
  `/v1/instance/update-call-reject-auto${params({ instanceId: id })}`;

export const updateCallRejectMessage = (id) =>
  `/v1/instance/update-call-reject-message${params({ instanceId: id })}`;

export const profileName = (id) =>
  `/v1/instance/profile-name${params({ instanceId: id })}`;

export const profilePicture = (id) =>
  `/v1/instance/profile-picture${params({ instanceId: id })}`;

export const profileDescription = (id) =>
  `/v1/instance/profile-description${params({ instanceId: id })}`;

export const webhookConnected = (id) =>
  `/v1/webhook/update-webhook-connected${params({ instanceId: id })}`;

export const webhookDisconnected = (id) =>
  `/v1/webhook/update-webhook-disconnected${params({ instanceId: id })}`;

export const webhookDelivery = (id) =>
  `/v1/webhook/update-webhook-delivery${params({ instanceId: id })}`;

export const webhookReceived = (id) =>
  `/v1/webhook/update-webhook-received${params({ instanceId: id })}`;

export const webhookMessageStatus = (id) =>
  `/v1/webhook/update-webhook-message-status${params({ instanceId: id })}`;

export const webhookChatPresence = (id) =>
  `/v1/webhook/update-webhook-chat-presence${params({ instanceId: id })}`;
