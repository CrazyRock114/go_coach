'use client';

import React, { createContext, useContext, useReducer, useCallback, ReactNode, useEffect } from 'react';
import {
  GameState,
  GameMode,
  Position,
  Board,
  Problem,
  Player,
} from '@/lib/types';
import {
  createGameState,
  playMove,
  undoMove,
  getSimpleAIMove,
  createEmptyBoard,
  loadBoard,
  getAIMove,
  passMove,
  resignGame,
  calculateGameResult,
  checkTwoPasses,
  shouldAIPass,
  checkAutoEnd,
  type GameResult,
} from '@/lib/go-engine';

// 游戏动作类型
type GameAction =
  | { type: 'PLAY_MOVE'; position: Position }
  | { type: 'PASS' }
  | { type: 'RESIGN' }
  | { type: 'UNDO_MOVE' }
  | { type: 'RESET' }
  | { type: 'SET_BOARD_SIZE'; size: 9 | 13 | 19 }
  | { type: 'SET_MODE'; mode: GameMode }
  | { type: 'SET_AI_PLAYER'; player: Player | null }
  | { type: 'SET_AI_DIFFICULTY'; difficulty: 'easy' | 'medium' | 'hard' }
  | { type: 'AI_MOVE' }
  | { type: 'LOAD_PROBLEM'; problem: Problem }
  | { type: 'CLEAR_HIGHLIGHT' }
  | { type: 'SET_HIGHLIGHT'; positions: Position[] }
  | { type: 'RESTORE_FROM_HISTORY'; step: number }
  | { type: 'SET_GAME_RESULT'; result: GameResult | null }
  | { type: 'BACK_TO_LIST' };

// 游戏上下文状态
interface GameContextState {
  gameState: GameState;
  mode: GameMode;
  aiPlayer: Player | null;
  aiDifficulty: 'easy' | 'medium' | 'hard';
  isAIThinking: boolean;
  highlightPositions: Position[];
  currentProblem: Problem | null;
  problemAnswer: Position | null;
  showExplanation: boolean;
  gameResult: GameResult | null;
}

// 初始状态
const initialState: GameContextState = {
  gameState: createGameState(9),
  mode: 'free',
  aiPlayer: null,
  aiDifficulty: 'medium',
  isAIThinking: false,
  highlightPositions: [],
  currentProblem: null,
  problemAnswer: null,
  showExplanation: false,
  gameResult: null,
};

