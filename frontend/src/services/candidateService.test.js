import '@testing-library/jest-dom';
import { getInterviewFlow, getCandidates, updateCandidateStage } from './candidateService';

global.fetch = jest.fn();

const mockOk = (data) => Promise.resolve({ ok: true, json: () => Promise.resolve(data) });
const mockFail = () => Promise.resolve({ ok: false, json: () => Promise.resolve({}) });

beforeEach(() => {
    fetch.mockClear();
});

describe('getInterviewFlow', () => {
    it('llama al endpoint correcto', async () => {
        fetch.mockResolvedValue(mockOk({ interviewFlow: {} }));
        await getInterviewFlow(1);
        expect(fetch).toHaveBeenCalledWith('http://localhost:3010/position/1/interviewflow');
    });

    it('lanza error si la respuesta no es ok', async () => {
        fetch.mockResolvedValue(mockFail());
        await expect(getInterviewFlow(1)).rejects.toThrow('Error al obtener el flujo de entrevistas');
    });
});

describe('getCandidates', () => {
    it('llama al endpoint correcto', async () => {
        fetch.mockResolvedValue(mockOk([]));
        await getCandidates(1);
        expect(fetch).toHaveBeenCalledWith('http://localhost:3010/position/1/candidates');
    });

    it('lanza error si la respuesta no es ok', async () => {
        fetch.mockResolvedValue(mockFail());
        await expect(getCandidates(1)).rejects.toThrow('Error al obtener candidatos');
    });
});

describe('updateCandidateStage', () => {
    it('envía PUT a la URL correcta con el body correcto', async () => {
        fetch.mockResolvedValue(mockOk({ message: 'ok' }));
        await updateCandidateStage(2, 3, 1);
        expect(fetch).toHaveBeenCalledWith(
            'http://localhost:3010/candidates/2',
            expect.objectContaining({
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ applicationId: '3', currentInterviewStep: '1' }),
            })
        );
    });

    it('lanza error si la respuesta no es ok', async () => {
        fetch.mockResolvedValue(mockFail());
        await expect(updateCandidateStage(2, 3, 1)).rejects.toThrow('Error al actualizar la fase del candidato');
    });
});
