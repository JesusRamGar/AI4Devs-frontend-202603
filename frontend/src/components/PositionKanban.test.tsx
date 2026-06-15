import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import PositionKanban from './PositionKanban';

jest.mock('@dnd-kit/core', () => ({
    DndContext: ({ children }: { children: React.ReactNode }) => <>{children}</>,
    DragOverlay: () => null,
    PointerSensor: class {},
    useSensor: jest.fn(() => ({})),
    useSensors: jest.fn(() => []),
    useDroppable: jest.fn(() => ({ setNodeRef: jest.fn(), isOver: false })),
    useDraggable: jest.fn(() => ({
        attributes: {},
        listeners: {},
        setNodeRef: jest.fn(),
        transform: null,
        isDragging: false,
    })),
}));

jest.mock('@dnd-kit/utilities', () => ({
    CSS: { Translate: { toString: jest.fn(() => '') } },
}));

jest.mock('../services/candidateService', () => ({
    getInterviewFlow: jest.fn(),
    getCandidates: jest.fn(),
    updateCandidateStage: jest.fn(),
}));

import { getInterviewFlow, getCandidates } from '../services/candidateService';
const mockGetInterviewFlow = getInterviewFlow as jest.Mock;
const mockGetCandidates = getCandidates as jest.Mock;

const API_FLOW_RESPONSE = {
    interviewFlow: {
        positionName: 'Senior Backend Engineer',
        interviewFlow: {
            interviewSteps: [
                { id: 1, name: 'Initial Screening', orderIndex: 1 },
                { id: 2, name: 'Technical Interview', orderIndex: 2 },
            ],
        },
    },
};

const API_CANDIDATES_RESPONSE = [
    { id: 1, fullName: 'Jane Smith', currentInterviewStep: 'Technical Interview', averageScore: 4, applicationId: 1 },
    { id: 2, fullName: 'John Doe', currentInterviewStep: 'Initial Screening', averageScore: 3, applicationId: 2 },
];

const renderKanban = (id = '1') =>
    render(
        <MemoryRouter initialEntries={[`/positions/${id}`]}>
            <Routes>
                <Route path="/positions/:id" element={<PositionKanban />} />
            </Routes>
        </MemoryRouter>
    );

describe('PositionKanban', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('muestra spinner de carga al montar', () => {
        mockGetInterviewFlow.mockResolvedValue(API_FLOW_RESPONSE);
        mockGetCandidates.mockResolvedValue(API_CANDIDATES_RESPONSE);
        const { container } = renderKanban();
        expect(container.querySelector('.spinner-border')).toBeInTheDocument();
    });

    it('muestra el nombre de la posición tras cargar', async () => {
        mockGetInterviewFlow.mockResolvedValue(API_FLOW_RESPONSE);
        mockGetCandidates.mockResolvedValue(API_CANDIDATES_RESPONSE);
        renderKanban();
        await waitFor(() => {
            expect(screen.getByText('Senior Backend Engineer')).toBeInTheDocument();
        });
    });

    it('renderiza una columna por cada fase del proceso', async () => {
        mockGetInterviewFlow.mockResolvedValue(API_FLOW_RESPONSE);
        mockGetCandidates.mockResolvedValue(API_CANDIDATES_RESPONSE);
        renderKanban();
        await waitFor(() => {
            expect(screen.getByText('Initial Screening')).toBeInTheDocument();
            expect(screen.getByText('Technical Interview')).toBeInTheDocument();
        });
    });

    it('renderiza los candidatos en el tablero', async () => {
        mockGetInterviewFlow.mockResolvedValue(API_FLOW_RESPONSE);
        mockGetCandidates.mockResolvedValue(API_CANDIDATES_RESPONSE);
        renderKanban();
        await waitFor(() => {
            expect(screen.getByText('Jane Smith')).toBeInTheDocument();
            expect(screen.getByText('John Doe')).toBeInTheDocument();
        });
    });

    it('usa datos mock como fallback cuando la API falla', async () => {
        mockGetInterviewFlow.mockRejectedValue(new Error('Network error'));
        mockGetCandidates.mockRejectedValue(new Error('Network error'));
        renderKanban();
        await waitFor(() => {
            expect(screen.getByText('Senior Backend Engineer')).toBeInTheDocument();
        });
    });

    it('llama a getInterviewFlow y getCandidates con el id correcto', async () => {
        mockGetInterviewFlow.mockResolvedValue(API_FLOW_RESPONSE);
        mockGetCandidates.mockResolvedValue(API_CANDIDATES_RESPONSE);
        renderKanban('42');
        await waitFor(() => {
            expect(mockGetInterviewFlow).toHaveBeenCalledWith('42');
            expect(mockGetCandidates).toHaveBeenCalledWith('42');
        });
    });
});