// Reducer
function gameReducer(state: GameContextState, action: GameAction): GameContextState {
  switch (action.type) {
    case 'PLAY_MOVE': {
      const newGameState = playMove(state.gameState, action.position, false);
      if (!newGameState) return state;

      const newState = {
        ...state,
        gameState: newGameState,
        highlightPositions: [],
        problemAnswer: action.position,
      };

      // 如果是题目模式，检查答案
      if (state.mode === 'problem' && state.currentProblem) {
        const isCorrect =
          action.position.x === state.currentProblem.correctMove.x &&
          action.position.y === state.currentProblem.correctMove.y;
        return {
          ...newState,
          showExplanation: true,
        };
      }

      // 落子后检查自动终局（分差过大）
      const autoEnd = checkAutoEnd(newGameState);
      if (autoEnd) {
        return {
          ...newState,
          gameState: { ...newGameState, isOver: true },
          gameResult: autoEnd,
        };
      }

      return newState;
    }

    case 'UNDO_MOVE': {
      const newGameState = undoMove(state.gameState);
      return {
        ...state,
        gameState: newGameState,
      };
    }

    case 'RESET': {
      return {
        ...state,
        gameState: createGameState(state.gameState.boardSize),
        mode: state.currentProblem ? 'free' : state.mode,
        highlightPositions: [],
        problemAnswer: null,
        showExplanation: false,
        gameResult: null,
        currentProblem: null,
      };
    }

    case 'PASS': {
      if (state.gameState.isOver || state.mode === 'problem') return state;
      
      const newGameState = passMove(state.gameState);
      
      // 检查是否连续两次 PASS（结束游戏）
      if (checkTwoPasses(newGameState.history)) {
        const result = calculateGameResult(newGameState);
        return {
          ...state,
          gameState: { ...newGameState, isOver: true },
          gameResult: result,
          isAIThinking: false,
        };
      }
      
      return {
        ...state,
        gameState: newGameState,
        gameResult: null,
      };
    }

    case 'RESIGN': {
      if (state.gameState.isOver || state.mode === 'problem') return state;
      
      const result = resignGame(state.gameState);
      return {
        ...state,
        gameState: { ...state.gameState, isOver: true },
        gameResult: result,
        isAIThinking: false,
      };
    }

    case 'SET_GAME_RESULT': {
      return {
        ...state,
        gameResult: action.result,
      };
    }

    case 'BACK_TO_LIST': {
      return {
        ...state,
        currentProblem: null,
        showExplanation: false,
        problemAnswer: null,
        highlightPositions: [],
        isAIThinking: false,
        mode: 'free' as const,
      };
    }

    case 'SET_AI_DIFFICULTY': {
      return {
        ...state,
        aiDifficulty: action.difficulty,
      };
    }

    case 'SET_BOARD_SIZE': {
      return {
        ...state,
        gameState: createGameState(action.size),
        highlightPositions: [],
        problemAnswer: null,
        showExplanation: false,
        gameResult: null,
      };
    }

    case 'SET_MODE': {
      return {
        ...state,
        mode: action.mode,
      };
    }

    case 'SET_AI_PLAYER': {
      return {
        ...state,
        aiPlayer: action.player,
      };
    }

    case 'AI_MOVE': {
      if (state.isAIThinking || !state.aiPlayer) return state;
      if (state.gameState.currentPlayer !== state.aiPlayer) return state;
      if (state.gameState.isOver) return state;

      // 先判断 AI 是否应该 PASS
      if (shouldAIPass(state.gameState, state.aiDifficulty)) {
        const newGameState = passMove(state.gameState);
        if (checkTwoPasses(newGameState.history)) {
          const result = calculateGameResult(newGameState);
          return {
            ...state,
            gameState: { ...newGameState, isOver: true },
            gameResult: result,
            isAIThinking: false,
          };
        }
        return {
          ...state,
          gameState: newGameState,
          isAIThinking: false,
        };
      }

      // 使用增强版 AI
      const aiMove = getAIMove(state.gameState, state.aiDifficulty);
      if (!aiMove) {
        // AI 无法落子，自动 PASS
        const newGameState = passMove(state.gameState);
        if (checkTwoPasses(newGameState.history)) {
          const result = calculateGameResult(newGameState);
          return {
            ...state,
            gameState: { ...newGameState, isOver: true },
            gameResult: result,
            isAIThinking: false,
          };
        }
        return {
          ...state,
          gameState: newGameState,
          isAIThinking: false,
        };
      }

      const newGameState = playMove(state.gameState, aiMove, false);
      if (!newGameState) return state;

      // AI 落子后检查自动终局
      const autoEnd = checkAutoEnd(newGameState);
      if (autoEnd) {
        return {
          ...state,
          gameState: { ...newGameState, isOver: true },
          gameResult: autoEnd,
          isAIThinking: false,
        };
      }

      return {
        ...state,
        gameState: newGameState,
        isAIThinking: false,
      };
    }

    case 'LOAD_PROBLEM': {
      const board = loadBoard(
        action.problem.board.flatMap((row, y) =>
          row
            .map((cell, x) => (cell ? { position: { x, y }, player: cell as Player } : null))
            .filter((s): s is { position: Position; player: Player } => s !== null)
        ),
        action.problem.boardSize
      );

      return {
        ...state,
        gameState: {
          board,
          currentPlayer: action.problem.nextPlayer,
          history: [],
          boardSize: action.problem.boardSize,
          koPoint: null,
          lastMove: null,
          isOver: false,
        },
        mode: 'problem',
        currentProblem: action.problem,
        highlightPositions: [],
        problemAnswer: null,
        showExplanation: false,
      };
    }

    case 'CLEAR_HIGHLIGHT': {
      return {
        ...state,
        highlightPositions: [],
      };
    }

    case 'SET_HIGHLIGHT': {
      return {
        ...state,
        highlightPositions: action.positions,
      };
    }

    case 'RESTORE_FROM_HISTORY': {
      // 简化处理：从头开始重放
      const problem = state.currentProblem;
      if (!problem) return state;

      const board = loadBoard(
        problem.board.flatMap((row, y) =>
          row
            .map((cell, x) => (cell ? { position: { x, y }, player: cell as Player } : null))
            .filter((s): s is { position: Position; player: Player } => s !== null)
        ),
        problem.boardSize
      );

      // 重新应用历史
      let currentBoard = board;
      let currentPlayer = problem.nextPlayer;

      // 找到题目设置的起点 - 需要基于问题中已有的设置
      // 这里简化处理，重新从问题开始

      return {
        ...state,
        gameState: {
          board: currentBoard,
          currentPlayer,
          history: [],
          boardSize: problem.boardSize,
          koPoint: null,
          lastMove: null,
          isOver: false,
        },
        highlightPositions: [],
        problemAnswer: null,
        showExplanation: false,
      };
    }

    default:
      return state;
  }
}

