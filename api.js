export const API_BASE_URL = 'https://raspberrypi.tailf2a0e2.ts.net/api';

export const getImageUrl = (relativePath) => {
  if (!relativePath) return null;
  const hostRoot = API_BASE_URL.replace('/api', '');
  return `${hostRoot}${relativePath}`;
};

export const sendPasswordResetCode = async (email) => {
  const targetUrl = `${API_BASE_URL}/password-reset/send-code`;

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Send reset code error:', error);
    return { status: 'error', message: error.message };
  }
};

export const confirmPasswordReset = async ({ email, code, newPassword }) => {
  const targetUrl = `${API_BASE_URL}/password-reset/confirm`;

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
        code,
        new_password: newPassword,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Confirm password reset error:', error);
    return { status: 'error', message: error.message };
  }
};

export const fetchAccountDetails = async (userId) => {
  const targetUrl = `${API_BASE_URL}/account`;

  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Fetch account error:', error);
    return { status: 'error', message: error.message };
  }
};

export const deleteUserAccount = async (userId) => {
  const targetUrl = `${API_BASE_URL}/account`;

  try {
    const response = await fetch(targetUrl, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Delete account error:', error);
    return { status: 'error', message: error.message };
  }
};

export const fetchWardrobeItems = async (userId) => {
  const targetUrl = `${API_BASE_URL}/items`;

  try {
    const response = await fetch(targetUrl, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
    });

    if (!response.ok) {
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    const data = await response.json();
    return { status: 'success', items: data.items || [] };
  } catch (error) {
    console.error('Fetch error:', error);
    return { status: 'error', message: error.message };
  }
};

export const updateWardrobeItem = async (itemId, { category, color, type, brand }, userId) => {
  const targetUrl = `${API_BASE_URL}/items/${itemId}`;

  try {
    const response = await fetch(targetUrl, {
      method: 'PUT',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
      body: JSON.stringify({
        category,
        color,
        type,
        brand,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Update item error:', error);
    return { status: 'error', message: error.message };
  }
};

export const deleteBatchWardrobeItems = async (itemIds = [], userId) => {
  const targetUrl = `${API_BASE_URL}/items/batch-delete`;
  const numericIds = itemIds.map((id) => Number(id));

  try {
    const response = await fetch(targetUrl, {
      method: 'DELETE',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
      body: JSON.stringify({ item_ids: numericIds }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Server returned HTTP ${response.status}:`, errorText);
      throw new Error(`Server returned HTTP ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Batch delete error:', error);
    return { status: 'error', message: error.message };
  }
};

export const suggestWardrobeOutfit = async (
  {
    mood,
    latitude,
    longitude,
    gender,
    tempUnit = 'C',
    excludeItemIds = [],
    anchorItemId = null,
    anchorItemIds = null,
  },
  userId
) => {
  const targetUrl = `${API_BASE_URL}/outfits/suggest`;

  const resolvedAnchorIds =
    Array.isArray(anchorItemIds) && anchorItemIds.length > 0
      ? anchorItemIds
      : anchorItemId !== null && anchorItemId !== undefined
      ? [anchorItemId]
      : [];

  try {
    const response = await fetch(targetUrl, {
      method: 'POST',
      headers: {
        'Accept': 'application/json',
        'Content-Type': 'application/json',
        'X-User-Id': userId,
      },
      body: JSON.stringify({
        mood,
        latitude,
        longitude,
        gender,
        temp_unit: tempUnit,
        exclude_item_ids: excludeItemIds,
        anchor_item_id: resolvedAnchorIds[0] ?? null,
        anchor_item_ids: resolvedAnchorIds,
      }),
    });

    const data = await response.json();
    if (!response.ok) {
      throw new Error(data.detail || `Server returned HTTP ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error('Outfit suggestion error:', error);
    return { status: 'error', message: error.message };
  }
};