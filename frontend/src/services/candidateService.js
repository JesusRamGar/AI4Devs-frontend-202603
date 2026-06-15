const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:3010';

export const uploadCV = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData,
    });
    if (!res.ok) throw new Error('Error al subir el archivo');
    return res.json();
};

export const sendCandidateData = async (candidateData) => {
    const res = await fetch(`${API_BASE}/candidates`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(candidateData),
    });
    if (!res.ok) throw new Error('Error al enviar datos del candidato');
    return res.json();
};

export const getInterviewFlow = async (positionId) => {
    const res = await fetch(`${API_BASE}/position/${positionId}/interviewflow`);
    if (!res.ok) throw new Error('Error al obtener el flujo de entrevistas');
    return res.json();
};

export const getCandidates = async (positionId) => {
    const res = await fetch(`${API_BASE}/position/${positionId}/candidates`);
    if (!res.ok) throw new Error('Error al obtener candidatos');
    return res.json();
};

export const updateCandidateStage = async (candidateId, applicationId, stepId) => {
    const res = await fetch(`${API_BASE}/candidates/${candidateId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            applicationId: String(applicationId),
            currentInterviewStep: String(stepId),
        }),
    });
    if (!res.ok) throw new Error('Error al actualizar la fase del candidato');
    return res.json();
};