// 上下文
interface GameContextValue {
  state: GameContextState;
  dispatch: React.Dispatch<GameAction>;
  playMove: (position: Position) => void;
  pass: () => void;
  resign: () => void;
  undoMove: () => void;
  reset: () => void;
  backToList: () => void;
  setBoardSize: (size: 9 | 13 | 19) => void;
  setMode: (mode: GameMode) => void;
  setAIPlayer: (player: Player | null) => void;
  setAIDifficulty: (difficulty: 'easy' | 'medium' | 'hard') => void;
  showHint: () => void;
  nextProblem: () => void;
}

const GameContext = createContext<GameContextValue | null>(null);

// Provider
export function GameProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // AI 自动落子
  useEffect(() => {
    if (
      state.mode === 'ai' &&
      state.aiPlayer &&
      state.gameState.currentPlayer === state.aiPlayer &&
      !state.isAIThinking &&
      !state.gameState.isOver
    ) {
      // 根据难度调整思考时间
      const thinkTime = {
        easy: 600,
        medium: 1000,
        hard: 1500,
      }[state.aiDifficulty];
      
      const timeoutId = setTimeout(() => {
        dispatch({ type: 'AI_MOVE' });
      }, thinkTime);

      return () => clearTimeout(timeoutId);
    }
  }, [state.gameState.currentPlayer, state.aiPlayer, state.isAIThinking, state.mode, state.gameState.isOver, state.aiDifficulty]);

  const playMoveHandler = useCallback((position: Position) => {
    dispatch({ type: 'PLAY_MOVE', position });
  }, []);

  const passHandler = useCallback(() => {
    dispatch({ type: 'PASS' });
  }, []);

  const resignHandler = useCallback(() => {
    dispatch({ type: 'RESIGN' });
  }, []);

  const undoMoveHandler = useCallback(() => {
    dispatch({ type: 'UNDO_MOVE' });
  }, []);

  const resetHandler = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const setBoardSizeHandler = useCallback((size: 9 | 13 | 19) => {
    dispatch({ type: 'SET_BOARD_SIZE', size });
  }, []);

  const setModeHandler = useCallback((mode: GameMode) => {
    dispatch({ type: 'SET_MODE', mode });
  }, []);

  const setAIPlayerHandler = useCallback((player: Player | null) => {
    dispatch({ type: 'SET_AI_PLAYER', player });
    if (player) {
      dispatch({ type: 'SET_MODE', mode: 'ai' });
    }
  }, []);

  const setAIDifficultyHandler = useCallback((difficulty: 'easy' | 'medium' | 'hard') => {
    dispatch({ type: 'SET_AI_DIFFICULTY', difficulty });
  }, []);

  const backToList = useCallback(() => {
    dispatch({ type: 'BACK_TO_LIST' });
  }, []);

  const showHintHandler = useCallback(() => {
    if (state.currentProblem) {
      dispatch({
        type: 'SET_HIGHLIGHT',
        positions: [state.currentProblem.correctMove],
      });
    }
  }, [state.currentProblem]);

  const nextProblemHandler = useCallback(() => {
    dispatch({ type: 'RESET' });
  }, []);

  const value: GameContextValue = {
    state,
    dispatch,
    playMove: playMoveHandler,
    pass: passHandler,
    resign: resignHandler,
    undoMove: undoMoveHandler,
    reset: resetHandler,
    backToList,
    setBoardSize: setBoardSizeHandler,
    setMode: setModeHandler,
    setAIPlayer: setAIPlayerHandler,
    setAIDifficulty: setAIDifficultyHandler,
    showHint: showHintHandler,
    nextProblem: nextProblemHandler,
  };

  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

// Hook
export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}

// 导出类型
export type { GameContextState, GameContextValue };
