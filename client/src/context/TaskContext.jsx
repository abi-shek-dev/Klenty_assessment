import React, { createContext, useContext, useReducer, useCallback } from 'react';
import toast from 'react-hot-toast';
import * as taskApi from '@/services/taskService';

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  stats: { total: 0, pending: 0, inProgress: 0, completed: 0 },
  loading: false,
  statsLoading: false,
  error: null,
  search: '',
  filters: { status: 'all', priority: 'all', dueDateFrom: '', dueDateTo: '' },
  sort: 'newest',
  pagination: { total: 0, page: 1, limit: 50, pages: 1 },
  dbStatus: null,
  selectedTask: null,
};

const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_LOADING': return { ...state, loading: action.payload };
    case 'SET_STATS_LOADING': return { ...state, statsLoading: action.payload };
    case 'SET_TASKS': return { ...state, tasks: action.payload.tasks, pagination: action.payload.pagination, dbStatus: action.payload.dbStatus };
    case 'SET_STATS': return { ...state, stats: action.payload };
    case 'SET_ERROR': return { ...state, error: action.payload };
    case 'SET_SEARCH': return { ...state, search: action.payload };
    case 'SET_FILTER': return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'SET_SORT': return { ...state, sort: action.payload };
    case 'SET_SELECTED_TASK': return { ...state, selectedTask: action.payload };
    case 'ADD_TASK': return { ...state, tasks: [action.payload, ...state.tasks] };
    case 'UPDATE_TASK': return {
      ...state,
      tasks: state.tasks.map((t) => (t._id === action.payload._id ? action.payload : t)),
      selectedTask: state.selectedTask?._id === action.payload._id ? action.payload : state.selectedTask,
    };
    case 'REMOVE_TASK': return {
      ...state,
      tasks: state.tasks.filter((t) => t._id !== action.payload),
      selectedTask: state.selectedTask?._id === action.payload ? null : state.selectedTask,
    };
    case 'RESET_FILTERS': return { ...state, filters: initialState.filters, search: '', sort: 'newest' };
    default: return state;
  }
};

export const TaskProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  const fetchTasks = useCallback(async (overrides = {}) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const params = {
        search: overrides.search ?? state.search,
        status: overrides.status ?? state.filters.status,
        priority: overrides.priority ?? state.filters.priority,
        dueDateFrom: overrides.dueDateFrom ?? state.filters.dueDateFrom,
        dueDateTo: overrides.dueDateTo ?? state.filters.dueDateTo,
        sort: overrides.sort ?? state.sort,
        page: overrides.page ?? state.pagination.page,
        limit: state.pagination.limit,
      };

      const res = await taskApi.getTasks(params);
      dispatch({
        type: 'SET_TASKS',
        payload: {
          tasks: res.data.data,
          pagination: res.data.pagination,
          dbStatus: res.data.dbStatus,
        },
      });
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: err.message });
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  }, [state.search, state.filters, state.sort, state.pagination.page, state.pagination.limit]);

  const fetchStats = useCallback(async () => {
    dispatch({ type: 'SET_STATS_LOADING', payload: true });
    try {
      const res = await taskApi.getStats();
      dispatch({ type: 'SET_STATS', payload: res.data.data });
    } catch (err) {
      console.error('Failed to fetch stats', err);
    } finally {
      dispatch({ type: 'SET_STATS_LOADING', payload: false });
    }
  }, []);

  const createTask = useCallback(async (data) => {
    const toastId = toast.loading('Creating task...');
    try {
      const res = await taskApi.createTask(data);
      dispatch({ type: 'ADD_TASK', payload: res.data.data });
      fetchStats();
      toast.success('Task created successfully! 🎉', { id: toastId });
      return res.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to create task';
      toast.error(msg, { id: toastId });
      throw err;
    }
  }, [fetchStats]);

  const updateTask = useCallback(async (id, data) => {
    const toastId = toast.loading('Updating task...');
    try {
      const res = await taskApi.updateTask(id, data);
      dispatch({ type: 'UPDATE_TASK', payload: res.data.data });
      fetchStats();
      toast.success('Task updated successfully! ✓', { id: toastId });
      return res.data.data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to update task';
      toast.error(msg, { id: toastId });
      throw err;
    }
  }, [fetchStats]);

  const deleteTask = useCallback(async (id) => {
    const toastId = toast.loading('Deleting task...');
    try {
      await taskApi.deleteTask(id);
      dispatch({ type: 'REMOVE_TASK', payload: id });
      fetchStats();
      toast.success('Task deleted successfully', { id: toastId, icon: '🗑️' });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete task';
      toast.error(msg, { id: toastId });
      throw err;
    }
  }, [fetchStats]);

  const setSearch = useCallback((search) => {
    dispatch({ type: 'SET_SEARCH', payload: search });
  }, []);

  const setFilter = useCallback((filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  }, []);

  const setSort = useCallback((sort) => {
    dispatch({ type: 'SET_SORT', payload: sort });
  }, []);

  const selectTask = useCallback((task) => {
    dispatch({ type: 'SET_SELECTED_TASK', payload: task });
  }, []);

  const resetFilters = useCallback(() => {
    dispatch({ type: 'RESET_FILTERS' });
  }, []);

  return (
    <TaskContext.Provider value={{
      ...state,
      fetchTasks,
      fetchStats,
      createTask,
      updateTask,
      deleteTask,
      setSearch,
      setFilter,
      setSort,
      selectTask,
      resetFilters,
    }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTaskContext = () => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTaskContext must be used inside TaskProvider');
  return ctx;
};
