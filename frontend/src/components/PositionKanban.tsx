import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Spinner, Alert } from 'react-bootstrap';
import { ArrowLeft } from 'react-bootstrap-icons';
import {
    DndContext,
    DragEndEvent,
    DragOverlay,
    DragStartEvent,
    PointerSensor,
    useSensor,
    useSensors,
    useDroppable,
    useDraggable,
} from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import { getInterviewFlow, getCandidates, updateCandidateStage } from '../services/candidateService';

type InterviewStep = {
    id: number;
    name: string;
    orderIndex: number;
};

type Candidate = {
    id?: number;
    fullName: string;
    currentInterviewStep: string;
    averageScore: number;
    applicationId?: number;
};

const MOCK_FLOW = {
    positionName: 'Senior Backend Engineer',
    interviewFlow: {
        interviewSteps: [
            { id: 1, name: 'Llamada telefónica', orderIndex: 1 },
            { id: 2, name: 'Entrevista técnica', orderIndex: 2 },
            { id: 3, name: 'Entrevista cultural', orderIndex: 3 },
            { id: 4, name: 'Entrevista manager', orderIndex: 4 },
        ],
    },
};

const MOCK_CANDIDATES: Candidate[] = [
    { fullName: 'John Doe', currentInterviewStep: 'Llamada telefónica', averageScore: 3 },
    { fullName: 'Alice Johnson', currentInterviewStep: 'Llamada telefónica', averageScore: 4 },
    { fullName: 'Jane Smith', currentInterviewStep: 'Entrevista técnica', averageScore: 3 },
    { fullName: 'Bob Brown', currentInterviewStep: 'Entrevista cultural', averageScore: 2 },
    { fullName: 'Eva White', currentInterviewStep: 'Entrevista manager', averageScore: 5 },
];

const ScoreDots: React.FC<{ score: number }> = ({ score }) => (
    <div>
        {Array.from({ length: Math.max(0, Math.min(Math.round(score), 10)) }).map((_, i) => (
            <span key={i} style={{ color: '#2ecc71', fontSize: 14 }}>●</span>
        ))}
    </div>
);

const CandidateCardOverlay: React.FC<{ candidate: Candidate }> = ({ candidate }) => (
    <Card className="shadow" style={{ cursor: 'grabbing', minWidth: 160 }}>
        <Card.Body className="p-3">
            <p className="mb-1 fw-semibold small">{candidate.fullName}</p>
            <ScoreDots score={candidate.averageScore} />
        </Card.Body>
    </Card>
);

const CandidateCard: React.FC<{ candidate: Candidate }> = ({ candidate }) => {
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: candidate.fullName,
    });

    return (
        <Card
            ref={setNodeRef}
            style={{
                transform: CSS.Translate.toString(transform),
                opacity: isDragging ? 0.4 : 1,
                cursor: 'grab',
            }}
            className="mb-2 shadow-sm"
            {...listeners}
            {...attributes}
        >
            <Card.Body className="p-3">
                <p className="mb-1 fw-semibold small">{candidate.fullName}</p>
                <ScoreDots score={candidate.averageScore} />
            </Card.Body>
        </Card>
    );
};

const KanbanColumn: React.FC<{ step: InterviewStep; candidates: Candidate[] }> = ({ step, candidates }) => {
    const { setNodeRef, isOver } = useDroppable({ id: String(step.id) });

    return (
        <Col
            xs={12}
            md
            ref={setNodeRef}
            className="mb-3"
            style={{
                minHeight: 300,
                background: isOver ? '#dbeafe' : '#f0f2f5',
                borderRadius: 8,
                padding: 12,
                transition: 'background 0.2s',
            }}
        >
            <h6
                className="mb-3 fw-bold text-secondary text-uppercase"
                style={{ fontSize: 12, letterSpacing: 1 }}
            >
                {step.name}
            </h6>
            {candidates.map(c => (
                <CandidateCard key={c.fullName} candidate={c} />
            ))}
        </Col>
    );
};

const PositionKanban: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [positionName, setPositionName] = useState('');
    const [steps, setSteps] = useState<InterviewStep[]>([]);
    const [candidates, setCandidates] = useState<Candidate[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeCandidate, setActiveCandidate] = useState<Candidate | null>(null);

    const sensors = useSensors(
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
    );

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        Promise.all([getInterviewFlow(id), getCandidates(id)])
            .then(([flow, candidateList]) => {
                const data = flow.interviewFlow;
                setPositionName(data.positionName);
                const sorted = [...data.interviewFlow.interviewSteps].sort(
                    (a: InterviewStep, b: InterviewStep) => a.orderIndex - b.orderIndex
                );
                setSteps(sorted);
                setCandidates(candidateList);
            })
            .catch(() => {
                setPositionName(MOCK_FLOW.positionName);
                setSteps(MOCK_FLOW.interviewFlow.interviewSteps);
                setCandidates(MOCK_CANDIDATES);
            })
            .finally(() => setLoading(false));
    }, [id]);

    const handleDragStart = (event: DragStartEvent) => {
        const found = candidates.find(c => c.fullName === event.active.id);
        setActiveCandidate(found || null);
    };

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        setActiveCandidate(null);
        if (!over) return;

        const stepId = parseInt(over.id as string);
        const newStep = steps.find(s => s.id === stepId);
        if (!newStep) return;

        const candidate = candidates.find(c => c.fullName === active.id);
        if (!candidate || candidate.currentInterviewStep === newStep.name) return;

        setCandidates(prev =>
            prev.map(c =>
                c.fullName === active.id ? { ...c, currentInterviewStep: newStep.name } : c
            )
        );

        if (candidate.id && candidate.applicationId) {
            updateCandidateStage(candidate.id, candidate.applicationId, stepId).catch(console.error);
        }
    };

    if (loading) {
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" />
            </Container>
        );
    }

    return (
        <Container fluid className="mt-4 px-4">
            <div className="d-flex align-items-center mb-4">
                <ArrowLeft
                    size={24}
                    className="me-3 text-secondary"
                    style={{ cursor: 'pointer' }}
                    onClick={() => navigate('/positions')}
                />
                <h4 className="mb-0 fw-bold">{positionName}</h4>
            </div>
            <DndContext
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
            >
                {steps.length === 0 ? (
                    <Alert variant="info">No hay fases definidas para esta posición.</Alert>
                ) : (
                <Row
                    className="flex-nowrap flex-md-wrap overflow-auto pb-3"
                    style={{ gap: 8 }}
                >
                    {steps.map(step => (
                        <KanbanColumn
                            key={step.id}
                            step={step}
                            candidates={candidates.filter(
                                c => c.currentInterviewStep === step.name
                            )}
                        />
                    ))}
                </Row>
                )}
                <DragOverlay>
                    {activeCandidate ? (
                        <CandidateCardOverlay candidate={activeCandidate} />
                    ) : null}
                </DragOverlay>
            </DndContext>
        </Container>
    );
};

export default PositionKanban;
