import { createContext, useContext, useReducer, useEffect } from 'react';
import { questions } from '../data/questions';
import { challenges } from '../data/challenges';

const AssessmentContext = createContext();

const initialState = {
    screen: 'welcome', // welcome, round1, round1_fail, round2_intro, round2, round2_success, final_success

    // User Details
    userDetails: {
        name: '',
        email: '',
        startTime: null,
        endTime: null
    },

    // Round 1 State
    r1Timer: 480, // 8 mins in seconds
    r1Answers: {}, // Map of questionId -> selectedOptionIndex
    r1Score: 0,
    r1Submitted: false,

    // Round 2 State
    r2Timer: 360, // 6 mins in seconds
    r2CurrentChallengeIndex: 0,
    r2Solved: [], // Array of challenge IDs solved
    r2Attempts: 0, // Track attempts globally or per question (simplified global here)
};

const reducer = (state, action) => {
    switch (action.type) {
        case 'SET_USER_DETAILS':
            return {
                ...state,
                userDetails: { ...state.userDetails, ...action.payload, startTime: new Date().toISOString() }
            };

        case 'START_ROUND_1':
            return { ...state, screen: 'round1' };

        case 'R1_SELECT_ANSWER':
            return {
                ...state,
                r1Answers: { ...state.r1Answers, [action.payload.questionId]: action.payload.optionIndex }
            };

        case 'SUBMIT_ROUND_1': {
            let score = 0;
            questions.forEach(q => {
                if (state.r1Answers[q.id] === q.correctIndex) {
                    score += 1;
                }
            });
            const passed = score >= 6;
            return {
                ...state,
                r1Score: score,
                r1Submitted: true,
                screen: passed ? 'round2_intro' : 'round1_fail'
            };
        }

        case 'START_ROUND_2':
            return { ...state, screen: 'round2' };

        case 'R2_SOLVE_CHALLENGE':
            return {
                ...state,
                r2Solved: [...state.r2Solved, action.payload.id],
                r2CurrentChallengeIndex: state.r2CurrentChallengeIndex + 1 >= challenges.length
                    ? state.r2CurrentChallengeIndex // Stay on last if done, useEffect handles transition
                    : state.r2CurrentChallengeIndex + 1
            };

        case 'FINISH_ASSESSMENT':
            return {
                ...state,
                screen: 'final_success',
                userDetails: { ...state.userDetails, endTime: new Date().toISOString() }
            };

        case 'TICK_TIMER':
            if (state.screen === 'round1') {
                const nextTime = state.r1Timer - 1;
                if (nextTime <= 0) return { ...state, r1Timer: 0 }; // Trigger auto-submit in component
                return { ...state, r1Timer: nextTime };
            }
            if (state.screen === 'round2') {
                const nextTime = state.r2Timer - 1;
                if (nextTime <= 0) return { ...state, r2Timer: 0 };
                return { ...state, r2Timer: nextTime };
            }
            return state;

        case 'ItIsBetterToReset':
            return initialState;

        default:
            return state;
    }
};

export function AssessmentProvider({ children }) {
    const [state, dispatch] = useReducer(reducer, initialState);

    // Global Timer Hook
    useEffect(() => {
        let interval;
        if (state.screen === 'round1' || state.screen === 'round2') {
            interval = setInterval(() => {
                dispatch({ type: 'TICK_TIMER' });
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [state.screen]);

    // Auto-submit checks
    useEffect(() => {
        if (state.screen === 'round1' && state.r1Timer === 0 && !state.r1Submitted) {
            dispatch({ type: 'SUBMIT_ROUND_1' });
        }
    }, [state.r1Timer, state.screen, state.r1Submitted]);

    return (
        <AssessmentContext.Provider value={{ state, dispatch }}>
            {children}
        </AssessmentContext.Provider>
    );
}

export const useAssessment = () => useContext(AssessmentContext);
